/** Where the site lives: '' at the root of a domain, or e.g. '/rentalspy' on GitHub Pages. Set by BASE_PATH at build time. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** True when the site was built with Supabase settings, i.e. renters can add entries. */
export const LIVE = !!(import.meta.env.PUBLIC_SUPABASE_URL && import.meta.env.PUBLIC_SUPABASE_ANON_KEY);
