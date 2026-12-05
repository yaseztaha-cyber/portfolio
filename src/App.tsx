import { lazy, Suspense, useEffect } from "react";
import { RouterProvider } from "@/app/router";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollTrigger } from "@/motion/gsap";
import Home from "@/pages/Home";

/* Heavy / secondary routes are code-split (a single-file build still defers their evaluation). */
const Work = lazy(() => import("@/pages/Work"));
const CaseStudy = lazy(() => import("@/pages/CaseStudy"));
const Research = lazy(() => import("@/pages/Research"));
const About = lazy(() => import("@/pages/About"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function Routes({ path }: { path: string }) {
  const seg = path.split("/").filter(Boolean);
  if (seg.length === 0) return <Home />;
  if (seg[0] === "work" && seg.length === 1) return <Work />;
  if (seg[0] === "work" && seg[1]) return <CaseStudy key={seg[1]} slug={seg[1]} />;
  if (seg[0] === "research") return <Research key={seg[1] ?? "index"} slug={seg[1]} />;
  if (seg[0] === "about") return <About />;
  if (seg[0] === "contact") return <ContactPage />;
  return <NotFound />;
}

export default function App() {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  return (
    <RouterProvider>
      {(path) => (
        <>
          <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Skip to content</a>
          <Nav />
          <main id="main" tabIndex={-1} className="outline-none">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes path={path} />
            </Suspense>
          </main>
          <ScrollProgress />
        </>
      )}
    </RouterProvider>
  );
}
