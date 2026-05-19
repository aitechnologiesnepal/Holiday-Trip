export interface DayItinerary {
  day: number;
  title: string;
  desc: string;
  accommodation: string;
  meals: string;
  maxAltitude?: string;
}

export const curatedItineraries: Record<string, DayItinerary[]> = {
  "Everest Base Camp Tour": [
    {
      day: 1,
      title: "Flight to Lukla (2,860m) & Trek to Phakding (2,610m)",
      desc: "Embark on an early morning scenic flight to the legendary Hillary Tenzing Airport in Lukla. Meet your Sherpa crew and begin a gentle downhill trek along the Dudh Koshi River to the village of Phakding.",
      accommodation: "Boutique Tea House",
      meals: "B, L, D",
      maxAltitude: "2,860m"
    },
    {
      day: 2,
      title: "Trek to Namche Bazaar (3,440m)",
      desc: "Cross several suspension bridges decorated with prayer flags. Climb steeply through rhododendron forests to reach Namche Bazaar, the historical Sherpa capital and trading hub of the Everest region.",
      accommodation: "Premium Mountain Lodge",
      meals: "B, L, D",
      maxAltitude: "3,440m"
    },
    {
      day: 3,
      title: "Acclimatization Day in Namche Bazaar",
      desc: "Spend a vital acclimatization day exploring Namche Bazaar. Take a short, steep hike to the Everest View Hotel for your very first glimpse of Mount Everest, Lhotse, Ama Dablam, and Thamserku.",
      accommodation: "Premium Mountain Lodge",
      meals: "B, L, D",
      maxAltitude: "3,880m"
    },
    {
      day: 4,
      title: "Trek to Tengboche Monastery (3,860m)",
      desc: "Walk along a scenic trail with Everest directly ahead. Descend to the river, cross a bridge, and climb steeply up to Tengboche, home to the largest Buddhist monastery in the Khumbu region.",
      accommodation: "Comfort Tea House",
      meals: "B, L, D",
      maxAltitude: "3,860m"
    },
    {
      day: 5,
      title: "Trek to Dingboche (4,410m)",
      desc: "Follow the trail past alpine meadows, stone walls, and small Sherpa settlements. Cross the Imja Khola and make a gentle climb to the windy valley village of Dingboche.",
      accommodation: "Dingboche Alpine Lodge",
      meals: "B, L, D",
      maxAltitude: "4,410m"
    },
    {
      day: 6,
      title: "Second Acclimatization Day (Nagarjun Hill hike)",
      desc: "Hike up Nagarjun Hill (5,100m) for a stunning view of Island Peak, Makalu, and Lhotse. Acclimatization here is critical to safely ascending to the base camp over the coming days.",
      accommodation: "Dingboche Alpine Lodge",
      meals: "B, L, D",
      maxAltitude: "5,100m"
    },
    {
      day: 7,
      title: "Trek to Lobuche (4,940m)",
      desc: "Climb slowly past the frozen streams of Thukla. Pause at the climbers' memorial to pay respects to legendary mountaineers, then follow the Khumbu Glacier moraine up to Lobuche.",
      accommodation: "Standard Tea House",
      meals: "B, L, D",
      maxAltitude: "4,940m"
    },
    {
      day: 8,
      title: "Trek to Everest Base Camp (5,364m) & stay in Gorak Shep",
      desc: "The big day. Hike over rocky trails alongside the Khumbu Glacier to Gorak Shep. Continue to Everest Base Camp, stand on the legendary site beneath the Khumbu Icefall, then return to Gorak Shep.",
      accommodation: "Basic Lodge",
      meals: "B, L, D",
      maxAltitude: "5,364m"
    },
    {
      day: 9,
      title: "Sunrise at Kala Patthar (5,550m) & Trek to Pheriche (4,240m)",
      desc: "Rise at dawn to climb Kala Patthar, the highest viewpoint of the trek, to witness a spectacular sunrise over Mount Everest. Descend past Gorak Shep and continue walking down to Pheriche village.",
      accommodation: "Standard Tea House",
      meals: "B, L, D",
      maxAltitude: "5,550m"
    },
    {
      day: 10,
      title: "Trek back to Namche Bazaar (3,440m)",
      desc: "Descend rapidly as you get back to richer oxygen levels. Cross bridges, pass through juniper forests, and return to the bustling cafes, hot showers, and comforts of Namche Bazaar.",
      accommodation: "Premium Mountain Lodge",
      meals: "B, L, D",
      maxAltitude: "4,240m"
    },
    {
      day: 11,
      title: "Trek back to Lukla (2,860m)",
      desc: "Enjoy your final day of trekking. Walk downhill along the Dudh Koshi River, crossing several high suspension bridges before climbing back up to Lukla to celebrate with your team.",
      accommodation: "Boutique Tea House",
      meals: "B, L, D",
      maxAltitude: "3,440m"
    },
    {
      day: 12,
      title: "Fly back to Kathmandu",
      desc: "Take an early morning flight back from Lukla to Kathmandu. Check into your hotel, take a refreshing shower, and enjoy a free afternoon to relax or shop in the colorful Thamel bazaar.",
      accommodation: "Heritage Hotel Kathmandu",
      meals: "B, D",
      maxAltitude: "1,400m"
    },
    {
      day: 13,
      title: "Sightseeing at Kathmandu UNESCO World Heritage Sites",
      desc: "Enjoy a fully guided tour of Kathmandu Durbar Square, the ancient Swoyambhunath Temple, and Boudhanath Stupa. In the evening, enjoy a special cultural farewell dinner.",
      accommodation: "Heritage Hotel Kathmandu",
      meals: "B, D",
      maxAltitude: "1,400m"
    },
    {
      day: 14,
      title: "Final Departure",
      desc: "Your travel concierge will assist with your airport transfer. Bid farewell to Nepal, carrying the lifelong memories of your journey to the roof of the world.",
      accommodation: "N/A",
      meals: "B",
      maxAltitude: "1,400m"
    }
  ],
  "Annapurna Base Camp Heli Tour": [
    {
      day: 1,
      title: "Early Sunrise Flight to Annapurna Base Camp & Return",
      desc: "Board a premium private helicopter from Pokhara Airport. Fly past towering cliffs and deep glacial gorges to land directly in the Annapurna Sanctuary at 4,130m. Enjoy a hot gourmet breakfast surrounded by a 360-degree wall of snowcapped mountains, including Annapurna I, Machhapuchhre, and Gangapurna, before taking a scenic helicopter return flight.",
      accommodation: "Pokhara Lakeside Luxury Resort",
      meals: "B, D",
      maxAltitude: "4,130m"
    }
  ],
  "Chitwan Wildlife Tour": [
    {
      day: 1,
      title: "Travel to Chitwan & Sunset River Walk",
      desc: "Take a scenic drive or flight from Kathmandu to Chitwan National Park. Check into your premium jungle resort. In the late afternoon, take a quiet walk to the Rapti River banks to witness a golden sunset with local refreshments.",
      accommodation: "Luxury Riverfront Jungle Resort",
      meals: "L, D",
      maxAltitude: "150m"
    },
    {
      day: 2,
      title: "Jungle Jeep Safari & Tharu Tribal Cultural Dance",
      desc: "Embark on an exciting 4x4 open-top jeep safari to spot Great One-Horned Rhinos, Bengal tigers, and bird species. Glide in a hand-carved canoe down the Rapti River. Spend the evening enjoying a drum dance by the local Tharu community.",
      accommodation: "Luxury Riverfront Jungle Resort",
      meals: "B, L, D",
      maxAltitude: "150m"
    },
    {
      day: 3,
      title: "Elephant Breeding Center & Return Flight",
      desc: "Visit the nearby Elephant Conservation Center to learn about local wildlife preservation efforts. After a hot breakfast, transfer to Bharatpur Airport for your return flight to Kathmandu or Pokhara.",
      accommodation: "N/A",
      meals: "B",
      maxAltitude: "150m"
    }
  ],
  "Upper Mustang Tour": [
    {
      day: 1,
      title: "Drive to Pokhara (822m)",
      desc: "Take a scenic drive along the Trishuli and Marshyangdi rivers, passing terraced fields and green hills, to reach Pokhara, the city of lakes.",
      accommodation: "Pokhara Boutique Resort",
      meals: "B, D",
      maxAltitude: "822m"
    },
    {
      day: 2,
      title: "Fly to Jomsom & Drive to Kagbeni (2,800m)",
      desc: "Fly between the huge Dhaulagiri and Annapurna ranges to land in Jomsom. Board a 4WD jeep and drive along the Kali Gandaki River bed to reach the ancient gateway village of Kagbeni.",
      accommodation: "Kagbeni Guest House",
      meals: "B, L, D",
      maxAltitude: "2,800m"
    },
    {
      day: 3,
      title: "Drive to Ghami (3,520m) via restricted Upper Mustang gate",
      desc: "Enter the restricted area of Upper Mustang. Drive past red-cliff canyons, high passes, and wind-carved caves. Cross the Kali Gandaki River and arrive in the picturesque village of Ghami.",
      accommodation: "Ghami Teahouse",
      meals: "B, L, D",
      maxAltitude: "3,520m"
    },
    {
      day: 4,
      title: "Drive to Lo Manthang (3,840m) - The Capital",
      desc: "Drive past the longest Mani wall in Mustang. Cross windy mountain passes to finally enter Lo Manthang, the historic walled capital of the ancient Kingdom of Lo.",
      accommodation: "Lo Manthang Heritage Lodge",
      meals: "B, L, D",
      maxAltitude: "3,840m"
    },
    {
      day: 5,
      title: "Exploration of Lo Manthang & Sky Caves",
      desc: "Explore the ancient royal palace, centuries-old monasteries (Chode and Jampa), and take a short trip to Chhoser to explore the five-story Jhong Sky Caves carved into vertical cliffs.",
      accommodation: "Lo Manthang Heritage Lodge",
      meals: "B, L, D",
      maxAltitude: "3,950m"
    },
    {
      day: 6,
      title: "Drive to Tsarang (3,560m)",
      desc: "Drive back through spectacular desert landscapes to Tsarang, home to a massive ancient monastery complex and a beautiful palace containing old relics.",
      accommodation: "Tsarang Traditional Lodge",
      meals: "B, L, D",
      maxAltitude: "3,560m"
    },
    {
      day: 7,
      title: "Drive to Syangboche (3,800m)",
      desc: "Trace your way back south across high altitude cols, stopping in quiet villages to experience the local lifestyle of the Himalayan mountain dwellers.",
      accommodation: "Syangboche Guest House",
      meals: "B, L, D",
      maxAltitude: "3,800m"
    },
    {
      day: 8,
      title: "Drive back to Kagbeni (2,800m)",
      desc: "Descend past the restricted gate to exit Upper Mustang. Check in at Kagbeni and spend the afternoon wandering its historic medieval alleyways.",
      accommodation: "Kagbeni Guest House",
      meals: "B, L, D",
      maxAltitude: "2,800m"
    },
    {
      day: 9,
      title: "Drive to Tatopani Hot Springs (1,190m)",
      desc: "Drive down the Kali Gandaki Gorge, the deepest gorge in the world. Arrive in Tatopani and soak your muscles in natural therapeutic hot springs along the river.",
      accommodation: "Tatopani Garden Lodge",
      meals: "B, L, D",
      maxAltitude: "2,800m"
    },
    {
      day: 10,
      title: "Drive to Pokhara",
      desc: "Complete your jeep loop by driving back to Pokhara. Spend a free evening strolling the lively lakeside markets and bars.",
      accommodation: "Pokhara Boutique Resort",
      meals: "B",
      maxAltitude: "1,190m"
    },
    {
      day: 11,
      title: "Drive back to Kathmandu",
      desc: "Drive back to the capital. Share a beautiful celebratory farewell dinner at a premium Newari house.",
      accommodation: "Heritage Hotel Kathmandu",
      meals: "B, D",
      maxAltitude: "1,400m"
    },
    {
      day: 12,
      title: "Final Transfer & Departure",
      desc: "Transfer to Tribhuvan International Airport for your return flight home.",
      accommodation: "N/A",
      meals: "B",
      maxAltitude: "1,400m"
    }
  ]
};

export function generateItinerary(title: string, durationStr: string, includes: string[]): DayItinerary[] {
  // Check if a curated one exists
  if (curatedItineraries[title]) {
    return curatedItineraries[title];
  }

  // Parse days from duration (e.g. "5 Days" -> 5)
  const daysMatch = durationStr.match(/(\d+)\s*Day/i);
  const days = daysMatch ? parseInt(daysMatch[1]) : 5;

  const list: DayItinerary[] = [];

  // Day 1
  list.push({
    day: 1,
    title: `Arrival & Welcome at ${title.includes("Thailand") || title.includes("Dubai") || title.includes("Maldives") || title.includes("Bali") || title.includes("Europe") ? "Destination Hub" : "Kathmandu Airport"}`,
    desc: `Arrive at your primary destination gateway for the ${title}. Transfer privately to your luxury hotel and enjoy an introductory briefing with your dedicated tour concierge.`,
    accommodation: "Premium Boutique Hotel",
    meals: "Dinner"
  });

  // Intermediate Days
  for (let i = 2; i < days; i++) {
    let dayTitle = `Explore Landmarks & Cultural Highlights`;
    let dayDesc = `Embark on a comprehensive guided sightseeing program. Experience key highlights included in your trip: ${includes.slice(0, 3).join(", ")}, with private transfers and expert guidance.`;
    let accommodation = "Premium Boutique Hotel";
    let meals = "Breakfast, Lunch";

    // Customize on the basis of package name
    if (title.toLowerCase().includes("thailand")) {
      if (i === 2) {
        dayTitle = "Bangkok Grand Palace & River Temple Tour";
        dayDesc = "Visit the stunning Wat Phra Kaew (Temple of Emerald Buddha) and Wat Arun (Temple of Dawn), followed by a traditional lunch cruise along the Chao Phraya River.";
      } else if (i === 3) {
        dayTitle = "Travel to Pattaya & Coral Island Excursion";
        dayDesc = "Board a fast speedboat to Coral Island (Koh Larn) to enjoy white-sand beaches, crystal clear waters, snorkeling, and refreshing tropical cocktails.";
        accommodation = "Beachfront Resort Pattaya";
      } else {
        dayTitle = "Shopping & Modern Bangkok Skyline Dining";
        dayDesc = "Spend a relaxed day exploring Bangkok's premier malls like Siam Paragon. In the evening, enjoy a special rooftop dinner overlooking the illuminated city skyline.";
      }
    } else if (title.toLowerCase().includes("dubai")) {
      if (i === 2) {
        dayTitle = "Burj Khalifa Observation Deck & Dubai Mall";
        dayDesc = "Ascend the world's tallest building to enjoy views of the city, followed by a shopping trip and the famous fountain laser show in Dubai Mall.";
      } else if (i === 3) {
        dayTitle = "Thrilling Desert Safari & Barbecue Sunset Camp";
        dayDesc = "Embark on an exciting 4x4 dune bashing excursion into the red desert. Watch a spectacular sunset and enjoy a traditional barbecue dinner, camel riding, and fire shows.";
      } else {
        dayTitle = "Heritage Souk Sightseeing & Dhow Marina Cruise";
        dayDesc = "Visit the historic Al Fahidi neighborhood, cross the creek in an Abra boat to explore Spice and Gold Souks, and enjoy a premium dinner cruise on Dubai Marina.";
      }
    } else if (title.toLowerCase().includes("maldives")) {
      if (i === 2) {
        dayTitle = "Private Island Overwater Villa Relaxation";
        dayDesc = "Enjoy a peaceful day resting in your luxury overwater villa. Take a swim in the turquoise lagoon directly from your deck and enjoy beachside drinks.";
        accommodation = "Luxury Overwater Resort Villa";
        meals = "B, L, D";
      } else if (i === 3) {
        dayTitle = "Coral Reef Snorkeling & Marine Safari";
        dayDesc = "Embark on a guided boat tour to snorkel with colorful tropical fish, sea turtles, and harmless reef sharks in the house reef.";
        accommodation = "Luxury Overwater Resort Villa";
        meals = "B, L, D";
      } else {
        dayTitle = "Sunset Catamaran Sailing & Candlelit Dining";
        dayDesc = "Sail across the Maldivian atolls on a private catamaran as the sun sets, followed by a private romantic candlelit seafood dinner on the white sand.";
        accommodation = "Luxury Overwater Resort Villa";
        meals = "B, L, D";
      }
    } else if (title.toLowerCase().includes("bali")) {
      if (i === 2) {
        dayTitle = "Ubud Art Market, Sacred Monkey Forest & Swings";
        dayDesc = "Explore the vibrant Ubud Art Market and high-flying jungle swings, followed by a guided tour of the historical monkey sanctuary.";
        accommodation = "Boutique Jungle Resort Ubud";
      } else if (i === 3) {
        dayTitle = "Nusa Penida High-Cliffs Boat Adventure";
        dayDesc = "Board a speedboat to Nusa Penida island to photograph Kelingking Beach (T-Rex Cliff) and swim in the clear lagoon of Angel's Billabong.";
      } else {
        dayTitle = "Uluwatu Sunset Temple Cliff & Kecak Fire Dance";
        dayDesc = "Visit the stunning sea temple of Uluwatu built on high cliffs, and watch an authentic traditional Kecak fire dance against a golden ocean sunset.";
      }
    }

    list.push({
      day: i,
      title: dayTitle,
      desc: dayDesc,
      accommodation,
      meals
    });
  }

  // Day N
  list.push({
    day: days,
    title: "Farewell Dinner & Final Airport Transfer",
    desc: "Complete any final souvenir shopping. Enjoy a celebratory farewell lunch with your concierge before taking a private transfer to the international airport for your flight home.",
    accommodation: "N/A",
    meals: "Breakfast"
  });

  return list;
}
