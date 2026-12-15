/**
 * Facts about the mandir. Edit here; every page reads from this file.
 * Anything set to null is not shown until it is filled in.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
/** Follows the live domain on Vercel by itself, so shared links always carry a working picture. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://srmnairobi.com");

export const mandir = {
  name: "Shree Ram Mandir",
  fullName: "Shree Ram Mandir, Nairobi",
  hindi: "श्री राम मंदिर",
  street: "Bhanderi Road, Parklands",
  city: "Nairobi",
  country: "Kenya",
  poBox: "P.O. Box 66566-00800, Nairobi",
  email: "info@srmnairobi.com",
  /**
   * The old site shows "+254 - 976 206 292", which is not a valid Kenyan
   * prefix. Put the correct number here, e.g. "+254 7XX XXX XXX".
   */
  phone: null as string | null,
  /** e.g. [{ label: "Morning", time: "6:30 am to 12:00 noon" }] */
  darshanHours: null as { label: string; time: string }[] | null,
  facebook: "https://www.facebook.com/ShreeRamMandirNairobi",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Shree+Ram+Mandir+Bhanderi+Road+Parklands+Nairobi",
};

/** Checked against srmnairobi.com/donation and the Ram Katha invitation. */
export const giving = {
  mpesa: { paybill: "982800", account: "2000165604" },
  ussd: { code: "*299#", step: "Select option 2 to donate", networks: "Safaricom and Airtel" },
  bank: [
    { label: "Beneficiary name", value: "SHREE RAM MANDIR OF NAIROBI, KENYA" },
    { label: "Account number", value: "2000165604" },
    { label: "Bank", value: "Prime Bank Limited" },
    { label: "Branch", value: "Riverside Branch" },
    { label: "SWIFT code", value: "PRIEKENX" },
    { label: "Bank code", value: "010" },
    { label: "Branch code", value: "008" },
  ],
};

export const nav = [
  { href: "/retirement-home", label: "Senior home" },
  { href: "/community-events", label: "Community events" },
  { href: "/programmes", label: "Programmes" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit" },
];
