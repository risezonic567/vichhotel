// Centralized editable placeholder data for Vibe Collective Hospitality
// TODO: client verify property/event details, contacts, prices and review claims before publishing.
const draft = (id, slug, name, destination, location) => ({
  id,
  slug,
  name,
  destination,
  location,
  metaTitle: `${name} | VICOH Hotel & Resorts`,
  metaDescription: `Explore ${name} in ${location}. Discover the stay and experiences available at this Vicoh Hotel & Resorts destination.`,
  heroImage: "",
  price: 0,
  currency: "₹",
  category: "",
  shortDescription: "",
  description: "",
  rooms: "",
  checkIn: "",
  checkOut: "",
  gallery: [],
  amenities: [],
  dining: [],
  experiences: [],
  phone: "+91 93105 40905",
  email: "",
  draft: true,
});

export const ourHotelsData = [
  // {
  //   id: 1,
  //   slug: "vicoh-grand-mumbai",

  //   name: "Vicoh Grand Mumbai",

  //   location: "Mumbai, Maharashtra",

  //   heroImage:
  //     "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",

  //   rating: 4.8,
  //   reviews: 324,
  //   price: 8500,
  //   currency: "₹",

  //   category: "Luxury Hotel",

  //   shortDescription:
  //     "A sophisticated urban retreat combining contemporary luxury, refined hospitality, and exceptional city experiences.",

  //   description:
  //     "Vicoh Grand Mumbai offers an elegant stay in the heart of the city, thoughtfully designed for both business and leisure travellers. From beautifully appointed rooms to curated dining and attentive service, every element is designed around comfort and effortless luxury.",

  //   rooms: "185 Rooms & Suites",

  //   checkIn: "2:00 PM",

  //   checkOut: "12:00 PM",

  //   gallery: [
  //     "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",

  //     "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop",

  //     "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1600&auto=format&fit=crop",
  //   ],

  //   amenities: [
  //     "Luxury Rooms & Suites",
  //     "Fine Dining Restaurant",
  //     "Rooftop Lounge",
  //     "Fitness Centre",
  //     "Swimming Pool",
  //     "24/7 Concierge",
  //     "Business Centre",
  //     "Valet Parking",
  //   ],

  //   dining: [
  //     "All-Day Dining Restaurant",
  //     "Signature Fine Dining",
  //     "Rooftop Lounge",
  //     "In-Room Dining",
  //   ],

  //   experiences: [
  //     "Central city location",
  //     "Premium rooms and suites",
  //     "Curated dining experiences",
  //     "Dedicated concierge service",
  //   ],

  //   phone: "+91 93105 40905",

  //   email: "reservations@vicohhotel.com",
  // },

  {
    id: 2,
    slug: "sparklyn-view-manali",
    name: "Sparklyn View, Manali",
    metaTitle: "Sparklyn View Manali | Mountain View Hotel by Vicoh",
    metaDescription: "Stay at Sparklyn View, Manali, with centrally heated rooms, private balconies and mountain views. Check dates and book your relaxing hill holiday today.",
    destination: "Manali",
    location: "Manali, Himachal Pradesh",
    heroImage: "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580914/room6.jpg",

    rating: 4.8,
    reviews: 324,
    price: 8500,
    currency: "₹",

    category: "Mountain Retreat",

    shortDescription:
      "Wake up to Himalayan views from your own balcony. Sparklyn View is a quiet 17-room retreat in Manali, made for slow mornings and cold evenings.",

    description:
      "Set against the dramatic landscape of Manali, VICOH Sparklyn View offers a peaceful escape with 17 well-appointed rooms, including 9 centrally heated rooms and personal balcony spaces for breathtaking views.",

    rooms: "17 Keys / Rooms",

    checkIn: "2:00 PM",
    checkOut: "12:00 PM",

    gallery: [
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580901/buildingview1.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580901/entrance2.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580914/receptions3.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580910/lobby4.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580897/gallery5.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580914/room6.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580920/room7.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580923/room8.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580919/room9.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580901/balcony10.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580911/kitchen11.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580899/diningarea12.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580899/diningarea13.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580908/img14.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580910/img16.jpg",
    ],

    amenities: [
      "17 Keys / Rooms",
      "9 Centrally Heated Rooms",
      "Personal Balcony Rooms",
      "Mountain View Rooms",
      "Luxury Suites",
      "Spa & Wellness",
      "Mountain Restaurant",
      "Bonfire Area",
    ],

    dining: [
      "Mountain View Restaurant",
      "Himalayan Cuisine",
      "Private Dining",
      "Bonfire Dining",
    ],

    experiences: [
      "Panoramic Himalayan views from personal balcony",
      "Centrally heated room comfort",
      "Peaceful mountain setting",
      "Curated local experiences",
    ],

    phone: "+91 93105 40905",
    email: "reservations@vicohhotel.com",
  },


  {
    id: 3,
    slug: "cielorra-villas-goa",
    name: "Cielorra Heritage Villa",
    metaTitle: "Cielorra Villas Goa | Private Villa Stay with Vicoh",
    metaDescription: "Book Cielorra Villas in Goa with Vicoh Hotel & Resorts. Enjoy a private villa holiday with family or friends, check your dates and plan your beach break.",
    location: "Anjuna, North Goa, India",
    destination: "Goa",

    heroImage:
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546574/44.jpg",

    rating: 4.8,
    reviews: 324,
    price: 22000,
    currency: "₹",

    category: "Private Villa",

    shortDescription:
      "A private pool villa for families and groups who want space and privacy, a short drive from the beaches of North Goa.",

    description:
      "Cielorra Villas is a beautifully designed private retreat in Saligao, North Goa, only 10 minutes from Calangute Beach. With four spacious bedrooms, a private swimming pool, aesthetic living areas and a fully equipped kitchen, it is perfect for family vacations, friends' getaways, celebrations and special occasions in Goa.",

    rooms: "4 Bedrooms · Up to 10 Guests",

    checkIn: "2:00 PM",

    checkOut: "12:00 PM",

    gallery: [
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546572/4.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546560/3S7A0862-HDR.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546565/3S7A0934-HDR.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546562/3.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546554/1.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546568/3S7A1030-HDR.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546571/3S7A1042-HDR.jpg.jpg", "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546568/3S7A1026-HDR.jpg.jpg", "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546561/3S7A0894-HDR.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546558/3S7A0838-HDR.jpg.jpg", "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546556/3S7A0834-HDR.jpg.jpg", "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546555/3S7A0728-HDR.jpg.jpg", "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791546556/3S7A0744-HDR.jpg.jpg",
    ],

    amenities: [
      "4 Spacious Bedrooms",
      "Private Swimming Pool",
      "Aesthetic Living Areas",
      "Fully Equipped Kitchen",
      "Dedicated Parking",
      "Private Chef (on request)",
      "Barbecue Setup (on request)",
      "Up to 10 Guests",
    ],

    dining: [
      "Private Chef (on request)",
      "Barbecue Setup (on request)",
      "Fully Equipped Kitchen for Self-Cooking",
    ],

    experiences: [
      "10 minutes from Calangute Beach",
      "Private pool for your group",
      "Family vacations and friends' getaways",
      "Celebrations and special occasions",
    ],

    phone: "+91 93105 40905",

    email: "",
  },


  {
    id: 4,
    slug: "cielorra-villas-assagao",
    name: "Cielorra Villas – Assagao",
    metaTitle: "Cielorra Villas Assagao | 3 BHK Private Pool Villa",
    metaDescription: "Stay at Cielorra Villas, Assagao, a peaceful 3 bedroom pool villa in North Goa near Anjuna and Calangute. Check your dates and book a relaxed Goa holiday.",
    location: "Assagao, North Goa, India",
    destination: "Goa",

    heroImage:
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548787/3S7A0199-HDR_1.jpg.jpg",

    rating: 4.8,
    reviews: 324,
    price: 17000,
    currency: "₹",

    category: "Private Villa",

    shortDescription:
      "A relaxed three-bedroom pool villa in Assagao for families and smaller groups. Sleeps up to 6.",

    description:
      "Cielorra Villas in Assagao is a private luxury retreat in North Goa with three spacious bedrooms, a private swimming pool, an elegant living and dining area and a fully equipped kitchen. Perfect for family holidays, friends' getaways and celebrations, it offers a peaceful stay close to Anjuna Beach, Parra Coconut Tree Road, Calangute and Candolim.",

    rooms: "3 Bedrooms · Up to 6 Guests",

    checkIn: "2:00 PM",

    checkOut: "12:00 PM",

    gallery: [
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548800/3S7A0351-HDR_1.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548793/3S7A0263-HDR_1.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548792/3S7A0259-HDR_1.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548787/3S7A0199-HDR_1.jpg.jpg",

      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548779/3S7A0123-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548780/3S7A0115-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548777/3S7A0059-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548781/3S7A0131-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548789/3S7A0219-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548795/3S7A0291-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548793/3S7A0263-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548783/3S7A0147-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548799/3S7A0343-HDR_1.jpg.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1791548778/3S7A0091-HDR_1.jpg.jpg",
    ],

    amenities: [
      "3 Spacious Bedrooms",
      "Private Swimming Pool",
      "Elegant Living & Dining Area",
      "Fully Equipped Kitchen",
      "Dedicated Parking",
      "Private Chef (on request)",
      "Barbecue Setup (on request)",
      "Up to 6 Guests",
    ],

    dining: [
      "Private Chef (on request)",
      "Barbecue Setup (on request)",
      "Fully Equipped Kitchen for Self-Cooking",
      "Elegant Indoor Dining Area",
    ],

    experiences: [
      "Anjuna Beach nearby",
      "Parra Coconut Tree Road",
      "Calangute and Candolim beaches",
      "Family holidays and friends' getaways",
    ],

    phone: "+91 93105 40905",

    email: "",
  },

  {
    id: 5,
    slug: "onyxx-nature-resort",
    name: "Onyxx Nature Resort",
    metaTitle: "Onyxx Nature Resort Jim Corbett | Resort in Ramnagar",
    metaDescription: "Stay at Onyxx Nature Resort in Ramnagar, Jim Corbett, with rooms, suites, pool villas and a multi-cuisine restaurant. Book your nature holiday with Vicoh.",
    destination: "Corbett",
    location: "Choii, Ramnagar, Nainital, Uttarakhand, India",
    address: "Near Hanuman Dhaam, Choii, Ramnagar, Nainital, Uttarakhand - 244715",

    heroImage: "https://res.cloudinary.com/vax63czu/image/upload/v1795513464/P1099842.jpg",

    price: 7500,
    currency: "₹",

    category: "Nature Resort",
    propertyType: "Hotel / Resort",
    landArea: "6 Acres",
    totalRooms: 54,
    rating: 4.8,


    shortDescription:
      "Swap the noise of the city for six acres of green, close to Jim Corbett. Choose from rooms, suites and pool villas, and enjoy a multi-cuisine restaurant and wedding lawns.",

    description:
      "Onyxx Nature Resort is set across 6 acres in Choii, Ramnagar, Nainital, close to Hanuman Dhaam Temple. With 54 rooms across Superior Rooms, Family Suites, Jacuzzi Suites and Pool Villas, it is designed for family holidays, weddings, events and conferences. Guests can dine at Spice Deck, the multi-cuisine restaurant, and host gatherings at the Regency Hall, Onyxx Lounge or the Royal Lawn.",

    rooms: "54 Rooms & Suites · 6 Acres",
    checkIn: "2:00 PM",
    checkOut: "10:00 AM",

    gallery: [
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513460/P1099835.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513459/P1099828.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513460/P1099832.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513464/P1099842.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513466/P1099854.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513466/P1099856.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513456/P1099823.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513458/P1099824.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513458/P1099826.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513474/P1099926.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513473/P1099934.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513469/P1099865.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513503/P1100093.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513530/P1100236.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513502/P1100087.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513499/P1100048.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513498/P1100077.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513491/P1100038.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513490/P1100027.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513486/P1100015.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513487/P1100013.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513481/P1099944.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513475/P1099937.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513526/P1100223.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513525/P1100230.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513526/P1100234.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513524/P1100189.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513517/P1100173.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513515/P1100168.jpg",
      "https://res.cloudinary.com/vax63czu/image/upload/v1795513510/P1100108.jpg"
    ],

    amenities: [
      "King Bed",
      "Balcony / Pool View",
      "Air Conditioning",
      "TV",
      "Wi-Fi",
      "Bathroom Amenities",
      "Gaming Zone",
      "Conference Halls",
    ],


    dining: [
      {
        title: "Spice Deck",
        description: "Multi-cuisine restaurant for resort guests and events.",
      },
      {
        title: "Seating for 150",
        description: "Indoor seating capacity of 150 guests, which is also the total seating capacity.",
      },
      {
        title: "8:00 AM to 10:30 PM",
        description: "Restaurant timings, open for breakfast, lunch and dinner.",
      },
    ],

    experiences: [
      "Close to Hanuman Dhaam Temple",
      "Safari, Girijamata Temple, waterfalls and museum nearby",
      "Spread across 6 acres",
      "Weddings, events and conferences",
    ],

    phone: "+91 93105 40905", // client ne number nahi diya
    email: "OnyxxResort@gmail.com",
    website: "onyxx-nature-resort.sites.lobaiseo.com", // placeholder lag raha hai, page pe show nahi hota

    // ---------------- Naye optional keys ----------------

    // Section 2: Room category details (sheet ke hisaab se counts)
    roomCategories: [
      { name: "Superior Room", rooms: 29, size: "225 sq ft" },
      { name: "Premier Family Suite", rooms: 9, size: "336 sq ft" },
      { name: "Executive Jacuzzi / Bathtub", rooms: 6, size: "225 sq ft" },
      { name: "Signature Family Suite with Jacuzzi", rooms: 6, size: "450 sq ft" },
      { name: "Pool Villa", rooms: 4, size: "336 sq ft" },
    ],
    roomFacilities: [
      "King Bed",
      "Balcony / Pool View",
      "Air Conditioning",
      "TV",
      "Wi-Fi",
      "Bathroom Amenities",
      "Gaming Zone",
    ],

    // Section 7: Tariff. "rooms" yahan tariff table wali counts hain
    // (Premier 8, Pool Villa 5), jo section 2 se match nahi karti, client se confirm karna hai.
    tariff: [
      { name: "Superior Room", rooms: 29, epCp: 5500, map: 6500, ap: 7500 },
      { name: "Premier Family Suite", rooms: 8, epCp: 6500, map: 7500, ap: 8500 },
      { name: "Executive Jacuzzi / Bathtub", rooms: 6, epCp: 7500, map: 8500, ap: 9500 },
      { name: "Signature Family Suite with Jacuzzi", rooms: 6, epCp: 8500, map: 9500, ap: 10500 },
      { name: "Pool Villa", rooms: 5, epCp: 9500, map: 10500, ap: 11500 },
    ],
    tariffNotes: {
      extraAdult: "35% extra on room tariff",
      extraChild: "25% extra on room tariff",
      gst: "5% below ₹7,500 and 18% at ₹7,500 and above",
      seasonalTariff: "",
      weekendTariff: "",
      specialPackages: "",
    },

    // Section 4: Conference & banquet
    banquet: {
      totalHalls: 2,
      wifi: "",
      halls: [
        {
          name: "Regency Hall",
          area: "6,000 sq ft",
          theatre: "",
          classroom: "",
          uShape: "",
          boardroom: "",
          cluster: "",
        },
        {
          name: "Onyxx Lounge",
          area: "500 sq ft",
          theatre: "",
          classroom: "",
          uShape: "",
          boardroom: "",
          cluster: "",
        },
      ],
    },

    // Section 5: Lawn & outdoor venues
    lawns: {
      list: [
        { name: "Royal Lawn", area: "60,000 sq ft" },
        { name: "Royal Courtyard Lawn", area: "20,000 sq ft" },
      ],
      eventCapacity: "",
      otherOutdoorVenues: "",
    },

    // Section 6: Other property facilities (sheet me sab khaali the)
    facilities: {
      swimmingPool: "",
      spa: "",
      gym: "",
      indoorGames: "",
      outdoorGames: "",
      parking: "",
      travelDesk: "",
      jungleSafariBooking: "",
      bonfire: "",
      conferenceFacilities: "",
      weddingEventFacilities: "",
      other: "",
    },

    // Section 8: Additional information
    nearby: {
      highlights: "Hanuman Dhaam Temple",
      attractions: ["Hanuman Dhaam Temple"],
      majorAttractions: ["Safari", "Girijamata Temple", "Waterfalls", "Museum"],
      distances: {
        airport: "78 km",
        railwayStation: "10 km",
        busStand: "10 km",
      },
    },


    factSheet: { preparedBy: "Arjun Sharma", date: "" },
  },

  {
    ...draft(6, "crestmont-ashapurna-jaipur", "Crestmont Ashapurna", "Jaipur", "Jaipur, Rajasthan"),
    shortDescription: "A comfortable base in the Pink City, close to its forts, palaces and bazaars.",
    metaTitle: "Crestmont Ashapurna Jaipur | VICOH Hotel & Resorts",
    metaDescription: "Discover Crestmont Ashapurna in Jaipur, Rajasthan. Explore this Vicoh destination and plan your stay in Jaipur.",
  },
  
  { ...draft(7, "crestmont-royals-jaipur", "Crestmont Royals", "Jaipur", "Jaipur, Rajasthan"), shortDescription: "Stay in Jaipur and spend your days at its forts and old markets. Come back to a calm room in the evening." },
  { ...draft(8, "crestmont-admire-udaipur", "Crestmont Admire", "Udaipur", "Udaipur, Rajasthan"), shortDescription: "Udaipur is known for its lakes and palaces, and Crestmont Admire makes a good base to explore the City of Lakes at your own pace." },
  { ...draft(9, "crestmont-nirvana-delhi", "Crestmont Nirvana", "Delhi", "Delhi"), shortDescription: "Old monuments, busy markets and modern Delhi, all within reach of one comfortable stay." },
  { ...draft(10, "crestmont-sunshine-dehradun", "Crestmont Sunshine", "Dehradun", "Dehradun, Uttarakhand"), shortDescription: "A stay that mixes city comforts with the green foothills around Dehradun. Good for short breaks and for trips into the hills." },
  { ...draft(11, "crestmont-snowview-ranikhet", "Crestmont Snowview", "Ranikhet", "Ranikhet, Uttarakhand"), shortDescription: "Pine forests, fresh mountain air and a slower pace. Crestmont Snowview is for people who want to unwind in Ranikhet." },
  { ...draft(12, "cielorra-villas-calangute", "Cielorra Villas – Calangute Beach", "Goa", "Calangute Beach, North Goa, India"), shortDescription: "Close to the beach, local cafés and shacks. A good pick for an easy coastal holiday with family or friends." },


];

export const conferenceData = [
  {
    id: 1,
    slug: "grand-conference-hall",
    name: "Grand Conference Hall",
    metaTitle: "Grand Conference Hall in Mumbai | VICOH Hotel & Resorts",
    metaDescription: "Explore the Grand Conference Hall at Vicoh Grand Mumbai for conferences, business summits and corporate events.",
    location: "Vicoh Grand Mumbai",

    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1800&auto=format&fit=crop",

    shortDescription:
      "A sophisticated venue for conferences, corporate gatherings, business summits, and large-scale events.",

    description:
      "The Grand Conference Hall at Vicoh Grand Mumbai is designed for impactful corporate gatherings and sophisticated business events. With flexible seating arrangements, modern presentation facilities, and dedicated event support, the venue provides a seamless environment for conferences and professional occasions.",

    capacity: "Up to 1,200 Guests",

    area: "12,000 sq. ft.",

    seating: [
      "Theatre Style – 1,200 Guests",
      "Classroom Style – 500 Guests",
      "Banquet Style – 650 Guests",
      "U-Shape – 120 Guests",
    ],

    facilities: [
      "Advanced Audio Visual Systems",
      "High-Speed Wi-Fi",
      "LED Presentation Screens",
      "Professional Event Support",
      "Custom Catering",
      "Dedicated Registration Area",
      "Stage & Lighting",
      "Valet Parking",
    ],

    suitableFor: [
      "Corporate Conferences",
      "Business Summits",
      "Annual Meetings",
      "Product Launches",
      "Award Ceremonies",
    ],
  },

  {
    id: 2,
    slug: "executive-boardroom",
    name: "Executive Boardroom",
    metaTitle: "Executive Boardroom in Mumbai | VICOH Hotel & Resorts",
    metaDescription: "Explore the Executive Boardroom at Vicoh Grand Mumbai for leadership meetings, strategy sessions and private business discussions.",
    location: "Vicoh Grand Mumbai",

    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1800&auto=format&fit=crop",

    shortDescription:
      "An intimate executive space created for leadership meetings, strategy sessions, and confidential business discussions.",

    description:
      "The Executive Boardroom offers a private and sophisticated environment for senior leadership meetings, strategy sessions, and executive discussions. Modern technology and personalized service ensure that every meeting runs smoothly.",

    capacity: "Up to 24 Guests",

    area: "650 sq. ft.",

    seating: [
      "Boardroom – 24 Guests",
      "U-Shape – 18 Guests",
      "Classroom – 16 Guests",
    ],

    facilities: [
      "Video Conferencing",
      "Presentation Screen",
      "High-Speed Wi-Fi",
      "Private Dining",
      "Business Support",
      "Premium Refreshments",
    ],

    suitableFor: [
      "Board Meetings",
      "Strategy Sessions",
      "Leadership Meetings",
      "Investor Meetings",
      "Private Discussions",
    ],
  },

  {
    id: 3,
    slug: "vicoh-destination-events-goa",
    name: "Vicoh Destination Events",
    metaTitle: "Vicoh Destination Events Goa | VICOH Hotel & Resorts",
    metaDescription: "Plan a corporate retreat, conference or team event at Vicoh Destination Events in Goa, with indoor and outdoor venue options.",
    location: "Vicoh Palace Goa",

    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1800&auto=format&fit=crop",

    shortDescription:
      "A distinctive destination venue for corporate retreats, conferences, incentive events, and business celebrations.",

    description:
      "Vicoh Destination Events combines business and leisure in a unique coastal setting. From leadership retreats to destination conferences, the venue provides flexible indoor and outdoor spaces supported by professional event planning and luxury hospitality.",

    capacity: "Up to 500 Guests",

    area: "8,000 sq. ft.",

    seating: [
      "Theatre Style – 500 Guests",
      "Classroom Style – 220 Guests",
      "Banquet Style – 300 Guests",
      "Outdoor Setup – 450 Guests",
    ],

    facilities: [
      "Indoor Conference Hall",
      "Outdoor Event Lawn",
      "Beachside Events",
      "Audio Visual Equipment",
      "Custom Catering",
      "Event Planning Team",
      "Guest Accommodation",
      "Private Dining",
    ],

    suitableFor: [
      "Corporate Retreats",
      "Destination Conferences",
      "Team Events",
      "Leadership Programs",
      "Corporate Celebrations",
    ],
  },
];


export const weddingsData = [
  {
    id: "udaipur-destination-wedding",
    slug: "udaipur-destination-wedding",
    title: "Udaipur Destination Wedding",
    metaTitle: "Udaipur Destination Wedding | VICOH Hotel & Resorts",
    metaDescription: "Plan a destination wedding in Udaipur with palace settings, Lake Pichola views and curated celebration experiences.",
    destination: "Udaipur, India",
    heroImage: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
    shortDesc: "A regal fairy-tale celebration amidst royal lake palaces, candlelit ghats, and royal heritage.",
    overview: "Transform your nuptials into a royal legacy. Udaipur offers majestic palace backdrops, floating grand entrances across Lake Pichola, and timeless Rajasthani grandeur.",
    features: ["Palace Hotel Buyouts", "Royal Boat Processions", "Custom Imperial Scenography", "Curated Royal Rajasthani Banquet"],
    details: {
      venue: "Palace Estates & Heritage Lakefront Resorts",
      accommodation: "5-Star Ultra Luxury Suites for Guests",
      decor: "Custom Theme-based Scenography & Floral Architecture",
      catering: "Royal Heritage Recipes & Global Culinary Stations",
      transfers: "Luxury Fleet & Royal Horse / Vintage Car Arrivals",
      hospitality: "Dedicated 24/7 Guest Concierge Team"
    }
  },

  {
    id: "goa-beachfront-wedding",
    slug: "goa-beachfront-wedding",
    title: "Goa Luxury Beachfront Nuptials",
    metaTitle: "Goa Beachfront Destination Wedding | VICOH Hotel & Resorts",
    metaDescription: "Explore a beachfront destination wedding in Goa with sunset ceremonies, coastal venues and celebrations by the sea.",
    destination: "Goa, India",
    heroImage: "",
    shortDesc: "Golden hour sunset vows, bohemian-chic beach galas, and vibrant coastal celebrations.",
    overview: "Combine coastal elegance with high-energy celebrations. Vibe Collective curates private beach resorts, sunset mandaps, and world-class culinary galas in Goa.",
    features: ["Private Beach Access Mandap", "Sunset Champagne Cocktail Soirees", "Beachside Sundowner Parties"],
    details: {
      venue: "Exclusive 5-Star Beachfront Resorts",
      accommodation: "Sea-Facing Luxury Villas & Suites",
      decor: "Organic Modern Bohemian & Tropical Scenography",
      catering: "Coastal Seafood Feasts & International Live Stations",
      transfers: "Private Yacht & Luxury Fleet Transfers",
      hospitality: "Relaxed Beachfront Concierge Desk"
    }
  },

{
  id: "uttarakhand-himalayan-wedding",
  slug: "uttarakhand-himalayan-wedding",
  title: "Uttarakhand Himalayan & Riverside Weddings",
  metaTitle: "Uttarakhand Destination Wedding | VICOH Hotel & Resorts",
  metaDescription: "Plan a Uttarakhand destination wedding among Himalayan hill resorts, riverside venues and forest retreats near Rishikesh and Jim Corbett.",
  destination: "Uttarakhand, India",
  heroImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop",
  shortDesc: "Misty mountain views, forest resorts and peaceful riverside settings for a wedding that feels calm and unforgettable.",
  overview: "Uttarakhand brings together nature, tradition and comfort in one destination. From riverside ceremonies near Rishikesh and forest resorts in Jim Corbett to hill-top lawns in Mussoorie, every setting gives your celebration a peaceful backdrop and beautiful photographs.",
  features: [
    "Himalayan Mountain View Venues",
    "Riverside and Ganga Aarti Style Ceremonies",
    "Private Forest Resort Privatization"
  ],
  details: {
    venue: "Hill Resorts, Riverside Lawns & Forest Retreats",
    accommodation: "Comfortable Resort Rooms, Cottages & Boutique Stays",
    decor: "Floral Mandaps, Fairy Lights & Nature-Inspired Themes",
    catering: "North Indian, Pahadi & Multi-Cuisine Menus",
    transfers: "Guest Pickup from Dehradun and Delhi, Local Vehicles for Families",
    hospitality: "Dedicated Planner for Guests, Rooms & Ceremony Support"
  }
}
];


export const galleryData = [
  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580901/entrance2.jpg",
    title: "Luxury Resort Sanctuary",
  },
  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790580914/room6.jpg",
    title: "5-Star Heritage Suites",
  },
  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/f_auto,q_auto/v1790586451/Gallary.jpg",
    title: "Manali Mountain View",
  },

  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/v1795513524/P1100189.jpg",
    title: "Regal Mandap Celebrations",
  },
  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/v1795513525/P1100230.jpg",
    title: "Beachfront Sunset Vows",
  },
  {
    url: "https://res.cloudinary.com/vax63czu/image/upload/v1795513473/P1099934.jpg",
    title: "Royal Reception Galas",
  },

  {
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop",
    title: "Corporate Summits & Galas",
  },
  {
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
    title: "Imperial Palace Dinners",
  },

  {
    url: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop",
    title: "Alpine Chalet Retreats",
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    title: "Tropical Island Expeditions",
  },
  {
    url: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=800&auto=format&fit=crop",
    title: "Desert Safari Journeys",
  }
];
