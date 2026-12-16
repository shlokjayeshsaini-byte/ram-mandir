/** The retirement home project. Source: the mandir's New Year announcement and the Ram Katha invitation. */
export const project = {
  title: "A retirement home for our elders",
  lead: "Shree Ram Mandir plans to build a home where elders of our community can live a dignified and comfortable retired life, beside the mandir in Parklands.",
  cost: "KES 1 billion",
  why: [
    "In many of our homes, children go abroad to study in the UK, the USA, Canada, Australia and other countries, and most settle there. They wish to see their ageing parents well cared for, while many parents prefer to remain in Kenya.",
    "This home will serve these families, and elders in need who cannot meet the cost of care.",
  ],
  first: "The mandir knows of no other facility like it in East and Central Africa.",
  facts: [
    { value: "42", label: "beds offered completely free of cost to elders in need" },
    { value: "142", label: "further beds, in one-bed and two-bed rooms" },
    { value: "KES 1 billion", label: "estimated project cost" },
  ],
  // The announcement says 11 floors above ground but describes ten. Give the number once confirmed.
  size: "Three basement levels and two ground floors, with the hospital, the hall and the homes above.",
  /** Top of the building first. `kind` sets the colour. */
  floors: [
    { level: "Third to tenth floors", kind: "homes", title: "142 beds", text: "One-bed and two-bed rooms for residents." },
    { level: "Second floor", kind: "free", title: "42 beds free of cost, and a multi-purpose hall", text: "Beds offered completely free of cost to elders in need, and a hall for community functions." },
    { level: "First floor", kind: "care", title: "Fully equipped hospital", text: "Consultation, X-ray, CT scan, nursing care and supporting services." },
    { level: "Upper ground floor", kind: "ground", title: "Reception, lifts and flats for the temple priests", text: "Level with the present temple and connected to its main hall." },
    { level: "Lower ground floor", kind: "ground", title: "Shops and cafeteria", text: "Convenience stores, a pharmacy, a cafeteria, and a shop for religious books and materials." },
    { level: "Three basements", kind: "parking", title: "Parking", text: "Three levels underground." },
  ],
  amenities: ["Medical services", "Temple for prayers", "Cinema theatre", "Library", "Game room", "Walking ground", "Cafeterias"],
  access: "The building will have two access roads, one from Bhanderi Road and one from Masari Road.",
  decision: "The project was approved unanimously at the special general meeting held at the mandir on 10 November. The meeting appointed Shri Gopakumar, trustee of the Sri Ayyappa temple, as chairman of the project.",
  roles: ["CEO and project manager", "Finance assistant", "Brand ambassador"],
  bhumiPoojan: "The mandir will announce the dates of the Bhumi Poojan. All devotees are requested to participate.",
};
