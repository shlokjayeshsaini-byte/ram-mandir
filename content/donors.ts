/**
 * Donors, highest tier first. Add each donor to the right list exactly as they
 * wish to be named, for example:
 *   { name: "Shri Example and family", note: "In loving memory of Smt. Example" }
 * `note` is optional. `about` is a line under the tier name, such as its amount.
 * List only donors who have agreed to be named in public.
 */
export type Donor = { name: string; note?: string };
export type DonorTier = { id: string; title: string; about: string | null; donors: Donor[] };

export const donorTiers: DonorTier[] = [
  { id: "platinum", title: "Platinum", about: null, donors: [{ name: "Dr Umesh Chandra Saini" }] },
  { id: "gold", title: "Gold", about: null, donors: [] },
  { id: "silver", title: "Silver", about: null, donors: [] },
  { id: "bronze", title: "Bronze", about: null, donors: [] },
  { id: "seva", title: "Seva", about: null, donors: [] },
];
