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
  /** Office number printed on the mandir's 2024 and 2025 posters. */
  phone: "+254 796 206 292",
  phoneLocal: "0796 206 292",
  /** Daily aarti, confirmed by the mandir on 16 December 2026. */
  aarti: ["7:00 am", "7:00 pm"],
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

export const aartiLine = `every day at ${mandir.aarti.join(" and ")}`;

/** At most five, in plain words. Everything else sits under "Our mandir". */
export const nav = [
  { href: "/katha", label: "Ram Katha" },
  { href: "/community-events", label: "Community events" },
  { href: "/retirement-home", label: "Senior home" },
  { href: "/about", label: "Our mandir" },
  { href: "/visit", label: "Visit" },
];
export const mandirNav = [
  { href: "/about", label: "History" },
  { href: "/darshan", label: "Darshan" },
  { href: "/seva", label: "Seva" },
  { href: "/gallery", label: "Photos" },
  { href: "/donors", label: "Donors" },
];
