import { SITE } from "@/lib/data";

/**
 * Profiles in the Organization / LocalBusiness `sameAs` lists: every social and directory
 * profile in SITE.social, plus the Google Business Profile.
 *
 * GBP_URL: paste the Google Business Profile URL here (the share link from the profile,
 * e.g. https://maps.app.goo.gl/... or https://www.google.com/maps?cid=...). Until it is a real
 * https URL it is left out of the schema, so the placeholder never ships as an invalid sameAs.
 */
export const GBP_URL = "https://maps.app.goo.gl/C3LJ7F53BoemwBLS8";

export const SAME_AS: string[] = [...Object.values(SITE.social), GBP_URL].filter((u) => u.startsWith("https://"));
