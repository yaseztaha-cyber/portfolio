import echoesSolar from "@/assets/shots/echoes-solar.webp";
import echoesLanding from "@/assets/shots/echoes-landing.webp";
import echoesOpportunity from "@/assets/shots/echoes-opportunity.webp";
import echoesApollo17 from "@/assets/shots/echoes-apollo17.webp";
import citelabHome from "@/assets/shots/citelab-home.webp";
import citelabBuilder from "@/assets/shots/citelab-builder-night.webp";
import citelabMobile from "@/assets/shots/citelab-mobile.webp";
import lifeosHome from "@/assets/shots/lifeos-home.webp";
import lifeosCapstone from "@/assets/shots/lifeos-capstone.webp";
import lifeosTasks from "@/assets/shots/lifeos-tasks.webp";
import openclipDashboard from "@/assets/shots/openclip-dashboard.webp";
import titanicModels from "@/assets/shots/titanic-models.webp";
import titanicConfusion from "@/assets/shots/titanic-confusion.webp";
import type { ImageKey } from "./types";

/**
 * Real screenshots / figures taken from the committed documentation of the public repositories.
 * Add a file to src/assets/shots, import it here, then reference its key from a project.
 * Size is the intrinsic pixel width so <img> can reserve space (no layout shift).
 */
export const images: Record<ImageKey, { src: string; w: number; h: number; alt: string }> = {
  echoesSolar: { src: echoesSolar, w: 1400, h: 788, alt: "ECHOES: navigable 3D solar system with Earth in focus and a mission control interface" },
  echoesLanding: { src: echoesLanding, w: 1400, h: 788, alt: "ECHOES landing screen with the line 'Every Journey Leaves an Echo' over a field of planets" },
  echoesOpportunity: { src: echoesOpportunity, w: 1400, h: 788, alt: "ECHOES mission record for the Opportunity rover on the Martian surface" },
  echoesApollo17: { src: echoesApollo17, w: 1400, h: 788, alt: "ECHOES Apollo 17 spacecraft representation" },
  citelabHome: { src: citelabHome, w: 1280, h: 860, alt: "CiteLab research console with an APA 7 citation specimen being dissected" },
  citelabBuilder: { src: citelabBuilder, w: 1280, h: 860, alt: "CiteLab reference builder in the Night Study Lab theme" },
  citelabMobile: { src: citelabMobile, w: 375, h: 812, alt: "CiteLab on a 375px wide mobile screen" },
  lifeosHome: { src: lifeosHome, w: 1400, h: 861, alt: "Life OS home screen with suggested focus, daily plan and school health" },
  lifeosCapstone: { src: lifeosCapstone, w: 1400, h: 861, alt: "Life OS capstone workspace" },
  lifeosTasks: { src: lifeosTasks, w: 1400, h: 861, alt: "Life OS task manager" },
  openclipDashboard: { src: openclipDashboard, w: 1400, h: 677, alt: "OpenClip dashboard: turn any YouTube video into clips" },
  titanicModels: { src: titanicModels, w: 1292, h: 698, alt: "Titanic project: cross-validated model comparison chart" },
  titanicConfusion: { src: titanicConfusion, w: 822, h: 704, alt: "Titanic project: confusion matrix from out-of-fold predictions" },
};
