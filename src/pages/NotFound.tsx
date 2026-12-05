import { Link } from "@/app/router";
import { usePageMeta } from "@/app/meta";
import { Mask } from "@/components/Mask";
import { usePageTheme, themes } from "@/motion/theme";
import { useMotion } from "@/motion/useMotion";
import { Footer } from "@/sections/Contact";

export default function NotFound() {
  usePageMeta("Off the map", "This page doesn't exist.", "/404");
  usePageTheme(themes.obsidian);
  const ref = useMotion<HTMLDivElement>([]);
  return (
    <>
      <div ref={ref} className="wrap flex min-h-screen flex-col justify-center py-32">
        <p className="mono mb-6 text-accent">404 · Off the map</p>
        <h1 className="display t-mega"><Mask text="Nothing *here.*" /></h1>
        <div className="mt-12 flex gap-3" data-fade>
          <Link to="/" className="btn btn-primary">Back to the index <span className="arr">→</span></Link>
          <Link to="/work" className="btn">Browse the work</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
