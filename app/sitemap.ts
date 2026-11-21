import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bias.pub";
  const now = new Date();
  return [
    { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/writer`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/script`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/study`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/support`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ...["eula", "subscriptions", "privacy-choices", "study/privacy", "contact"].map(path => ({ url: `${baseUrl}/${path}`, lastModified: now })),
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
