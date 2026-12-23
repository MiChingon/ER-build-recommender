// Ko-fi donation link shown next to the "Download PDF" button.
//
// KOFI_USERNAME is the Ko-fi page name (the part after https://ko-fi.com/).
// Set it to "" to hide the Ko-fi button.
//
// It lives in code instead of a VITE_ env var because a Ko-fi username is
// public and this way it needs no Railway variable. The button is a plain
// link (no Ko-fi widget script or image), so the CSP in the Caddyfile and
// index.html does not need a new host.
export const KOFI_USERNAME = "fabianalmaraz";

/** Ko-fi page URL for `username`, or null when no username is configured. */
export function kofiUrl(username: string = KOFI_USERNAME): string | null {
  const name = username.trim().replace(/^@/, "");
  if (!name) return null;
  return `https://ko-fi.com/${encodeURIComponent(name)}`;
}
