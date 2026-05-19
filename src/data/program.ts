import everestImg from "@/assets/images_original/everest.jpg";
import annapurnaImg from "@/assets/images_original/annapurna.jpg";
import chitwanRhinoImg from "@/assets/images_original/Chitwan Rhino Cruise.JPG";
import mustangTripImg from "@/assets/images_original/Guest enjoying their mustang trip.jpeg";
import dhakaTopiImg from "@/assets/images_original/hyatt program where guest are wearing nepali dhaka topi.jpg";
import culturalProgramImg from "@/assets/images_original/Cultural program organized in hyatt.jpg";

export interface ProgramType {
  id: string;
  title: string;
  tag: string;
  img: string;
  summary: string;
  details: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
}

export const programTypes: ProgramType[] = [
  {
    id: "prog-mice",
    title: "MICE & Corporate Incentive Programs",
    tag: "Corporate",
    img: dhakaTopiImg,
    summary: "Complete conference management, team buildings, and reward travel programs designed for global corporate clients in luxury venues.",
    details: [
      "5-Star venues and luxury heritage hotel partnerships",
      "Comprehensive audio-visual, staging, and seating design",
      "Traditional Nepali welcome ceremonies and cultural gala nights",
      "Structured team-building excursions in Kathmandu & Pokhara"
    ]
  },
  {
    id: "prog-culture",
    title: "Heritage & Educational Cultural Immersion",
    tag: "Cultural & Academic",
    img: culturalProgramImg,
    summary: "Immersive field trips and educational programs focusing on medieval history, architectural conservation, and community development.",
    details: [
      "Guided interactions with archaeologists, historians, and monks",
      "Hands-on pottery and woodcraft workshops in Bhaktapur",
      "Visits to rural community projects and monasteries",
      "Interaction sessions on Nepalese culture, Buddhism, and Hinduism"
    ]
  },
  {
    id: "prog-alpine",
    title: "Mountain Trek & Alpine Expeditions",
    tag: "High Adventure",
    img: everestImg,
    summary: "Safety-first structured trekking and mountaineering programs designed for both beginners and experienced climbers.",
    details: [
      "Experienced government-licensed UIAGM mountain guides",
      "Comprehensive medical kits and satellite communications",
      "Pre-trip physical assessment and high-altitude briefings",
      "Tailored acclimatization routes and premium alpine base camp setups"
    ]
  },
  {
    id: "prog-desert",
    title: "Off-Road Mustang Desert Adventures",
    tag: "Rugged Explorer",
    img: mustangTripImg,
    summary: "An epic 4x4 expedition across the high-altitude trans-Himalayan desert region of Mustang, visiting ancient cave systems.",
    details: [
      "Premium 4x4 vehicles with professional off-road support",
      "Accommodation in local luxury teahouses and boutique resorts",
      "Exploration of sky caves dating back over 2,000 years",
      "Breathtaking vistas of Nilgiri and Dhaulagiri mountain peaks"
    ]
  }
];

export const sampleItinerary: ItineraryDay[] = [
  {
    day: 1,
    title: "Arrival, Royal Welcome & Heritage Dinner",
    subtitle: "Dwarika's Heritage Hotel, Kathmandu",
    description: "Touch down in Kathmandu where you are met by our executive concierge. Travel in private transport to the award-winning Dwarika's Hotel. In the evening, enjoy a special 6-course welcome menu detailing traditional Nepali gastronomy and heritage organic ingredients.",
    highlight: "Traditional oil-lamp welcome ceremony & live sitar performance."
  },
  {
    day: 2,
    title: "Helicopter Sunrise over Everest & Alpine Breakfast",
    subtitle: "Everest Region / Kongde Viewpoint",
    description: "Board a private Airbus helicopter at dawn. Fly past huge glaciers and deep valleys to hover near Mount Everest. Land at 3,800m at a scenic ridge for a premium champagne breakfast overlooking the Everest massif, Lhotse, and Ama Dablam.",
    highlight: "Close-up flight past Mount Everest Base Camp & Khumbu Icefall."
  },
  {
    day: 3,
    title: "Ancient City Walking Tour & Hands-on Artistry",
    subtitle: "Medieval Bhaktapur Durbar Square",
    description: "Step back in time as we wander the cobblestone squares of Bhaktapur. Observe local clay potters and master woodcarvers. Participate in a private workshop painting traditional Mithila art guided by a local Newari heritage master.",
    highlight: "Exclusive private access to the inner temple libraries of Bhaktapur."
  },
  {
    day: 4,
    title: "Private Flight to Chitwan & River Wildlife Safari",
    subtitle: "Chitwan National Park / Rapti River",
    description: "Take a scenic domestic flight to Chitwan. Check into your luxury river resort. Board a silent wood-carved canoe at sunset to glide down the Rapti River, spotting rare great one-horned rhinos, marsh muggers, and gharial crocodiles.",
    highlight: "Sunset river cocktail sundowner with panoramic jungle views."
  },
  {
    day: 5,
    title: "Deep Jungle Trek & Tharu Tribal Festive Performance",
    subtitle: "Chitwan Wildlife Reserves",
    description: "Embark on an early morning deep jungle walking safari guided by senior naturalists. Search for Bengal tigers, wild elephants, and rich birdlife. Spend the evening enjoying a festive cultural drum and stick dance by the indigenous Tharu tribal community.",
    highlight: "Walking side-by-side with local naturalists tracing wild tiger footprints."
  },
  {
    day: 6,
    title: "Fly back to Kathmandu & Heritage Farewell Gala",
    subtitle: "Gala Event, Hyatt Regency Gardens",
    description: "Fly back to Kathmandu for a relaxing afternoon of spa therapy or shopping. In the evening, gather for a stunning farewell dinner in the lawns of Hyatt Regency, accompanied by beautiful live musical ensembles and Nepalese cultural dances.",
    highlight: "Elegant lighting, premium regional wines, and award ceremony."
  }
];

export const programInclusions = [
  {
    title: "Tailored Customization",
    desc: "Every program is designed from scratch, custom tailored to match your specific schedule, guest list, and travel goals."
  },
  {
    title: "24/7 Professional Concierge",
    desc: "A dedicated multi-lingual tour coordinator travels with your group to handle every single logistical detail."
  },
  {
    title: "Premium Luxury Transport",
    desc: "Fly in private charter helicopters, travel in modern SUVs, and sail in safe, private river cruises."
  },
  {
    title: "Safety & Wilderness Support",
    desc: "Comprehensive safety protocols, high-altitude pulse-oximeters, satellite tracking, and backup helicopters on stand-by."
  }
];
