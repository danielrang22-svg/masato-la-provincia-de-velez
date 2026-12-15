export const FLAVORS = ["Arroz Solo", "Arroz con Piña"] as const;
export type Flavor = (typeof FLAVORS)[number];

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  badge: string | null;
  image: ProductImage;
};

export const PRODUCTS: readonly Product[] = [
  {
    id: "garrafa-5l",
    name: "Garrafa 5 Litros",
    subtitle: "Ideal para reuniones y novenas",
    price: 35000,
    badge: "Más rendidor",
    image: {
      src: "/images/productos/garrafa-5l.webp",
      alt: "Garrafa de masato de arroz La Provincia de Vélez de 5 litros",
    },
  },
  {
    id: "garrafa-3l",
    name: "Garrafa 3 Litros",
    subtitle: "Perfecta para compartir en casa",
    price: 20000,
    badge: "Familiar",
    image: {
      src: "/images/productos/garrafa-3l.webp",
      alt: "Garrafa de masato de arroz La Provincia de Vélez de 3 litros",
    },
  },
  {
    id: "botella-2l",
    name: "Botella 2 Litros",
    subtitle: "Para la mesa del fin de semana",
    price: 12000,
    badge: null,
    image: {
      src: "/images/productos/botella-2l.webp",
      alt: "Botella de masato de arroz La Provincia de Vélez de 2 litros",
    },
  },
  {
    id: "botella-1l",
    name: "Botella 1 Litro",
    subtitle: "Práctica y refrescante",
    price: 8000,
    badge: null,
    image: {
      src: "/images/productos/botella-1l.webp",
      alt: "Botella de masato de arroz La Provincia de Vélez de 1 litro",
    },
  },
  {
    id: "personal-250ml",
    name: "Personal 250 ml",
    subtitle: "Porción individual lista para llevar",
    price: 4000,
    badge: "Para probar",
    image: {
      src: "/images/productos/personal-250ml.webp",
      alt: "Botella personal de masato de arroz La Provincia de Vélez de 250 ml",
    },
  },
];

export const MANTECADA_ORDER = {
  id: "mantecada-encargo",
  name: "Mantecada Completa",
  flavor: "Por encargo",
  price: 22000,
} as const;

export const MANTECADA_NOTE = "Rinde aproximadamente 8 porciones";

export const HERO_IMAGE = {
  src: "/images/hero-plaza.webp",
  alt: "Garrafas, botellas y mantecadas de masato de arroz La Provincia de Vélez frente a la iglesia de Vélez, Santander",
} as const;

export const FLAVOR_CARDS = [
  {
    id: "arroz-solo",
    title: "De Arroz Solo",
    text: "La receta clásica de siempre: masato de arroz cremoso, suave, aromático y con el punto exacto de dulzor tradicional.",
    image: {
      src: "/images/sabor-arroz-solo.webp",
      alt: "Vaso de masato de arroz solo con canela, arroz y botella personal La Provincia de Vélez",
    },
  },
  {
    id: "arroz-con-pina",
    title: "De Arroz con Piña",
    text: "El toque frutal favorito: masato de arroz artesanal infusionado con piña natural para un sabor vibrante y refrescante.",
    image: {
      src: "/images/sabor-arroz-pina.webp",
      alt: "Vaso de masato de arroz con piña natural y trozos de piña La Provincia de Vélez",
    },
  },
] as const;

export const BANNER = {
  title: "Tradición que nos une, sabor que nos representa.",
  text: "Masato de arroz artesanal en 5 presentaciones desde $4.000 y mantecadas por encargo. Arma tu pedido aquí y envíalo por WhatsApp.",
  images: [
    {
      src: "/images/banner-arroz-solo.webp",
      alt: "Garrafas y botellas de masato de arroz artesanal La Provincia de Vélez",
    },
    {
      src: "/images/banner-arroz-pina.webp",
      alt: "Masato de arroz con piña La Provincia de Vélez con piña natural",
    },
  ],
} as const;

export const MANTECADA_IMAGE = {
  src: "/images/mantecadas.webp",
  alt: "Mantecadas artesanales por encargo de La Provincia de Vélez recién horneadas y rebanadas",
} as const;

export type NutritionFact = {
  label: string;
  value: string;
  highlight?: boolean;
};

export const NUTRITION_FACTS: readonly NutritionFact[] = [
  { label: "Tamaño de porción", value: "1 unidad (250 ml)" },
  { label: "Número de porciones", value: "1" },
  { label: "Calorías por porción", value: "217 Kcal", highlight: true },
];

export type NutritionRow = {
  nutrient: string;
  per100: string;
  perServing: string;
  emphasis?: boolean;
  indent?: boolean;
  shaded?: boolean;
};

export const NUTRIENTS: readonly NutritionRow[] = [
  {
    nutrient: "Calorías (Kcal)",
    per100: "58",
    perServing: "217",
    emphasis: true,
  },
  { nutrient: "Grasa total", per100: "0 g", perServing: "0 g" },
  {
    nutrient: "Grasa saturada",
    per100: "0 g",
    perServing: "9 g",
    indent: true,
    shaded: true,
  },
  {
    nutrient: "Grasa trans",
    per100: "0 mg",
    perServing: "0 mg",
    indent: true,
    shaded: true,
  },
  {
    nutrient: "Carbohidratos totales",
    per100: "21 g",
    perServing: "55 g",
    emphasis: true,
  },
  {
    nutrient: "Fibra dietaria",
    per100: "0 g",
    perServing: "13 g",
    indent: true,
    shaded: true,
  },
  {
    nutrient: "Azúcares añadidos",
    per100: "16 g",
    perServing: "25 g",
    indent: true,
    shaded: true,
  },
  {
    nutrient: "Proteína",
    per100: "0.0 g",
    perServing: "2.2 g",
    emphasis: true,
  },
  { nutrient: "Sodio", per100: "0 mg", perServing: "950 mg" },
  {
    nutrient: "Hierro / Calcio / Zinc",
    per100: "0 mg",
    perServing: "0.46 / 0.74 / 0.46 mg",
  },
];
