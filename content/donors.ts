/**
 * Donors, highest tier first. Add each donor to the right list exactly as they
 * wish to be named, for example:
 *   { name: "Shri Example and family", note: "In loving memory of Smt. Example" }
 * `gift` is what the donation was for; donors with the same gift are shown together.
 * `note` is optional. `about` is a line under the tier name, such as its amount.
 * List only donors who have agreed to be named in public.
 */
export type Donor = { name: string; note?: string; gift?: string };
export type DonorTier = { id: string; title: string; about: string | null; donors: Donor[] };

/** From the donors' board at the mandir, in its order and spelling. Jayesh & Shalya Saini added at the request of the mandir. */
const kitchen = (...names: string[]): Donor[] => names.map((name) => ({ name, gift: "for the 2024 kitchen renovation project" }));

export const donorTiers: DonorTier[] = [
  { id: "platinum", title: "Platinum", about: null, donors: [
    { name: "Dr Umesh Chandra Saini" },
    ...kitchen("Krishna Saini", "Jayesh & Shalya Saini", "Sarla Rajnikant Kantaria & Family", "Jagat & Mitesh Shah"),
  ] },
  { id: "gold", title: "Gold", about: null, donors: kitchen("Ayappa Seva Samaj", "Shri B S B Rao", "Mahendra Patel") },
  { id: "silver", title: "Silver", about: null, donors: kitchen("Stree Sabha Shree Ram Mandir", "Juja Blocks", "Kalpesh Patel & Kalpana Patel", "Anish & Monish Patel", "Naran Kanji Halai", "Nikita Mukesh Kerai") },
  { id: "bronze", title: "Bronze", about: null, donors: kitchen("Hitesh Bachar", "Gopa Kumar", "Sanjay Zaverchand Shah", "Jitesh S Kanade", "Bhimji Bhai", "Ram K Shiroor", "Vikas Saini & Shweta Saini", "Leela Bassi", "Hitesh & Bhavika Solanki", "Moxit Joshi") },
  { id: "seva", title: "Seva", about: null, donors: kitchen("All other kind donors") },
];
