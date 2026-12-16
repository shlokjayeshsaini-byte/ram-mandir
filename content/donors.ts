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
  { id: "platinum", title: "Platinum", about: "KES 100 million and above", donors: [{ name: "Dr Umesh Chandra Saini & Krishna Saini" }, { name: "Jayesh & Shalya Saini" }] },
  { id: "gold", title: "Gold", about: "KES 50 million and above", donors: [] },
  { id: "silver", title: "Silver", about: "KES 5 million to 50 million", donors: [] },
  { id: "bronze", title: "Bronze", about: "KES 1 million to 5 million", donors: [] },
  { id: "seva", title: "Seva", about: null, donors: [] },
];

const names = (...all: string[]): Donor[] => all.map((name) => ({ name }));
/** From the donors' board at the mandir, in its order and spelling. Jayesh & Shalya Saini added at the request of the mandir. */
export const renovation = {
  id: "renovation-2024",
  title: "2024 mandir renovation",
  tiers: [
    { id: "platinum", title: "Platinum", about: null, donors: names("Krishna Saini", "Jayesh & Shalya Saini", "Sarla Rajnikant Kantaria & Family", "Jagat & Mitesh Shah") },
    { id: "gold", title: "Gold", about: null, donors: names("Ayappa Seva Samaj", "Shri B S B Rao", "Mahendra Patel") },
    { id: "silver", title: "Silver", about: null, donors: names("Stree Sabha Shree Ram Mandir", "Juja Blocks", "Kalpesh Patel & Kalpana Patel", "Anish & Monish Patel", "Naran Kanji Halai", "Nikita Mukesh Kerai") },
    { id: "bronze", title: "Bronze", about: null, donors: names("Hitesh Bachar", "Gopa Kumar", "Sanjay Zaverchand Shah", "Jitesh S Kanade", "Bhimji Bhai", "Ram K Shiroor", "Vikas Saini & Shweta Saini", "Leela Bassi", "Hitesh & Bhavika Solanki", "Moxit Joshi") },
    { id: "seva", title: "Seva", about: null, donors: names("All other kind donors") },
  ] as DonorTier[],
};
