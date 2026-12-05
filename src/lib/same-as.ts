/**
 * Profiles added to the Organization / LocalBusiness `sameAs` lists.
 *
 * GBP_URL: paste the Google Business Profile URL here (the share link from the profile,
 * e.g. https://maps.app.goo.gl/... or https://www.google.com/maps?cid=...). Until it is a real
 * https URL it is left out of the schema, so the placeholder never ships as an invalid sameAs.
 */
export const GBP_URL = "GBP_URL";

// TODO: add the YouTube channel URL (https://www.youtube.com/@...) once the channel exists.
const YOUTUBE_URL = "";

export const EXTRA_SAME_AS: string[] = [GBP_URL, YOUTUBE_URL].filter((u) => u.startsWith("https://"));
