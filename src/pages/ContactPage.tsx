import { usePageMeta } from "@/app/meta";
import { profile } from "@/content/profile";
import { ContactSection, Footer } from "@/sections/Contact";

export default function ContactPage() {
  usePageMeta("Contact", `Get in touch with ${profile.name} through LinkedIn or GitHub.`, "/contact");
  return (
    <>
      <ContactSection full />
      <Footer />
    </>
  );
}
