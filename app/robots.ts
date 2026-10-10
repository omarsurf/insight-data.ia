/**
 * robots.ts — Consignes aux robots d'indexation.
 * Le site en production est ouvert ; un déploiement de prévisualisation
 * sur Vercel ne doit pas être indexé (PRD, section 9.4).
 */
import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/metadata';

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === 'preview') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` };
}
