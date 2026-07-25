// src/app/sitemap.js

export default async function sitemap() {
  const baseUrl = "https://sky-flow-pied.vercel.app";

  // Array me sirf unique routes rakhein (duplicate "/" na lagayein)
  const routes = ["", "/coming-soon", "/settings"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  return [...routes];
}