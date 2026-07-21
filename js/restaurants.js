// Restaurant data for Maple Hollow.
// Positions are percentages within the .map container.
// `style` selects a facade template in facade.js so each building looks distinct.

const RESTAURANTS = [
  {
    id: "rusty-skillet",
    name: "The Rusty Skillet",
    cuisine: "American Diner",
    tagline: "Griddle classics since 1962",
    description: "A chrome-trimmed roadside diner with vinyl booths and a jukebox that only plays oldies. Famous for the bottomless coffee and midnight pancakes.",
    hours: "6:00 AM – 11:00 PM",
    price: "$",
    x: 18, y: 22,
    style: "diner",
    palette: { wall: "#b23a2f", trim: "#f4e6c1", roof: "#3a3a3a", accent: "#f2c94c", door: "#5b3a29" }
  },
  {
    id: "bella-notte",
    name: "Bella Notte",
    cuisine: "Italian Trattoria",
    tagline: "Handmade pasta, slow-cooked sauce",
    description: "Warm stucco walls, string lights, and the smell of garlic and basil drifting onto the sidewalk. Reservations recommended on weekends.",
    hours: "5:00 PM – 10:30 PM",
    price: "$$$",
    x: 62, y: 18,
    style: "stucco",
    palette: { wall: "#e8d9b5", trim: "#8a5a3b", roof: "#a33d2c", accent: "#3f7d3a", door: "#6b3f22" }
  },
  {
    id: "sakura-house",
    name: "Sakura House",
    cuisine: "Japanese",
    tagline: "Sushi, ramen, and quiet ceremony",
    description: "Dark cedar beams, a paper-lit noren curtain, and a koi pond by the entrance. Omakase counter seats only six.",
    hours: "11:30 AM – 2:00 PM, 5:30 PM – 9:30 PM",
    price: "$$$",
    x: 82, y: 45,
    style: "wood",
    palette: { wall: "#3c2a21", trim: "#c9a875", roof: "#1f1a17", accent: "#b23b3b", door: "#1c1310" }
  },
  {
    id: "taco-sol",
    name: "Taco Sol",
    cuisine: "Mexican",
    tagline: "Street tacos & fresh horchata",
    description: "A sun-bright cantina with papel picado fluttering over the patio and a salsa bar that ranges from mild to regretful.",
    hours: "10:00 AM – 9:00 PM",
    price: "$",
    x: 30, y: 62,
    style: "cantina",
    palette: { wall: "#f2b134", trim: "#e8534f", roof: "#2e7d5b", accent: "#2e7d5b", door: "#7a3b2e" }
  },
  {
    id: "green-fork",
    name: "The Green Fork",
    cuisine: "Vegan Cafe",
    tagline: "Plant-based, plate-first",
    description: "Floor-to-ceiling glass, living wall of herbs, and a juice bar that hums all day. Compost bins out front, of course.",
    hours: "7:00 AM – 6:00 PM",
    price: "$$",
    x: 12, y: 80,
    style: "glass",
    palette: { wall: "#dfeee6", trim: "#2f6f5b", roof: "#2f6f5b", accent: "#8bc48a", door: "#22463a" }
  },
  {
    id: "harbor-grill",
    name: "Harbor Grill",
    cuisine: "Seafood",
    tagline: "Fresh off the morning boat",
    description: "Nautical blue clapboard, porthole windows, and a raw bar on the deck. Ask about the day's catch scrawled on the chalkboard.",
    hours: "12:00 PM – 10:00 PM",
    price: "$$$",
    x: 78, y: 78,
    style: "nautical",
    palette: { wall: "#1f5c73", trim: "#f2efe4", roof: "#0d2b36", accent: "#e0742a", door: "#0d2b36" }
  },
  {
    id: "spice-route",
    name: "Spice Route",
    cuisine: "Indian",
    tagline: "Tandoor, curry, and chai",
    description: "Terracotta arches, brass lanterns, and the sound of a tandoor oven crackling in the back. The chai is not optional.",
    hours: "11:00 AM – 3:00 PM, 5:00 PM – 10:00 PM",
    price: "$$",
    x: 50, y: 50,
    style: "terracotta",
    palette: { wall: "#c96a3c", trim: "#f2d9a1", roof: "#7a3420", accent: "#d4a13d", door: "#4a2312" }
  },
  {
    id: "cafe-lumiere",
    name: "Café Lumière",
    cuisine: "French Bakery & Cafe",
    tagline: "Croissants at dawn",
    description: "A pastel pink corner cafe with a striped awning, marble-top tables, and a pastry case that empties out by 9am.",
    hours: "6:30 AM – 4:00 PM",
    price: "$$",
    x: 45, y: 12,
    style: "pastel",
    palette: { wall: "#f3d6de", trim: "#ffffff", roof: "#5b4636", accent: "#c9707e", door: "#5b4636" }
  }
];
