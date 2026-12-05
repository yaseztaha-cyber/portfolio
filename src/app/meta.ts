import { useEffect } from "react";
import { profile } from "@/content/profile";

const setMeta = (sel: string, attr: string, value: string) => {
  const el = document.querySelector(sel);
  if (el) el.setAttribute(attr, value);
};

/** Per-route title, description and social tags. Static defaults for crawlers live in index.html. */
export function usePageMeta(title: string, description: string, path = "/") {
  useEffect(() => {
    const full = title === profile.name ? `${profile.name} — ${profile.role}` : `${title} — ${profile.name}`;
    document.title = full;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", full);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", full);
    const url = `${profile.siteUrl}/#${path}`;
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [title, description, path]);
}
