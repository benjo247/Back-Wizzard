// Statisches Prerendering aller Seiten – passt zur Offline-First-Architektur.
// Wenn später Server-only-Routen kommen (z.B. /api/...), für diese ausschalten.
export const prerender = true;

// Trailing-Slash-Handling: konsistent ohne, vermeidet Vercel-Redirect-Wirrwarr.
export const trailingSlash = 'never';

// SSR an lassen – beim Build wird statisches HTML erzeugt, das offline funktioniert.
export const ssr = true;
