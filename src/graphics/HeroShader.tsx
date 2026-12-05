import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/motion/gsap";

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/**
 * A procedural topographic field: domain-warped fBm height, rendered as anti-aliased isolines
 * (index lines every 5th), lit by a molten light and raised under the pointer.
 * One full-screen triangle, no textures, no geometry, one draw call.
 */
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uScroll; uniform float uIntro;
out vec4 o;
vec2 hash(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return -1.+2.*fract(sin(p)*43758.5453123); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(dot(hash(i),f),dot(hash(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(hash(i+vec2(0,1)),f-vec2(0,1)),dot(hash(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.02+vec2(3.1,1.7); a*=.5; } return s; }
void main(){
  vec2 uv = gl_FragCoord.xy/uRes; float asp = uRes.x/uRes.y;
  vec2 p = (uv-.5)*vec2(asp,1.)*2.4; p.y += uScroll*.7;
  float t = uTime*.045;
  vec2 q = vec2(fbm(p+vec2(0.,t)), fbm(p+vec2(5.2,1.3)-t));
  float h = fbm(p+1.6*q+vec2(t*.6,-t*.4));
  vec2 m = (uMouse-.5)*vec2(asp,1.)*2.4; m.y += uScroll*.7;
  float d = length(p-m);
  float lift = exp(-d*d*2.4);
  h += .46*lift;
  float lv = h*12.;
  float fw = fwidth(lv);
  float g  = abs(fract(lv-.5)-.5);
  float minor = 1.-smoothstep(0., fw*1.35, g);
  float g5 = abs(fract(lv/5.-.5)-.5)*5.;
  float major = 1.-smoothstep(0., fw*2.1, g5);
  vec3 bg = vec3(.043,.051,.047);
  vec3 lime = vec3(.843,1.,.278);
  vec3 molten = vec3(1.,.443,.235);
  vec2 L = (uv-vec2(.86,.16))*vec2(asp,1.);
  float glow = exp(-length(L)*2.1);
  vec3 col = bg + molten*glow*.17 + vec3(.012,.016,.012)*smoothstep(-.2,.5,h);
  vec3 lineCol = mix(lime, molten, clamp(glow*1.5+lift*.45, 0., 1.));
  float reveal = smoothstep(0., 1., uIntro*1.7 - length(uv-vec2(.5,.45))*1.15);
  float a = (minor*(.12+.55*lift+.35*glow) + major*(.5+.4*lift)) * reveal;
  col = mix(col, lineCol, clamp(a,0.,1.));
  col *= 1. - .55*pow(length(uv-vec2(.5,.5))*1.05, 2.);
  o = vec4(col,1.);
}`;

export function HeroShader({ onCoords }: { onCoords?: (x: number, y: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const coordsRef = useRef(onCoords);
  coordsRef.current = onCoords;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) { setFallback(true); return; }
    const reduced = prefersReducedMotion();

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { setFallback(true); return; }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { setFallback(true); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uMouse = U("uMouse"), uScroll = U("uScroll"), uIntro = U("uIntro");

    const st = { intro: reduced ? 1 : 0 };
    const mouse = { x: 0.62, y: 0.5, tx: 0.62, ty: 0.5 };
    let time = reduced ? 14 : 0, scroll = 0, last = performance.now(), raf = 0, running = false;

    const resize = () => {
      const narrow = window.innerWidth < 760;
      const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1 : 1.5) * (narrow ? 0.8 : 1);
      const w = Math.max(2, Math.floor(canvas.clientWidth * dpr)), h = Math.max(2, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    };
    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, scroll);
      gl.uniform1f(uIntro, st.intro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      time += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
      scroll = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
      draw();
      coordsRef.current?.(mouse.x, mouse.y);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running || reduced) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width; mouse.ty = 1 - (e.clientY - r.top) / r.height;
      if (reduced) { mouse.x = mouse.tx; mouse.y = mouse.ty; draw(); coordsRef.current?.(mouse.x, mouse.y); }
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0.01 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    const onResize = () => { resize(); if (reduced) draw(); };

    resize(); draw();
    if (!reduced) gsap.to(st, { intro: 1, duration: 2.6, ease: "power2.out", delay: 0.15 });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop(); io.disconnect(); gsap.killTweensOf(st);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ opacity: fallback ? 0 : 1 }} />
      {fallback && (
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(60% 60% at 85% 15%, rgba(255,113,60,.28), transparent 70%), radial-gradient(40% 50% at 20% 80%, rgba(215,255,71,.1), transparent 70%), #0B0D0C" }} />
      )}
    </>
  );
}
