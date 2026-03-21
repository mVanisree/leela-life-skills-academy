import bookCover from "@/assets/book-cover.jpeg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface Program {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string;
  duration: string;
  reviews: { name: string; text: string; rating: number }[];
}

export const defaultProducts: Product[] = [
  {
    id: "default-1",
    name: "Amma Chetilo Adbutha Silpam",
    price: 499,
    image: bookCover,
    description:
      "A comprehensive guide for expectant mothers on pregnancy mind programming, emotional connection, and positive development for your child.",
  },
];

export const defaultPrograms: Program[] = [
  {
    id: "default-p1",
    title: "Personal Transformation Coaching",
    description:
      "A comprehensive 1-month program combining psychology-based techniques, affirmations, visualization, and subconscious mind reprogramming to transform your mindset and life.",
    price: 2999,
    duration: "1 Month",
    image: "",
    reviews: [
      { name: "Lakshmi R.", text: "Life-changing experience! I learned to manage my emotions and set clear goals.", rating: 5 },
      { name: "Kavitha P.", text: "Leela mam's techniques are simple yet so effective. Highly recommended!", rating: 5 },
    ],
  },
  {
    id: "default-p2",
    title: "Parenting Excellence (0–8 Years)",
    description:
      "Understand your child's subconscious mind and build their confidence, self-respect, and personality development through scientifically proven parenting techniques.",
    price: 1999,
    duration: "2 Weeks",
    image: "",
    reviews: [
      { name: "Swathi D.", text: "My relationship with my child improved so much after this program.", rating: 5 },
    ],
  },
  {
    id: "default-p3",
    title: "Pregnancy Mind Programming",
    description:
      "Starting from the 4th month of pregnancy — special classes on child mind development, emotional connection, and positive programming for expectant mothers.",
    price: 2499,
    duration: "3 Weeks",
    image: "",
    reviews: [
      { name: "Madhavi N.", text: "Such a beautiful and calming program. I felt deeply connected with my baby.", rating: 5 },
    ],
  },
  {
    id: "default-p4",
    title: "Emotional Healing & Stress Management",
    description:
      "Learn powerful techniques including EFT, Ho'oponopono, and Law of Attraction to release stress, heal emotional wounds, and create a positive mindset.",
    price: 1499,
    duration: "2 Weeks",
    image: "",
    reviews: [
      { name: "Anusha K.", text: "I finally found peace after years of carrying emotional baggage. Thank you Leela mam!", rating: 5 },
    ],
  },
];

const PRODUCTS_KEY = "leela_products";
const PROGRAMS_KEY = "leela_programs";
const SEEDED_KEY = "leela_data_seeded";

export function getProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function getPrograms(): Program[] {
  try {
    const raw = localStorage.getItem(PROGRAMS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function saveProducts(items: Product[]) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(items));
}

export function savePrograms(items: Program[]) {
  localStorage.setItem(PROGRAMS_KEY, JSON.stringify(items));
}

export function seedDefaultData() {
  if (localStorage.getItem(SEEDED_KEY)) return;
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    saveProducts(defaultProducts);
  }
  if (!localStorage.getItem(PROGRAMS_KEY)) {
    savePrograms(defaultPrograms);
  }
  localStorage.setItem(SEEDED_KEY, "true");
}
