/**
 * Security policy for the static portfolio.
 *
 * GitHub Pages cannot set response headers, so the production HTML gets
 * `metaCsp` as a meta tag. `frame-ancestors` and `upgrade-insecure-requests`
 * are ignored in a meta policy; they are part of `headerCsp` for the Vercel
 * and Netlify configs only.
 *
 * style-src allows 'unsafe-inline' because Framer Motion writes element styles.
 * The Google Fonts hosts match the Inter and JetBrains Mono @import in src/style.css.
 */

export const referrerPolicy = 'strict-origin-when-cross-origin';

export const permissionsPolicy = [
  'camera=()',
  'microphone=()',
  'geolocation=()',
  'payment=()',
  'usb=()',
  'browsing-topics=()',
].join(', ');

const baseDirectives = [
  ['default-src', ["'self'"]],
  ['base-uri', ["'self'"]],
  ['object-src', ["'none'"]],
  ['frame-src', ["'none'"]],
  ['worker-src', ["'none'"]],
  ['form-action', ["'none'"]],
  ['script-src', ["'self'"]],
  ['style-src', ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com']],
  ['font-src', ["'self'", 'https://fonts.gstatic.com']],
  ['img-src', ["'self'"]],
  ['media-src', ["'self'"]],
  ['connect-src', ["'self'"]],
  ['manifest-src', ["'self'"]],
];

function serializeCsp(directives) {
  return directives
    .map(([name, sources]) => (sources.length ? `${name} ${sources.join(' ')}` : name))
    .join('; ');
}

/** Enforced on GitHub Pages via a meta tag in the built HTML. */
export const metaCsp = serializeCsp(baseDirectives);

/** Enforced only when the site is hosted on Vercel or Netlify. */
export const headerCsp = serializeCsp([
  ...baseDirectives,
  ['frame-ancestors', ["'none'"]],
  ['upgrade-insecure-requests', []],
]);
