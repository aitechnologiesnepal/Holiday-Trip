import swoyambhunathImg from "@/assets/images/Swoyambhunath Temple.jpg";
import bhaktapur1Img from "@/assets/images_original/bhaktapur durbar square.jpg";
import bhaktapur2Img from "@/assets/images_original/Bhaktapur durbar square 2.jpg";
import chitwanRhinoImg from "@/assets/images_original/Chitwan Rhino Cruise.JPG";
import culturalProgramImg from "@/assets/images_original/Cultural program organized in hyatt.jpg";
import drinkDwarikaImg from "@/assets/images_original/Drink served in dwarika hotel.jpg";
import drinksDwarikaImg from "@/assets/images_original/drinks in dwarika hotel.jpg";
import guestMealImg from "@/assets/images_original/Guest enjoying their meal.JPG";
import mustangTripImg from "@/assets/images_original/Guest enjoying their mustang trip.jpeg";
import dhakaTopiImg from "@/assets/images_original/hyatt program where guest are wearing nepali dhaka topi.jpg";
import kathmanduDurbarImg from "@/assets/images_original/kathmandu.jpg";
import lakheJatraImg from "@/assets/images_original/Lakhe jatra in bhaktapur.jpg";
import happyClientImg from "@/assets/images_original/our happy client in domestic airplanes.jpeg";
import dwarikaHospitalityImg from "@/assets/images_original/Our smiling guest enjoying our hospitality in dwarika hotel.jpg";
import kidDhimeImg from "@/assets/images_original/Small kid playing dhime musical instrument in bhaktapur.jpg";

import everestImg from "@/assets/images_original/everest.jpg";
import annapurnaImg from "@/assets/images_original/annapurna.jpg";
import pokharaImg from "@/assets/images_original/pokhara.jpg";

export interface GalleryItem {
  id: string;
  title: string;
  category: "destinations" | "adventures" | "cultural" | "hospitality";
  img: string;
  description: string;
  location: string;
}

export const galleryCategories = [
  { id: "all", label: "All Memories" },
  { id: "destinations", label: "Destinations" },
  { id: "adventures", label: "Adventures" },
  { id: "cultural", label: "Cultural Heritage" },
  { id: "hospitality", label: "Premium Services & Luxury" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Majestic Swoyambhunath Stupa",
    category: "destinations",
    img: swoyambhunathImg,
    location: "Kathmandu Valley",
    description: "The ancient religious complex atop a hill in the Kathmandu Valley, also known as the Monkey Temple, offering a panoramic view of the capital."
  },
  {
    id: "gal-2",
    title: "Kathmandu Durbar Square Heritage",
    category: "destinations",
    img: kathmanduDurbarImg,
    location: "Kathmandu",
    description: "An spectacular view of ancient architecture, stone temples, and exquisite wood carvings at the heart of the capital city."
  },
  {
    id: "gal-3",
    title: "Bhaktapur Durbar Square Monuments",
    category: "destinations",
    img: bhaktapur1Img,
    location: "Bhaktapur",
    description: "A showcase of Nepal's medieval art and architecture, with highly detailed pottery squares, palace complexes, and grand brick structures."
  },
  {
    id: "gal-4",
    title: "Majestic Mount Everest Peaks",
    category: "destinations",
    img: everestImg,
    location: "Solukhumbu Region",
    description: "The top of the world. Captivating views of snowcapped Himalayan giants during our legendary mountain excursions."
  },
  {
    id: "gal-5",
    title: "Stunning Annapurna Massif",
    category: "destinations",
    img: annapurnaImg,
    location: "Annapurna Range",
    description: "Towering snow-clad peaks of the Annapurna mountain range framing lush valley trails and dramatic gorges."
  },
  {
    id: "gal-6",
    title: "Jeep Safari in Upper Mustang",
    category: "adventures",
    img: mustangTripImg,
    location: "Upper Mustang",
    description: "Navigating the rugged, windswept desert canyons of Mustang by 4x4, surrounded by spectacular red-cliff formations."
  },
  {
    id: "gal-7",
    title: "One-Horned Rhino Safari Cruise",
    category: "adventures",
    img: chitwanRhinoImg,
    location: "Chitwan National Park",
    description: "An authentic river safari observing the rare and majestic Great One-Horned Rhinoceros grazing peacefully along the Rapti River."
  },
  {
    id: "gal-8",
    title: "Domestic Scenic Mountain Flights",
    category: "adventures",
    img: happyClientImg,
    location: "Himalayas Altitude",
    description: "Our happy guests enjoying a thrilling window seat perspective of the massive Himalayan peaks on a domestic charter flight."
  },
  {
    id: "gal-9",
    title: "Vibrant Lakhe Jatra Performance",
    category: "cultural",
    img: lakheJatraImg,
    location: "Bhaktapur",
    description: "A breathtaking traditional masked street dance representing protector deities, performed during seasonal festivals in the ancient city of Bhaktapur."
  },
  {
    id: "gal-10",
    title: "Corporate Program Guest Welcomes",
    category: "cultural",
    img: dhakaTopiImg,
    location: "Hyatt Regency Kathmandu",
    description: "Welcoming corporate delegates and VIP guests with traditional Nepali Dhaka Topi during special gala events and seminars."
  },
  {
    id: "gal-11",
    title: "Traditional Newari Dhime Drummer",
    category: "cultural",
    img: kidDhimeImg,
    location: "Bhaktapur",
    description: "A passionate young musician playing the traditional Newari 'Dhime' drum during local festivals, keeping ancient heritage alive."
  },
  {
    id: "gal-12",
    title: "Elegant Cultural Dances",
    category: "cultural",
    img: culturalProgramImg,
    location: "Hyatt Regency Kathmandu",
    description: "Enchanting traditional Nepalese cultural dances staged during a premium corporate hospitality evening for international delegates."
  },
  {
    id: "gal-13",
    title: "Dwarika's Heritage Luxury Stays",
    category: "hospitality",
    img: dwarikaHospitalityImg,
    location: "Dwarika's Hotel Kathmandu",
    description: "Our special VIP guests enjoying legendary Nepalese hospitality amidst meticulously restored woodcraft and brick palaces."
  },
  {
    id: "gal-14",
    title: "Authentic Fine Culinary Experiences",
    category: "hospitality",
    img: guestMealImg,
    location: "Kathmandu Luxury",
    description: "Delighted travelers enjoying premium organic dining, showcasing traditional local ingredients cooked to international standards."
  },
  {
    id: "gal-15",
    title: "Signature Himalayan Refreshments",
    category: "hospitality",
    img: drinkDwarikaImg,
    location: "Dwarika's Courtyard",
    description: "Sipping refreshing local signature beverages served in style within the peaceful heritage brick courtyard."
  },
  {
    id: "gal-16",
    title: "Exquisite Signature Cocktails",
    category: "hospitality",
    img: drinksDwarikaImg,
    location: "Lounge & Bar",
    description: "Artisanal signature cocktails crafted by award-winning bartenders, combining international spirits with unique mountain botanicals."
  }
];
