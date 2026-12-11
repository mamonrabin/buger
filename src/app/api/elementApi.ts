import buntop from "@/asserts/images/bun-top.webp";
import bunbottom from "@/asserts/images/bun-bottom.webp";
import bacon from "@/asserts/images/bacon.webp";
import beef from "@/asserts/images/beef.webp";
import cheese from "@/asserts/images/cheese.webp";
import chicken from "@/asserts/images/chicken.webp";
import egg from "@/asserts/images/egg.webp";
import fries from "@/asserts/images/fries.webp";
import lettuce from "@/asserts/images/lettuce.webp";
import onion from "@/asserts/images/onion.webp";
import pickles from "@/asserts/images/pickles.webp";
import sauce from "@/asserts/images/sauce.webp";
import shake from "@/asserts/images/shake.webp";
import tomato from "@/asserts/images/tomato.webp";

export const BRAND = {
  name: "Tall Order",
  tagline: "Burgers built by you",
  ready: "about 12 minutes",
  currency: "$",
};
export const NAV = ["Menu", "Our grill", "Visit", "Order"];
/* The bun comes with every burger: one price for both halves. */
export const BUN = {
  name: "Brioche bun",
  price: 3,
  /* ratio = image height ÷ width. rise = how much of the image's height
     the stack grows by once this piece is on. sink = how far the piece
     settles into whatever is under it (as a share of its own height). */
  bottom: { img: bunbottom, w: 1, ratio: 0.272, rise: 0.74 },
  top: { img: buntop, w: 0.99, ratio: 0.399, sink: 0.07 },
};
export type Layer = {
  id: string;
  name: string;
  note: string;
  price: number;
  img: string;
  /** width, where 1 is the width of the bun */
  w: number;
  ratio: number;
  rise: number;
  sink: number;
};
export const LAYERS: Layer[] = [
  {
    id: "beef",
    name: "Beef patty",
    note: "Chuck and short rib, smashed on a hot plate.",
    price: 4.5,
    img: beef.src,
    w: 0.98,
    ratio: 0.353,
    rise: 0.6,
    sink: 0.14,
  },
  {
    id: "chicken",
    name: "Crispy chicken",
    note: "Buttermilk thigh, fried until it shatters.",
    price: 4.5,
    img: chicken.src,
    w: 1.08,
    ratio: 0.306,
    rise: 0.56,
    sink: 0.2,
  },
  {
    id: "cheese",
    name: "Cheddar",
    note: "Aged twelve months, melted over the edge.",
    price: 1,
    img: cheese.src,
    w: 1,
    ratio: 0.378,
    rise: 0.2,
    sink: 0.6,
  },
  {
    id: "bacon",
    name: "Bacon",
    note: "Streaky, smoked over applewood, extra crisp.",
    price: 2,
    img: bacon.src,
    w: 1.02,
    ratio: 0.204,
    rise: 0.42,
    sink: 0.36,
  },
  {
    id: "lettuce",
    name: "Lettuce",
    note: "Frilly green leaf, cold from the crate.",
    price: 0.5,
    img: lettuce.src,
    w: 1.08,
    ratio: 0.241,
    rise: 0.32,
    sink: 0.45,
  },
  {
    id: "tomato",
    name: "Tomato",
    note: "Thick slices, salted just before they go on.",
    price: 0.5,
    img: tomato.src,
    w: 0.92,
    ratio: 0.267,
    rise: 0.34,
    sink: 0.36,
  },
  {
    id: "onion",
    name: "Red onion",
    note: "Raw rings for bite. Ask and we will grill them.",
    price: 0.5,
    img: onion.src,
    w: 0.88,
    ratio: 0.194,
    rise: 0.36,
    sink: 0.4,
  },
  {
    id: "pickles",
    name: "Pickles",
    note: "Crinkle-cut, brined in the back room.",
    price: 0.5,
    img: pickles.src,
    w: 0.86,
    ratio: 0.168,
    rise: 0.36,
    sink: 0.42,
  },
  {
    id: "egg",
    name: "Fried egg",
    note: "Sunny side up, lacy at the edge.",
    price: 1.5,
    img: egg.src,
    w: 0.98,
    ratio: 0.221,
    rise: 0.3,
    sink: 0.42,
  },
  {
    id: "sauce",
    name: "House sauce",
    note: "Mayo, mustard, pickle and a little smoke.",
    price: 0.5,
    img: sauce.src,
    w: 0.94,
    ratio: 0.27,
    rise: 0.16,
    sink: 0.62,
  },
];
export const SIDES = [
  { id: "fries", name: "Fries", price: 3.5, img: fries.src },
  { id: "shake", name: "Vanilla shake", price: 5, img: shake.src },
];
/* The burger the page opens with, bottom to top. */
export const START = ["beef", "cheese"];
/* The most layers one burger can hold before the tray stops adding. */
export const MAX_LAYERS = 12;
/* How wide the bun is in real life, for the ruler beside the stack. */
export const BUN_CM = 11;

export const LID_GAP = 0.2;
