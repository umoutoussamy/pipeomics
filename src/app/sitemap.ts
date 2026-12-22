import type { MetadataRoute } from "next";
import { formats, templates, tools } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/tools", "/formats", "/pipelines", "/builder", "/pricing"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...tools.map((t) => ({ url: `${SITE_URL}/tools/${t.id}` })),
    ...formats.map((f) => ({ url: `${SITE_URL}/formats/${f.id}` })),
    ...templates.map((t) => ({ url: `${SITE_URL}/pipelines/${t.id}` })),
  ];
}
