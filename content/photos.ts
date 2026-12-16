import sizes from "./photo-sizes.json";

/**
 * Every photograph is of Shree Ram Mandir, Nairobi. Files are in public/media.
 * Photos from the food seva that show children's faces are left out on purpose:
 * ask for consent before adding them.
 */
export type Shot = { src: string; width: number; height: number; alt: string; name?: string; hindi?: string };
export const shot = (file: string, alt: string, name?: string, hindi?: string): Shot => {
  const [width, height] = (sizes as unknown as Record<string, [number, number]>)[file];
  return { src: `/media/${file}`, width, height, alt, name, hindi };
};

export const shrines = {
  ramParivar: shot("ram-parivar.webp", "The murtis of Lakshmanji, Shree Ram and Sita Mata, with Hanumanji seated beside them, before a gold curtain", "Shree Ram Parivar", "श्री राम परिवार"),
  radhaKrishna: shot("radha-krishna.webp", "The murtis of Shree Krishna with his flute and Radhaji, with a peacock fan between them", "Shree Radha Krishna", "श्री राधा कृष्ण"),
  durga: shot("durga.webp", "The murti of Durga Maa in a pink and blue chunni, with a trishul beside her", "Durga Maa", "दुर्गा माँ"),
  hanuman: shot("hanumanji.webp", "The murti of Shree Hanumanji in a white marble shrine", "Shree Hanumanji", "श्री हनुमानजी"),
  lakshmi: shot("lakshmi-narayan.webp", "The murtis of Lakshmi Mata and Bhagwan Narayan before a gold curtain", "Shree Lakshmi Narayan", "श्री लक्ष्मी नारायण"),
  mataji: shot("mataji.webp", "The murti of Mataji between two brass trishuls", "Mataji", "माताजी"),
  shiva: shot("shiva-linga.webp", "The Shiva Linga and Nag Dev in a white marble shrine", "Shiva Linga", "शिवलिंग"),
  ganesh: shot("ganeshji.webp", "The murti of Shree Ganeshji with a red and gold fan behind", "Shree Ganeshji", "श्री गणेशजी"),
};
export const shrineList = Object.values(shrines);

export const temple = shot("temple.webp", "Shree Ram Mandir, Nairobi: the three spires with their flags, and the gate with the figure of Bhagwan Shree Ram above it");
export const hall = shot("hall.webp", "The main hall: a row of white marble shrines with saffron flags, reflected in the polished stone floor");
export const krishna = shot("krishna.webp", "The murti of Shree Krishna with a peacock feather crown, surrounded by marigolds", "Shree Krishna", "श्री कृष्ण");
export const janmashtami = shot("janmashtami-4.webp", "Devotees gathered around a flower-covered swing on Janmashtami");
export const sunderkand = shot("sunderkand-2.webp", "Devotees sitting in a circle in the mandir, reading the Sunderkand together");
export const kitchen = shot("kitchen-3.webp", "Devotees preparing vegetables together in the mandir kitchen");
export const pot = shot("pot.webp", "A large steel pot steaming over a wood fire");
export const serving = shot("seva-serving.webp", "A volunteer serving a hot meal from a large pot");
export const carrots = shot("kitchen-4.webp", "Volunteers peeling potatoes and cutting carrots");

/** The proposed community centre. Source: the architects' brochure, November 2026. */
export const centre = shot("community-centre.webp", "Architects' impression of the Shree Ram Mandir Community Centre at dusk: a tall building with planted terraces, beside the mandir");
const plan = (file: string, name: string) => shot(`centre-${file}.webp`, `Architects' drawing: ${name.toLowerCase()}`, name);
export const plans = [
  plan("plan-roof", "Eleventh floor, roof garden"), plan("plan-sixth-to-tenth", "Sixth to tenth floors, apartments"), plan("plan-fifth", "Fifth floor, memory care"),
  plan("plan-fourth", "Fourth floor, shared living"), plan("plan-third", "Third floor, social floor"), plan("plan-second", "Second floor, medical centre"),
  plan("plan-first", "First floor, halls"), plan("plan-upper-ground", "Upper ground floor, temple extension"), plan("plan-lower-ground", "Lower ground floor, entrances and shops"),
  plan("plan-basement", "Basements 1 and 2, parking"), plan("section", "The whole building from the side"),
];

export const albums: { title: string; id: string; shots: Shot[] }[] = [
  { title: "Darshan", id: "darshan", shots: [...shrineList, krishna, shot("devi.webp", "The murti of Devi Maa adorned in deep red with garlands", "Devi Maa", "देवी माँ"), shot("hanumanji-garland.webp", "The murti of Shree Hanumanji with a garland of roses", "Shree Hanumanji", "श्री हनुमानजी"), hall] },
  { title: "Janmashtami at midnight", id: "janmashtami", shots: [janmashtami, ...["2", "3", "1", "5"].map((n) => shot(`janmashtami-${n}.webp`, "Devotees celebrating Janmashtami in the main hall"))] },
  { title: "Sunderkand Path", id: "sunderkand", shots: [sunderkand, shot("sunderkand-1.webp", "Devotees reading the Sunderkand, with a dholak player")] },
  { title: "Hanuman Chalisa aarti, 25 April 2026", id: "chalisa", shots: [shot("chalisa-aarti.webp", "Devotees holding the aarti tray together"), shot("chalisa-shrines.webp", "The Ram Parivar and Hanumanji shrines during the aarti"), shot("radha-krishna-chalisa.webp", "The murtis of Shree Radha Krishna adorned in purple with fresh garlands")] },
  { title: "Seva in the kitchen", id: "seva", shots: [kitchen, carrots, pot, shot("kitchen-1.webp", "Volunteers preparing vegetables"), serving, shot("kitchen-2.webp", "Washing tomatoes for the day's meal"), shot("charity-1.webp", "Volunteers at work in the kitchen, June 2026"), shot("charity-2.webp", "Rice cooking in a wide pan, June 2026")] },
];
