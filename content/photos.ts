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
  ramParivar: shot("ram-parivar.webp", "The murtis of Laxman, Ram and Sita, with Hanumanji seated beside them, against a gold curtain", "Ram Parivar", "राम परिवार"),
  radhaKrishna: shot("radha-krishna.webp", "The murtis of Krishna with his flute and Radha, with a peacock fan between them", "Radha Krishna", "राधा कृष्ण"),
  durga: shot("durga.webp", "The murti of Durga Maa in a pink and blue chunni, with a trishul beside her", "Durga Maa", "दुर्गा माँ"),
  hanuman: shot("hanumanji.webp", "The murti of Hanumanji in a white marble niche", "Hanumanji", "हनुमानजी"),
  lakshmi: shot("lakshmi-narayan.webp", "The murtis of Lakshmi and Narayan against a gold curtain", "Lakshmi Narayan", "लक्ष्मी नारायण"),
  mataji: shot("mataji.webp", "The murti of Mataji between two brass trishuls", "Mataji", "माताजी"),
  shiva: shot("shiva-linga.webp", "The Shiva Linga and Nag Dev in a white marble shrine", "Shiva Linga", "शिवलिंग"),
  ganesh: shot("ganeshji.webp", "The murti of Ganeshji with a red and gold fan behind", "Ganeshji", "गणेशजी"),
};
export const shrineList = Object.values(shrines);

export const temple = shot("temple.webp", "Shree Ram Mandir, Nairobi: the three spires with their flags, and the gate with the figure of Lord Ram above it");
export const hall = shot("hall.webp", "The main hall: a row of white marble shrines with saffron flags, reflected in the polished stone floor");
export const krishna = shot("krishna.webp", "Krishna with a peacock feather crown, surrounded by marigolds", "Shree Krishna", "श्री कृष्ण");
export const janmashtami = shot("janmashtami-4.webp", "Devotees gathered around a flower-covered swing on Janmashtami");
export const sunderkand = shot("sunderkand-2.webp", "Devotees sitting in a circle in the mandir, reading the Sunderkand together");
export const kitchen = shot("kitchen-3.webp", "Volunteers cutting vegetables together in the mandir kitchen");
export const pot = shot("pot.webp", "A large steel pot steaming over a wood fire");
export const serving = shot("seva-serving.webp", "A volunteer scooping a hot meal from a large pot");
export const carrots = shot("kitchen-4.webp", "Volunteers peeling potatoes and cutting carrots");

export const albums: { title: string; id: string; shots: Shot[] }[] = [
  { title: "Darshan", id: "darshan", shots: [...shrineList, krishna, shot("devi.webp", "Devi in a deep red dress with garlands", "Devi", "देवी"), shot("hanumanji-garland.webp", "Hanumanji with a garland of roses", "Hanumanji", "हनुमानजी"), hall] },
  { title: "Janmashtami at midnight", id: "janmashtami", shots: [janmashtami, ...["2", "3", "1", "5"].map((n) => shot(`janmashtami-${n}.webp`, "Devotees celebrating Janmashtami in the main hall"))] },
  { title: "Sunderkand Path", id: "sunderkand", shots: [sunderkand, shot("sunderkand-1.webp", "Devotees reading the Sunderkand, with a dholak player")] },
  { title: "Hanuman Chalisa aarti, 25 April 2026", id: "chalisa", shots: [shot("chalisa-aarti.webp", "Devotees holding the aarti tray together"), shot("chalisa-shrines.webp", "The Ram Parivar and Hanumanji shrines during the aarti"), shot("radha-krishna-chalisa.webp", "Radha Krishna dressed in purple with fresh garlands")] },
  { title: "Seva in the kitchen", id: "seva", shots: [kitchen, carrots, pot, shot("kitchen-1.webp", "Volunteers preparing vegetables"), serving, shot("kitchen-2.webp", "Washing tomatoes for the day's meal"), shot("charity-1.webp", "Volunteers at work in the kitchen, June 2026"), shot("charity-2.webp", "Rice cooking in a wide pan, June 2026")] },
];
