import type { Category, Theme } from "@/content/types";

/** Deterministic PRNG so every project has a stable, unique generative composition. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const blob = (cx: number, cy: number, r: number, r_: () => number, n = 9) => {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = r * (0.78 + r_() * 0.44);
    return [cx + Math.cos(a) * k * 1.5, cy + Math.sin(a) * k] as const;
  });
  const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(pts[n - 1], pts[0]).join(",")}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % n]); d += ` Q${p.join(",")} ${m.join(",")}`; });
  return d + "Z";
};

interface Props { slug: string; category: Category; theme: Theme; className?: string; "data-flip"?: string }

/** Project-specific generative composition used where no genuine screenshot exists. Decorative only. */
export function ProjectArt({ slug, category, theme, className, ...rest }: Props) {
  const r = rng(slug);
  const { accent: A, accent2: B, fg: F, bg } = theme;
  const els: React.ReactNode[] = [];
  const cx = 300 + r() * 300, cy = 160 + r() * 180;

  switch (category) {
    case "Environment & Monitoring":
      for (let i = 0; i < 16; i++) els.push(<path key={i} d={blob(cx, cy, 24 + i * 22, r)} fill="none" stroke={i % 4 === 0 ? B : A} strokeOpacity={i % 4 === 0 ? 0.9 : 0.42} strokeWidth={i % 4 === 0 ? 1.8 : 1} />);
      break;
    case "AI & Research": {
      const pts = Array.from({ length: 30 }, () => [30 + r() * 740, 30 + r() * 440]);
      pts.forEach((p, i) => {
        const near = pts.map((q, j) => ({ j, d: Math.hypot(q[0] - p[0], q[1] - p[1]) })).filter((o) => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2);
        near.forEach((n) => els.push(<line key={`${i}-${n.j}`} x1={p[0]} y1={p[1]} x2={pts[n.j][0]} y2={pts[n.j][1]} stroke={A} strokeOpacity=".35" />));
      });
      pts.forEach((p, i) => els.push(<circle key={"n" + i} cx={p[0]} cy={p[1]} r={i % 6 === 0 ? 7 : 3.5} fill={i % 6 === 0 ? B : A} />));
      break;
    }
    case "Education Tools":
      for (let i = 0; i < 22; i++) els.push(<line key={i} x1={40} x2={760} y1={30 + i * 22} y2={30 + i * 22} stroke={F} strokeOpacity={i % 5 === 0 ? 0.3 : 0.11} />);
      for (let i = 0; i < 5; i++) els.push(<rect key={"b" + i} x={80 + r() * 480} y={50 + r() * 330} width={80 + r() * 160} height={22} fill={i % 2 ? B : A} fillOpacity=".85" />);
      els.push(<circle key="c" cx={cx} cy={cy} r={110} fill="none" stroke={A} strokeWidth="1.5" strokeDasharray="2 8" />);
      break;
    case "Platforms & Automation":
      for (let i = 0; i < 6; i++) {
        const y = 80 + i * 62;
        els.push(<path key={i} d={`M${cx - 190},${y} L${cx},${y - 70} L${cx + 190},${y} L${cx},${y + 70}Z`} fill={bg} stroke={i === 2 ? B : A} strokeOpacity={i === 2 ? 1 : 0.5} strokeWidth={i === 2 ? 2 : 1.2} />);
      }
      break;
    case "Productivity & Management":
      for (let c = 0; c < 4; c++) {
        els.push(<rect key={"c" + c} x={50 + c * 180} y={40} width={160} height={420} fill="none" stroke={F} strokeOpacity=".2" />);
        const n = 2 + Math.floor(r() * 4);
        for (let k = 0; k < n; k++) els.push(<rect key={`${c}-${k}`} x={62 + c * 180} y={56 + k * 78 + r() * 8} width={136} height={58} fill={(c + k) % 3 === 0 ? B : A} fillOpacity={(c + k) % 3 === 0 ? 0.9 : 0.3} />);
      }
      break;
    case "Mobile & Games":
      for (let i = 0; i < 9; i++) els.push(<circle key={i} cx={cx} cy={cy} r={30 + i * 34} fill="none" stroke={i % 3 === 0 ? B : A} strokeOpacity={i % 3 === 0 ? 0.9 : 0.4} strokeDasharray={i % 2 ? "none" : "6 10"} />);
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; els.push(<line key={"r" + i} x1={cx + Math.cos(a) * 60} y1={cy + Math.sin(a) * 60} x2={cx + Math.cos(a) * (180 + r() * 220)} y2={cy + Math.sin(a) * (180 + r() * 220)} stroke={A} strokeOpacity=".28" />); }
      break;
    case "Data Science":
      for (let i = 0; i < 70; i++) { const x = 40 + r() * 720; els.push(<circle key={i} cx={x} cy={450 - x * 0.45 + (r() - 0.5) * 160} r={3 + r() * 3} fill={i % 7 === 0 ? B : A} fillOpacity=".8" />); }
      els.push(<line key="t" x1={40} y1={430} x2={760} y2={100} stroke={F} strokeOpacity=".6" strokeDasharray="4 6" />);
      break;
    case "Physical STEM":
    default:
      for (let row = 0; row < 9; row++) for (let col = 0; col < 14; col++) {
        const x = 20 + col * 62 + (row % 2) * 31, y = 20 + row * 54, o = r();
        els.push(<polygon key={`${row}-${col}`} points={[0, 1, 2, 3, 4, 5].map((k) => `${x + Math.cos((k * Math.PI) / 3 + Math.PI / 6) * 30},${y + Math.sin((k * Math.PI) / 3 + Math.PI / 6) * 30}`).join(" ")} fill={o > 0.86 ? B : o > 0.7 ? A : "none"} fillOpacity=".75" stroke={A} strokeOpacity=".28" />);
      }
  }

  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className={className} role="presentation" aria-hidden="true" {...rest}>
      <defs>
        <radialGradient id={`g-${slug}`} cx="82%" cy="12%" r="70%">
          <stop offset="0" stopColor={B} stopOpacity=".38" />
          <stop offset="1" stopColor={B} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={bg} />
      <rect width="800" height="500" fill={`url(#g-${slug})`} />
      {els}
    </svg>
  );
}
