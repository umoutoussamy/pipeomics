import type { MetadataRoute } from "next";
import { formats, templates } from "@/lib/catalog";
import { documentedIds } from "@/lib/full-catalog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tools", "/formats", "/pipelines", "/builder", "/how-we-test", "/pricing"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...documentedIds().map((id) => ({ url: `${SITE_URL}/tools/${encodeURIComponent(id)}` })),
    ...formats.map((f) => ({ url: `${SITE_URL}/formats/${f.id}` })),
    ...templates.map((t) => ({ url: `${SITE_URL}/pipelines/${t.id}` })),
  ];
}
