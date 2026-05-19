import everestImg from "@/assets/images_original/everest.jpg";
import kathmanduImg from "@/assets/images_original/kathmandu.jpg";
import chitwanImg from "@/assets/images_original/Chitwan Rhino Cruise.JPG";
import annapurnaImg from "@/assets/images_original/annapurna.jpg";
import pokharaImg from "@/assets/images_original/pokhara.jpg";

export interface Destination {
  title: string;
  region: string;
  tag: string;
  duration: string;
  altitude: string;
  description: string;
  img: string;
  difficulty: string;
}

export const destinations: Destination[] = [
  {
    title: "Everest Base Camp",
    region: "Khumbu, Solukhumbu",
    tag: "Trekking",
    duration: "14–16 Days",
    altitude: "5,364m",
    description: "The ultimate Himalayan pilgrimage. Trek through Sherpa villages, glacial moraines, and prayer flags to the foot of the world's highest mountain.",
    img: everestImg,
    difficulty: "Challenging",
  },
  {
    title: "Annapurna Circuit",
    region: "Gandaki Province",
    tag: "Trekking",
    duration: "12–21 Days",
    altitude: "5,416m",
    description: "Circumnavigate the Annapurna massif through diverse landscapes — from rice paddies and forests to alpine meadows and the Thorong La pass.",
    img: annapurnaImg,
    difficulty: "Challenging",
  },
  {
    title: "Kathmandu Valley",
    region: "Bagmati Province",
    tag: "Culture",
    duration: "3–5 Days",
    altitude: "1,400m",
    description: "Explore seven UNESCO World Heritage Sites — ancient palaces, sacred stupas, and vibrant living goddess shrines in Nepal's mystical capital.",
    img: kathmanduImg,
    difficulty: "Easy",
  },
  {
    title: "Pokhara Lakeside",
    region: "Gandaki Province",
    tag: "Leisure",
    duration: "3–5 Days",
    altitude: "822m",
    description: "Nepal's adventure capital. Serene Phewa Lake reflects the Annapurna range in perfect stillness — an idyllic base for treks and paragliding.",
    img: pokharaImg,
    difficulty: "Easy",
  },
  {
    title: "Chitwan National Park",
    region: "Narayani Province",
    tag: "Wildlife",
    duration: "3–4 Days",
    altitude: "150m",
    description: "Embark on jeep safaris through UNESCO-protected jungle to encounter one-horned rhinos, Bengal tigers, gharials, and vibrant birdlife.",
    img: chitwanImg,
    difficulty: "Easy",
  },
];
