import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/admin",
        "/dashboard",
        "/my-proposals",
        "/login",
        "/register",
      ],
    },
    sitemap: "https://www.myloveverse.com/sitemap.xml",
  };
}