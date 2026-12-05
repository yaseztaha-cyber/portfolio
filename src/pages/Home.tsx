import { usePageMeta } from "@/app/meta";
import { profile } from "@/content/profile";
import { Hero } from "@/sections/Hero";
import { Manifesto } from "@/sections/Manifesto";
import { SelectedWork } from "@/sections/SelectedWork";
import { Disciplines } from "@/sections/Disciplines";
import { Stories } from "@/sections/Stories";
import { AboutTeaser, Building, ResearchTeaser } from "@/sections/Narrative";
import { ContactSection, Footer } from "@/sections/Contact";

export default function Home() {
  usePageMeta(profile.name, "Portfolio of Yassen Taha Hussainy Elnasher, Software Engineer & AI Developer — a Grade 11 student at STEM Gharbiya, Egypt, building AI systems, environmental monitoring platforms and educational software.", "/");
  return (
    <>
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Disciplines />
      <Stories />
      <ResearchTeaser />
      <Building />
      <AboutTeaser />
      <ContactSection />
      <Footer />
    </>
  );
}
