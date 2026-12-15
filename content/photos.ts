/**
 * Photographs from the current srmnairobi.com gallery. A photo appears on the
 * site once public/media/<file> exists: run `pnpm import:photos`, or save the
 * picture into public/media under the file name below.
 */
export type Photo = { file: string; alt: string; album: string; source: string };
const u = "https://srmnairobi.com/wp-content/uploads/";
const t = `${u}elementor/thumbs/`;
const darshan = "Darshan";
const prasad = "Preparing prasad, 2025";
const seva = "Food seva for 2,000 children, 12 January 2026";
const chalisa = "Hanuman Chalisa aarti, 25 April 2026";
const charity = "Food preparation for charity, 21 June 2026";
const sunder = "Sunderkand Path";
const janma = "Janmashtami midnight celebration";

export const photos: Photo[] = [
  { file: "mandir-main.jpg", alt: "Shree Ram Mandir, Nairobi", album: darshan, source: `${u}2024/03/main-2-1024x560.jpg` },
  { file: "main-murtis.jpg", alt: "The main murtis", album: darshan, source: `${u}2024/03/Mandir-main-Moorti-768x512.jpg` },
  { file: "ram.jpg", alt: "Shree Ram", album: darshan, source: `${u}2024/03/Ram-Main-Image-768x1024.jpeg` },
  { file: "hanumanji.jpg", alt: "Hanumanji", album: darshan, source: `${u}2024/03/hanuman-ji-1-733x1024.jpg` },
  { file: "ganeshji.jpg", alt: "Ganeshji", album: darshan, source: `${u}2024/03/Ganesh-958x1024.jpg` },
  { file: "krishna.jpg", alt: "Shree Krishna", album: darshan, source: `${u}2024/03/krishna-865x1024.jpg` },
  { file: "durga.jpg", alt: "Durga Maa", album: darshan, source: `${u}2024/03/durga-754x1024.jpg` },
  { file: "sesh-naag.jpg", alt: "Sesh Naag", album: darshan, source: `${u}2024/03/sesh-naag-2-1024x683.jpg` },
  { file: "darshan-1.jpg", alt: "Darshan at the mandir", album: darshan, source: `${u}2024/03/DSC_0018-1024x844.jpg` },
  { file: "darshan-2.jpg", alt: "Darshan at the mandir", album: darshan, source: `${u}2024/03/DSC_0016-1024x922.jpg` },
  { file: "history.jpg", alt: "From the history of the mandir", album: "History", source: `${u}2024/03/Our-History-1024x566.jpg` },
  { file: "prasad-pot.jpg", alt: "Prasad in the mandir kitchen", album: prasad, source: `${t}Ram-Mandir-Pot-rid19abfxf5v7tz11i5zqkdw655rqzcj399c9fte28.jpeg` },
  { file: "prasad-1.jpg", alt: "Preparing prasad", album: prasad, source: `${t}Ram-Mandir-Food-Preparation1-rid199dlql4kw80e6zrd62mfkraeja8sr4lus5us8g.jpeg` },
  { file: "prasad-2.jpg", alt: "Preparing prasad", album: prasad, source: `${t}Ram-Mandir-Food-Preparation2-rid198frjr3akm1rchcqlkuyzdf1bl52ezydavw6eo.jpeg` },
  { file: "prasad-3.jpg", alt: "Preparing prasad", album: prasad, source: `${t}Ram-Mandir-Food-Preparation3-rid197hxcx209034hyy4133idzjo3w1c2vavtlxkkw.jpeg` },
  { file: "prasad-4.jpg", alt: "Preparing prasad", album: prasad, source: `${t}Ram-Mandir-Food-Preparation4-rid196k3630pxe4hngjhglc1sloaw6xlqqnecbyyr4.jpeg` },
  { file: "seva-2.jpg", alt: "Volunteers preparing food for 2,000 children", album: seva, source: `${t}Jai-Shreeram-volunteers-doing-Seva-for-2000-children-food-donation2-rid29nomdmyagn53nq5apvyznvw2lcqmfa0prvvzao.jpeg` },
  { file: "seva-3.jpg", alt: "Volunteers preparing food for 2,000 children", album: seva, source: `${t}Jai-Shreeram-volunteers-doing-Seva-for-todays-2000-children-food-donation3-rid29mqs6sx0516gt7qo5e7j2i0pdnmw35d8alxdgw.jpeg` },
  { file: "seva-4.jpg", alt: "Volunteers preparing food for 2,000 children", album: seva, source: `${t}Jai-Shreeram-volunteers-doing-Seva-for-todays-2000-children-food-donation4-rid29lsxzyvptf7typc1kwg2h45c5yj5r0pqtbyrn4.jpeg` },
  { file: "seva-5.jpg", alt: "Volunteers preparing food for 2,000 children", album: seva, source: `${t}Jai-Shreeram-volunteers-doing-Seva-for-todays-2000-children-food-donation5-rid29kv3t4ufht9746xf0eolvq9yy9ffew29c205tc.jpeg` },
  { file: "seva-6.jpg", alt: "Volunteers preparing food for 2,000 children", album: seva, source: `${t}Jai-Shreeram-volunteers-doing-Seva-for-todays-2000-children-food-donation6-rid29izffgruulbxf645vf5ooyj8iv7yqmradi2y5s.jpeg` },
  { file: "chalisa-1.jpg", alt: "Hanuman Chalisa aarti", album: chalisa, source: `${t}m1-rml5nbt63upgayjd9p0blfua5tp7dxchdd2wurhg8g.png` },
  { file: "chalisa-2.jpg", alt: "Hanuman Chalisa aarti", album: chalisa, source: `${t}m2-rml5mr4pxhx57jdemg2j2l253cj4ol2dyiq8aoc41c.jpeg` },
  { file: "chalisa-3.jpg", alt: "Hanuman Chalisa aarti", album: chalisa, source: `${t}m3-rml5mlhoshpf9vlljdmrnmhdj1axeefzxqtbf0kh2o.jpeg` },
  { file: "charity-1.jpg", alt: "Food being prepared for charity", album: charity, source: `${u}2026/06/f1-2-1024x810.jpeg` },
  { file: "charity-2.jpg", alt: "Food being prepared for charity", album: charity, source: `${u}2026/06/f2-2-1024x810.jpeg` },
  { file: "sunderkand-1.jpg", alt: "Sunderkand Path at the mandir", album: sunder, source: `${u}2026/06/p1-1024x576.jpeg` },
  { file: "sunderkand-2.jpg", alt: "Sunderkand Path at the mandir", album: sunder, source: `${u}2026/06/p2-1024x576.jpeg` },
  { file: "janmashtami-1.jpg", alt: "Janmashtami celebration", album: janma, source: `${u}2026/09/1-1024x472.jpeg` },
  { file: "janmashtami-2.jpg", alt: "Janmashtami celebration", album: janma, source: `${u}2026/09/2-1024x472.jpeg` },
  { file: "janmashtami-4.jpg", alt: "Janmashtami celebration", album: janma, source: `${u}2026/09/4-1024x472.jpeg` },
  { file: "janmashtami-5.jpg", alt: "Janmashtami celebration", album: janma, source: `${u}2026/09/5-1024x473.jpeg` },
];
