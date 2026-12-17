/** Shree Ramcharit Manas Katha, January 2027. Source: the printed invitations; the later flyer gives the venue name and organiser. */
export const katha = {
  title: "Shree Ramcharit Manas Katha",
  presenter: "Kenya Hindu Community",
  organiser: "Shree Ram Mandir, Nairobi",
  speaker: "Pujya Bhaishri Rameshbhai Oza",
  dates: "14 to 20 January 2027",
  days: "7 days",
  time: "5:00 pm to 8:00 pm daily",
  after: "Followed by prasad",
  venue: "Kenya Brahma Sabha",
  venueAddress: "3rd Avenue Parklands, Nairobi",
  venueMap: "https://www.google.com/maps/search/?api=1&query=Kenya+Brahma+Sabha+3rd+Avenue+Parklands+Nairobi",
  mantra: "॥ श्री राम जय राम जय जय राम ॥",
  values: "Faith, culture, community, service",
  welcome: "All are welcome",
  invitation: "The entire Hindu community invites you to a grand Ram Katha by Pujya Bhaishri Rameshbhai Oza in Kenya.",
  live: { label: "@SandipaniTV on YouTube", url: "https://www.youtube.com/@SandipaniTV" },
  web: { label: "www.sandipani.org", url: "https://www.sandipani.org" },
  flyer: "/katha/ram-katha-invitation.jpg",
  startsAt: "2027-01-14T17:00:00+03:00",
  endsAt: "2027-01-20T20:00:00+03:00",
  evenings: [
    ["Thursday", "14"], ["Friday", "15"], ["Saturday", "16"], ["Sunday", "17"],
    ["Monday", "18"], ["Tuesday", "19"], ["Wednesday", "20"],
  ] as [string, string][],
};

export const retirementHome = {
  title: "A retirement home for our Hindu elders",
  milestone: "A historic milestone",
  seva: "Be a part of this divine seva.",
  body: "Join us in devotion and unity. The Katha supports the proposed first-ever Mega Community Retirement Home, within the Ram Mandir premises in Parklands.",
  line: "By us, for our Hindu elders, dedicated to a dignified way of life.",
  close: "Let us build this legacy of care together.",
};

/** The Katha leads the site until midnight after the last evening. */
export function kathaIsOn(now = new Date()): boolean {
  return now.getTime() < new Date("2027-01-21T00:00:00+03:00").getTime();
}
