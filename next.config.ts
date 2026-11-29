/**
 * next.config.ts — Configuration de Next.js.
 * Active next-intl et pose les en-têtes de sécurité du site.
 */
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const isDev = process.env.NODE_ENV === 'development';
// Vrai sur Vercel, où le site est servi en HTTPS.
const isDeployed = Boolean(process.env.VERCEL);
// Vrai sur le déploiement de production, pas sur une prévisualisation.
const isProduction = process.env.VERCEL_ENV === 'production';

/** Hôte canonique du site, déduit de son adresse publique. */
const canonicalHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? '').host;
  } catch {
    return '';
  }
})();

// CSP sans jeton par requête : les pages sont statiques, donc les scripts et
// styles en ligne du framework sont autorisés ; tout le reste est strict.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Le site n'embarque aucun cadre, aucun média et aucun travailleur tiers.
  "frame-src 'none'",
  "media-src 'none'",
  "worker-src 'self'",
  "manifest-src 'self'",
  // Seulement en HTTPS : servi en HTTP local, Safari appliquerait cette règle
  // aux fichiers du site lui-même et ne chargerait ni styles ni scripts.
  ...(isDeployed ? ['upgrade-insecure-requests'] : []),
].join('; ');

// Toutes les fonctions du navigateur sont refusées : le site n'en utilise aucune.
const permissionsPolicy = [
  'accelerometer', 'autoplay', 'bluetooth', 'camera', 'display-capture',
  'encrypted-media', 'fullscreen', 'geolocation', 'gyroscope', 'hid',
  'idle-detection', 'local-fonts', 'magnetometer', 'microphone', 'midi',
  'payment', 'picture-in-picture', 'publickey-credentials-get',
  'screen-wake-lock', 'serial', 'usb', 'xr-spatial-tracking',
].map((feature) => `${feature}=()`).join(', ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Doublon de « frame-ancestors » pour les navigateurs qui ignorent la CSP.
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Isolation : aucune fenêtre ouverte par le site ne garde de lien avec lui,
  // et aucun autre site ne peut charger ses ressources.
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  // Aucune résolution DNS anticipée vers des domaines tiers.
  { key: 'X-DNS-Prefetch-Control', value: 'off' },
  { key: 'Permissions-Policy', value: permissionsPolicy },
];

const nextConfig: NextConfig = {
  // Pas de fichier AGENTS.md généré : la racine ne garde que ses quatre fichiers Markdown.
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  // N'annonce pas le framework utilisé.
  poweredByHeader: false,
  experimental: {
    // La plus grande demande possible tient en quelques kilo-octets : le
    // plafond par défaut d'un méga-octet est ramené à la taille utile.
    serverActions: { bodySizeLimit: '64kb' },
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  /**
   * Le déploiement de production répond aussi sur son adresse « .vercel.app ».
   * Elle sert le même site sans passer par le nom de domaine : toute règle de
   * pare-feu posée sur celui-ci s'y contournerait, et les moteurs de recherche
   * y voient un site en double. Elle renvoie donc vers l'adresse canonique.
   * Les prévisualisations, elles, gardent leur adresse propre.
   */
  async redirects() {
    if (!isProduction || !canonicalHost) return [];
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        destination: `https://${canonicalHost}/:path*`,
        // Temporaire : l'adresse canonique vient d'une variable
        // d'environnement, une erreur de valeur reste ainsi réparable.
        permanent: false,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
