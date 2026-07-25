export default async function sitemap() {
  const baseUrl = "https://sky-flow-pied.vercel.app";

  // Static routes
  const routes = ["","/","/coming-soon", "/settings"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  return [...routes];
}