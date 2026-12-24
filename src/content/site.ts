const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address, for links in search results, previews and the sitemap. */
export const SITE_URL = process.env.SITE_URL || (host ? `https://${host}` : "http://localhost:3005");

export const NAME = "Studio Vellan";
export const TITLE = "Studio Vellan: interiors that start with the materials";
export const DESCRIPTION = "Apartments, houses and small cafés, designed from the material samples up. A concept project: the studio is invented.";

/** Who built this site. */
export const MAKER = { name: "Nishant Dev", href: "https://www.nishantdev.online" };
