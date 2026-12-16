/** Programmes, deities and history. Source: srmnairobi.com (about and gallery pages). */

/** day: 0 is Sunday. Set time when the committee confirms it, e.g. "6:30 pm". */
export const weekly: { day: number; dayName: string; name: string; detail: string; time: string | null }[] = [
  { day: 1, dayName: "Monday", name: "Ladies' Satsang", detail: "Led by the Stri Sabha", time: null },
  { day: 2, dayName: "Tuesday", name: "Sunderkand Path", detail: "Recitation from the Ramcharitmanas", time: null },
  { day: 4, dayName: "Thursday", name: "Jalaram Satsang", detail: "Bhajans in honour of Jalaram Bapa", time: null },
  { day: 6, dayName: "Saturday", name: "Shree Hanuman Chalisa", detail: "Followed by maha prasad", time: null },
];

/**
 * 2027 dates follow the New Delhi panchang. `on` is used for sorting and for
 * hiding past festivals; `date` is what visitors read.
 */
export const festivals: { name: string; date: string; on: string; from?: string; to?: string; unconfirmed?: boolean; note: string }[] = [
  { name: "Makar Sankranti", date: "14 January 2027", on: "2027-01-14", note: "The sun begins its northward journey. The Ram Katha opens on the same evening." },
  { name: "Maha Shivratri", date: "6 March 2027", on: "2027-03-06", note: "The sacred night of Bhagwan Shiva." },
  { name: "Holi", date: "22 March 2027", on: "2027-03-22", note: "The festival of colours. Holika Dahan is on the evening of 21 March." },
  { name: "Ram Navmi", date: "15 April 2027", on: "2027-04-15", note: "The birth of Bhagwan Shree Ram." },
  { name: "Hanuman Jayanti", date: "20 April 2027", on: "2027-04-20", note: "The birth of Shree Hanumanji." },
  // North Indian and Gujarati calendars give different dates, so it stays off the calendar until the mandir confirms.
  { name: "Shravan Maas", date: "July to August 2027", on: "2027-08-31", unconfirmed: true, note: "The holy month of devotion to Bhagwan Shiva. The mandir will confirm the dates." },
  { name: "Janmashtami", date: "24 to 25 August 2027", on: "2027-08-25", from: "2027-08-24", note: "The birth of Bhagwan Shree Krishna, celebrated at midnight." },
  { name: "Ganesh Chaturthi", date: "4 September 2027", on: "2027-09-04", note: "The birth of Shree Ganeshji." },
  { name: "Navratri", date: "From 30 September 2027", on: "2027-10-08", from: "2027-09-30", note: "Nine nights of devotion to Mataji, held in the Ram Krishna Hall." },
  { name: "Dussehra", date: "9 October 2027", on: "2027-10-09", note: "The victory of Bhagwan Shree Ram. Devotees come dressed as Shree Ram, Lakshmanji and Hanumanji." },
  { name: "Diwali and New Year", date: "29 October 2027", on: "2027-10-30", from: "2027-10-29", to: "2027-10-29", note: "The festival of lights, followed by the Hindu New Year." },
];

export const deities = [
  "Shree Ram Parivar", "Shree Ganeshji", "Shree Hanumanji", "Shree Radha Krishna", "Ambe Maa", "Gayatri Maa", "Shree Lakshmi Narayan",
  "Shiva Linga", "Shree Shankar Parvati Parivar", "Lord Ayyappa", "Mahavir Swami", "Jalaram Bapa", "Ramdev Pir", "Shree Sai Baba",
  "Shree Dattatrey", "Garudji", "Ganga Mata", "Shitla Mataji", "Baliya Dev", "Nag Dev", "Gau Mata",
];

export const history: { when: string; title: string; text: string }[] = [
  { when: "1919", title: "A foundation stone in Eastleigh", text: "The Marwari Rajputana community of Nairobi raised funds in memory of Maharajah Sumair Singh of Jodhpur and laid the foundation stone of Shree Ram Mandir at Eastleigh, Section III." },
  { when: "August 1955", title: "The Stri Sabha", text: "The pioneer members of the women's group became active. They later raised money to buy the vacant plot in front of the temple for community and charitable work, where around 500 children were fed every Sunday." },
  { when: "28 July 1993", title: "A new site in Parklands", text: "The mandir bought its present site that year, and the Kumbh Pooja was performed there." },
  { when: "21 February 1994", title: "The mandir moves to Parklands", text: "The mandir moved to Parklands under the chairmanship of Shri Pravinbhai Dodhia (Batukbhai). Pranpratishtha was performed the next day." },
  { when: "9 November 1997", title: "Ram Krishna Hall and Vivek Kutir", text: "Both were officially opened." },
  { when: "9 December 2001", title: "A foundation stone for Lord Ayyappa", text: "Members of the Sri Ayyappa Seva Samaj asked the mandir for a place to build their temple after a Hanuman Chalisa evening, and the mandir gladly agreed. The foundation stone was laid within the mandir grounds." },
  { when: "21 April 2002", title: "The present temple opens", text: "The Stri Sabha performed the opening of the doors of the renovated temple. It stands on 16 pillars, and families of devotees and well-wishers performed the pillar ceremonies. Dr Umesh Saini was one of the leading figures in its funding and building." },
  { when: "26 May 2002", title: "The Ayyappa temple", text: "Pranpratishtha of the Lord Ayyappa temple, beside the Havan Kund. The mandir's records describe it as the first of its kind on the African continent." },
  { when: "January 2024", title: "Celebrating with Ayodhya", text: "Three days of celebration in Parklands marked the opening of the Ram temple in Ayodhya." },
  { when: "December 2025", title: "Diwali honoured by UNESCO", text: "India's Minister of State for External Affairs, Kirti Vardhan Singh, joined celebrations at the mandir to mark UNESCO's recognition of Diwali as part of the heritage of humanity." },
];

export const founders = [
  "Shri Pratapji Bhatti", "Shri Khimrajji Gehlot", "Shri Jai Singhji", "Shri Sohan Singhji", "Shri Ganeshji", "Shri Peeru Mistry",
  "Shri Johar Singh Thakar", "Shri Nathooramji", "Shri Lalooji", "Shri Bhutaramji", "Shri Dhoolamji",
];

export const striSabha = [
  "Smt. Shakuntala Devi Sharma", "Smt. Savitri Devi Sharma", "Smt. Leela Devi Sharma", "Smt. Krishnakumari Sharma", "Smt. Hira Devi Bhatti",
  "Smt. Durgaben Parmar", "Smt. Kaushlya Rajput", "Smt. Veera Devi", "Smt. Mayawanti Aggarwal", "Smt. Ishwar Devi Aggarwal", "Smt. Mohin Galot",
  "Smt. Harbans Chawla", "Smt. Bhawari Devi", "Smt. Madhya Devi", "Smt. Puspha Ratod", "Smt. Sushila Devi Bhalla", "Smt. Saviti Behal",
  "Smt. Krishna Bhatti", "Smt. Brijna Behal",
];

export const places = [
  { name: "Ram Krishna Hall", text: "A large hall for functions and for Navratri, with a fully equipped modern kitchen and two levels of underground parking." },
  { name: "First-floor hall", text: "A smaller hall, on the same floor as the residences for priests and visiting sages." },
  { name: "Havan Kund", text: "The place of the sacred fire, beside the Ayyappa temple." },
  { name: "Sri Ayyappa temple", text: "A temple to Lord Ayyappa within the mandir grounds, with its own daily poojas, run by the Sri Ayyappa Seva Samaj." },
  { name: "Vivek Kutir", text: "Opened together with the Ram Krishna Hall in 1997." },
];
