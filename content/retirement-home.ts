/**
 * The community centre and senior home. Building facts: the architects' brochure,
 * concept layouts of November 2026. The 42 free beds, the cost and the meeting:
 * the mandir's New Year announcement. The brochure does not mention free beds.
 */
export const project = {
  name: "Shree Ram Mandir Community Centre",
  title: "A retirement home for our Hindu elders",
  lead: "With the blessings of Shree Ram, the mandir plans to build a community centre beside the temple. At its heart is a home where our Hindu elders may live with dignity, comfort and care.",
  cost: "KES 1 billion",
  why: [
    "In many of our homes, children go abroad to study in the UK, the USA, Canada, Australia and other countries, and most settle there. They wish to see their ageing parents well cared for, while many parents prefer to remain in Kenya.",
    "This home will serve these families, and elders in need who cannot meet the cost of care.",
  ],
  first: "The mandir knows of no other facility like it in East and Central Africa.",
  facts: [
    { value: "142", label: "residential beds, from shared rooms to private apartments" },
    { value: "42", label: "beds to be offered completely free of cost to elders in need" },
    { value: "KES 1 billion", label: "estimated project cost" },
  ],
  size: "Three basements and two ground floors, with eleven floors above, the last of them a roof garden.",
  figures: [
    { value: "24,000 sq m", label: "built-up area" },
    { value: "1,000 sq m", label: "temple extension" },
    { value: "175", label: "parking bays" },
    { value: "6", label: "lifts" },
  ],
  /** Top of the building first. `kind` sets the colour. */
  floors: [
    { level: "Eleventh floor", kind: "garden", title: "Roof garden", text: "A sky garden with 16 day beds, a walking track, terraced gardens and a rooftop lounge." },
    { level: "Sixth to tenth floors", kind: "homes", title: "Independent and assisted living, 75 beds", text: "Each floor has 11 studios and 2 two-bedroom apartments, with a residents' lounge, a terrace and assisted bathrooms." },
    { level: "Fifth floor", kind: "homes", title: "Memory and dementia care, 20 beds", text: "Twenty private ensuite rooms, with nurse stations, assisted bathrooms and lounges." },
    { level: "Fourth floor", kind: "homes", title: "Shared living, 47 beds", text: "Seven dormitories of four to six beds and seven double rooms, with nurse stations and lounges for residents and visitors." },
    { level: "Third floor", kind: "homes", title: "The social heart of the home", text: "A cafeteria for 100, a 40-seat cinema, a library, a games lounge and an indoor garden." },
    { level: "Second floor", kind: "care", title: "Medical centre", text: "Consultation and procedure rooms, emergency ward, laboratory, pharmacy, CT scan and X-ray, with 13 in-patient beds." },
    { level: "First floor", kind: "ground", title: "Wedding and multipurpose halls", text: "Two halls of 406 and 450 sq m, used together or separately, with a kitchen, bride and groom rooms and terraces." },
    { level: "Upper ground floor", kind: "ground", title: "Temple extension and priests' homes", text: "A temple hall of 1,000 sq m, linked by a walkway to the present temple, and three homes for the priests." },
    { level: "Lower ground floor", kind: "ground", title: "Entrances, shops and coffee shop", text: "Lobbies for the home and the medical centre, a vegetarian supermarket, a coffee shop and other shops." },
    { level: "Three basements", kind: "parking", title: "Parking for 175 cars", text: "With lifts for visitors and patients, and a bed lift." },
  ],
  amenities: ["Temple for prayers", "Medical centre", "Nurse stations", "Cafeteria", "Cinema", "Library", "Games lounge", "Garden atrium", "Sky garden", "Walking track"],
  access: "The building stands beside the present mandir, between Bhanderi Road and Masari Road. It will have its own borehole water and two standby generators.",
  architects: "Constru Consultants Ltd., Architects and Urban Designers",
  developer: "Trustees of Shree Ram Mandir Marwadi Rajputara Community",
  planNote: "Concept layouts of November 2026, subject to client and statutory approvals. Areas and counts are indicative.",
  video: { youtube: "K-ZiW-n9wQ8", title: "A walk through the proposed Shree Ram Mandir Community Centre", length: "4 min 37 s", credit: "Computer-generated walkthrough of the proposed building, by Immersia Visuals" },
  brochure: "/documents/shree-ram-mandir-community-centre.pdf",
  decision: "The project was approved unanimously at the special general meeting held at the mandir on 10 November. The meeting appointed Shri Gopakumar, trustee of the Sri Ayyappa temple, as chairman of the project.",
  roles: ["CEO and project manager", "Finance assistant", "Brand ambassador"],
  bhumiPoojan: "The mandir will announce the dates of the Bhumi Poojan. All devotees are requested to participate.",
};
