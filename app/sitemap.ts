import type { MetadataRoute } from 'next';
import { studioServices } from '@/data/services';
import { verifiedClientProjects } from '@/data/work';
import { projectStoreItems } from '@/data/projectStore';
import { projectKitsCatalog } from '@/data/projectKits';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sparknexz.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/services',
    '/academy',
    '/academy/courses',
    '/projects',
    '/portfolio',
    '/certifications',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/free-project-kits',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = studioServices.map((svc) => ({
    url: `${SITE_URL}/services/${svc.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const projectStoreRoutes: MetadataRoute.Sitemap = projectStoreItems.map((item) => ({
    url: `${SITE_URL}/projects/${item.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const workRoutes: MetadataRoute.Sitemap = verifiedClientProjects.map((proj) => ({
    url: `${SITE_URL}/work/${proj.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const freeKitRoutes: MetadataRoute.Sitemap = projectKitsCatalog.map((kit) => ({
    url: `${SITE_URL}/free-project-kits/${kit.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...projectStoreRoutes,
    ...workRoutes,
    ...freeKitRoutes,
  ];
}
