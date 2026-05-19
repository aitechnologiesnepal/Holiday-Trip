import everestImg from "@/assets/images_original/everest.jpg";
import kathmanduImg from "@/assets/images_original/kathmandu.jpg";
import chitwanImg from "@/assets/images_original/Chitwan Rhino Cruise.JPG";
import annapurnaImg from "@/assets/images_original/annapurna.jpg";
import pokharaImg from "@/assets/images_original/pokhara.jpg";
import heliTourImg from "@/assets/images_original/hero-mountains.jpg";

export interface Package {
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  img: string;
  tag: string | null;
  includes: string[];
}

export const nepalPackages: Package[] = [
  {
    title: "Everest Base Camp Tour",
    subtitle: "The Ultimate Trek",
    duration: "14 Days",
    price: "$1,899",
    img: everestImg,
    tag: "Most Popular",
    includes: [
      "Lukla return flights",
      "Certified Sherpa guide",
      "Tea house accommodation",
      "All trekking permits",
    ],
  },
  {
    title: "Annapurna Base Camp Heli Tour",
    subtitle: "Luxury Aerial View",
    duration: "1 Day",
    price: "$450",
    img: heliTourImg,
    tag: "Trending",
    includes: [
      "Helicopter flight to ABC",
      "Breakfast at Base Camp",
      "Aerial mountain views",
      "Pick up & drop off",
    ],
  },
  {
    title: "Upper Mustang Tour",
    subtitle: "The Forbidden Kingdom",
    duration: "12 Days",
    price: "$2,400",
    img: annapurnaImg,
    tag: null,
    includes: [
      "Restricted area permit",
      "4WD Jeep transportation",
      "Ancient monastery visits",
      "Local cultural experience",
    ],
  },
  {
    title: "Muktinath Darshan Package",
    subtitle: "Sacred Pilgrimage",
    duration: "5 Days",
    price: "$650",
    img: annapurnaImg,
    tag: null,
    includes: [
      "Flights to Jomsom",
      "Jeep to Muktinath",
      "Holy bath & Darshan",
      "Kathmandu sightseeing",
    ],
  },
  {
    title: "Rara Lake Tour",
    subtitle: "Queen of Lakes",
    duration: "7 Days",
    price: "$1,100",
    img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    tag: null,
    includes: [
      "Domestic flights",
      "Lakeside camping/lodging",
      "Horse riding around lake",
      "Talcha airport transfers",
    ],
  },
  {
    title: "Chitwan Wildlife Tour",
    subtitle: "Jungle Adventure",
    duration: "3 Days",
    price: "$350",
    img: chitwanImg,
    tag: null,
    includes: [
      "Jeep Safari",
      "Canoe ride",
      "Tharu cultural show",
      "National park entrance",
    ],
  },
  {
    title: "Mardi Himal Trek & Heli Tour",
    subtitle: "Hidden Gem",
    duration: "6 Days",
    price: "$850",
    img: annapurnaImg, // Placeholder
    tag: "New",
    includes: [
      "Short trek to High Camp",
      "Helicopter return",
      "Stunning Fish Tail views",
      "Local lodge stay",
    ],
  },
  {
    title: "Gosaikunda Helicopter Tour",
    subtitle: "Sacred Alpine Lake",
    duration: "1 Day",
    price: "$350",
    img: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    tag: null,
    includes: [
      "Morning heli flight",
      "Lakeside exploration",
      "Stunning lake views",
      "Safety oxygen kit",
    ],
  },
];

export const internationalPackages: Package[] = [
  {
    title: "Thailand Tour",
    subtitle: "Beaches & Temples",
    duration: "5 Days",
    price: "$599",
    img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop",
    tag: "Popular",
    includes: [
      "Bangkok city tour",
      "Pattaya coral island",
      "Daily breakfast",
      "Airport transfers",
    ],
  },
  {
    title: "Dubai Tour",
    subtitle: "The Desert Metropolis",
    duration: "5 Days",
    price: "$899",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
    tag: "Luxury",
    includes: [
      "Burj Khalifa visit",
      "Desert safari with dinner",
      "Dhow cruise",
      "Dubai mall shopping",
    ],
  },
  {
    title: "Singapore & Malaysia Tour",
    subtitle: "Dual Country Experience",
    duration: "7 Days",
    price: "$1,250",
    img: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=800&q=80",
    tag: null,
    includes: [
      "Sentosa island visit",
      "Genting Highlands",
      "Kuala Lumpur city tour",
      "Universal Studios",
    ],
  },
  {
    title: "Maldives Tour",
    subtitle: "Island Paradise",
    duration: "4 Days",
    price: "$1,450",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    tag: "Honey-Moon",
    includes: [
      "Water villa stay",
      "Speedboat transfers",
      "Snorkeling & water sports",
      "All-inclusive meals",
    ],
  },
  {
    title: "Europe Tour",
    subtitle: "Continental Discovery",
    duration: "12 Days",
    price: "$3,500",
    img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop",
    tag: "Grand",
    includes: [
      "Multiple city tours",
      "Inter-city rail/coach",
      "Guided museum visits",
      "Centrally located hotels",
    ],
  },
  {
    title: "Bali & Indonesia Tour",
    subtitle: "Tropical Escape",
    duration: "6 Days",
    price: "$799",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    tag: null,
    includes: [
      "Ubud swing tour",
      "Nusa Penida trip",
      "Beachfront resort",
      "Balinese massage",
    ],
  },
  {
    title: "India Tour Packages",
    subtitle: "Diverse Traditions",
    duration: "6 Days",
    price: "$450",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop",
    tag: null,
    includes: [
      "Golden Triangle tour",
      "Taj Mahal visit",
      "Rajasthan heritage",
      "Private transport",
    ],
  },
  {
    title: "Australia, Canada & USA Tours",
    subtitle: "The Big Adventure",
    duration: "15 Days",
    price: "Custom",
    img: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800&auto=format&fit=crop",
    tag: "Tailor-made",
    includes: [
      "Visa assistance",
      "International flights",
      "Custom itineraries",
      "Premium services",
    ],
  },
];
