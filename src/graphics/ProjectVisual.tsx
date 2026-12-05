import { images } from "@/content/assets";
import type { Project } from "@/content/types";
import { ProjectArt } from "./ProjectArt";

/**
 * The single place that decides how a project is pictured:
 * a genuine screenshot when one exists, otherwise a generative composition (never a fake screenshot).
 * data-flip marks the element that expands during route transitions.
 */
export function ProjectVisual({ project, index = 0, className = "", eager = false, flip = true }: { project: Project; index?: number; className?: string; eager?: boolean; flip?: boolean }) {
  const key = project.images[index];
  if (key) {
    const im = images[key];
    return (
      <img
        src={im.src} alt={im.alt} width={im.w} height={im.h}
        loading={eager ? "eager" : "lazy"} decoding="async"
        className={`h-full w-full object-cover ${className}`}
        {...(flip ? { "data-flip": "" } : {})}
      />
    );
  }
  return <ProjectArt slug={project.slug} category={project.category} theme={project.theme} className={`h-full w-full ${className}`} {...(flip ? { "data-flip": "" } : {})} />;
}
