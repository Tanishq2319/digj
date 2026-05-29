export type PropertyType = "Apartment" | "Villa" | "Plot";

export interface Property {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  type: PropertyType;
  bhk: string[];
  priceRange: string;
  area: string;
  image: string;
  badge?: string;
  amenities: string[];
  lat: number;
  lng: number;
}

export const properties: Property[] = [
  {
    id: "myhna-vistara",
    name: "Myhna Vistara",
    location: "Sarjapur Road, Bangalore",
    neighborhood: "Sarjapur",
    type: "Apartment",
    bhk: ["2 BHK", "3 BHK"],
    priceRange: "₹85L – ₹1.4Cr",
    area: "1250 – 1850 sq.ft",
    image: "/images/myhna_vistara.png",
    badge: "New Launch",
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "24/7 Security"],
    lat: 12.9082,
    lng: 77.6884,
  },
  {
    id: "dsr-evoq",
    name: "DSR Evoq",
    location: "Whitefield, Bangalore",
    neighborhood: "Whitefield",
    type: "Apartment",
    bhk: ["2 BHK", "3 BHK", "4 BHK"],
    priceRange: "₹1.1Cr – ₹2.2Cr",
    area: "1450 – 2600 sq.ft",
    image: "/images/dsr_evoq.png",
    badge: "Premium",
    amenities: ["Rooftop Pool", "Sky Lounge", "Gym", "EV Charging"],
    lat: 12.9698,
    lng: 77.7499,
  },
  {
    id: "dsr-the-address",
    name: "DSR The Address",
    location: "Sarjapur Road, Bangalore",
    neighborhood: "Sarjapur",
    type: "Apartment",
    bhk: ["3 BHK", "4 BHK"],
    priceRange: "₹1.5Cr – ₹2.8Cr",
    area: "1800 – 3200 sq.ft",
    image: "/images/dsr_the_address.png",
    badge: "Luxury",
    amenities: ["Infinity Pool", "Business Centre", "Spa", "Concierge"],
    lat: 12.9116,
    lng: 77.6910,
  },
  {
    id: "nvt-wonderful-world",
    name: "NVT Wonderful World",
    location: "Anekal, South Bangalore",
    neighborhood: "South Bangalore",
    type: "Villa",
    bhk: ["3 BHK", "4 BHK"],
    priceRange: "₹1.8Cr – ₹3.5Cr",
    area: "2200 – 3800 sq.ft",
    image: "/images/nvt_wonderful_world.png",
    badge: "Villa",
    amenities: ["Private Garden", "Community Club", "Jogging Track", "Kids Zone"],
    lat: 12.7764,
    lng: 77.6967,
  },
  {
    id: "nikoo-homes",
    name: "Nikoo Homes",
    location: "Thanisandra, North Bangalore",
    neighborhood: "North Bangalore",
    type: "Apartment",
    bhk: ["1 BHK", "2 BHK", "3 BHK"],
    priceRange: "₹45L – ₹95L",
    area: "620 – 1300 sq.ft",
    image: "/images/nikoo_homes.png",
    badge: "Affordable",
    amenities: ["Swimming Pool", "Gym", "Park", "24/7 Security"],
    lat: 13.0694,
    lng: 77.6264,
  },
  {
    id: "abhee-new-dimension",
    name: "Abhee New Dimension",
    location: "HSR Layout, Bangalore",
    neighborhood: "HSR Layout",
    type: "Apartment",
    bhk: ["2 BHK", "3 BHK"],
    priceRange: "₹1.2Cr – ₹1.9Cr",
    area: "1380 – 2050 sq.ft",
    image: "/images/abhee_new_dimension.png",
    badge: "Ready to Move",
    amenities: ["Podium Pool", "Gymnasium", "Clubhouse", "Amphitheatre"],
    lat: 12.9116,
    lng: 77.6389,
  },
  {
    id: "sobha-town-park",
    name: "Sobha Town Park",
    location: "Kannur, North Bangalore",
    neighborhood: "North Bangalore",
    type: "Apartment",
    bhk: ["1 BHK", "2 BHK", "3 BHK"],
    priceRange: "₹55L – ₹1.1Cr",
    area: "675 – 1450 sq.ft",
    image: "/images/sobha_town_park.png",
    badge: "RERA Approved",
    amenities: ["Central Park", "Jogging Track", "Pool", "Kids Play Area"],
    lat: 13.0784,
    lng: 77.6408,
  },
];

export const neighborhoods = [
  {
    name: "Whitefield",
    tagline: "Tech Hub & Premium Living",
    description: "Home to major IT parks, seamless metro connectivity, and a thriving social scene with premium restaurants and malls.",
    highlight: "₹8,000 – ₹12,000/sq.ft",
    lat: 12.9698,
    lng: 77.7499,
  },
  {
    name: "Sarjapur Road",
    tagline: "The Rising Corridor",
    description: "South Bangalore's fastest-growing corridor with top schools, hospitals, and massive infrastructure investments.",
    highlight: "₹7,500 – ₹11,000/sq.ft",
    lat: 12.9082,
    lng: 77.6884,
  },
  {
    name: "HSR Layout",
    tagline: "Startup Capital of India",
    description: "Bangalore's startup hub — planned sectors, wide roads, excellent social infrastructure, and unmatched connectivity.",
    highlight: "₹9,000 – ₹14,000/sq.ft",
    lat: 12.9116,
    lng: 77.6389,
  },
];
