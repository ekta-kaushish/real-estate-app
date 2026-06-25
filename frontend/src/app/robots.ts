import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'http://localhost:3000'; // Replace with production URL in prod

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/', // Do not index the dealer admin panel files
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
