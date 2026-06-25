import { MetadataRoute } from 'next';
import { API_BASE_URL } from '../config/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'http://localhost:3000'; // Replace with production URL in prod

  // Static routes
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/properties`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];

  // Dynamic routes (fetched from property slugs)
  try {
    const res = await fetch(`${API_BASE_URL}/properties?limit=100`, { next: { revalidate: 3600 } });
    if (res.ok) {
      const data = await res.json();
      const propertyRoutes = (data.items || []).map((property: any) => ({
        url: `${baseUrl}/property/${property.slug}`,
        lastModified: new Date(property.updatedAt || property.createdAt),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));
      return [...routes, ...propertyRoutes];
    }
  } catch (e) {
    console.error('Sitemap dynamic routes fetch failed:', e);
  }

  return routes;
}
