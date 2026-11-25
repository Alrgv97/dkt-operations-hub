export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} · DKT Logistics Operations Hub` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · DKT Logistics Operations Hub` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
