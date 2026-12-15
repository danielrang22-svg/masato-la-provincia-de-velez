export const FLAVORS = ["Arroz Solo", "Arroz con Piña"] as const;
export type Flavor = (typeof FLAVORS)[number];

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  badge: string | null;
};

export const PRODUCTS: readonly Product[] = [
  {
    id: "garrafa-5l",
    name: "Garrafa 5 Litros",
    subtitle: "Ideal para reuniones y novenas",
    price: 35000,
    badge: "Más rendidor",
  },
  {
    id: "garrafa-3l",
    name: "Garrafa 3 Litros",
    subtitle: "Perfecta para compartir en casa",
    price: 20000,
    badge: "Familiar",
  },
  {
    id: "botella-2l",
    name: "Botella 2 Litros",
    subtitle: "Para la mesa del fin de semana",
    price: 12000,
    badge: null,
  },
  {
    id: "botella-1l",
    name: "Botella 1 Litro",
    subtitle: "Práctica y refrescante",
    price: 8000,
    badge: null,
  },
  {
    id: "personal-250ml",
    name: "Personal 250 ml",
    subtitle: "Porción individual lista para llevar",
    price: 4000,
    badge: "Para probar",
  },
];

export const MANTECADA_ORDER = {
  id: "mantecada-encargo",
  name: "Mantecada Artesanal",
  flavor: "Por encargo",
  price: 0,
} as const;

export const HERO_IMAGE = {
  src: "/images/hero-masato.jpg",
  alt: "Masato de arroz casero La Provincia de Vélez servido en jarra y vasos artesanales",
} as const;

export const FLAVOR_CARDS = [
  {
    id: "arroz-solo",
    title: "De Arroz Solo",
    text: "La receta clásica de siempre: cremoso, suave, aromático y con el punto exacto de dulzor tradicional.",
    image: {
      src: "/images/sabor-arroz-solo.jpg",
      alt: "Masato de Arroz Solo La Provincia de Vélez",
    },
  },
  {
    id: "arroz-con-pina",
    title: "De Arroz con Piña",
    text: "El toque frutal favorito: arroz artesanal infusionado con piña natural para un sabor vibrante y refrescante.",
    image: {
      src: "/images/sabor-arroz-pina.jpg",
      alt: "Masato de Arroz con Piña La Provincia de Vélez",
    },
  },
] as const;

export const MANTECADA_IMAGE = {
  src: "/images/mantecadas.jpg",
  alt: "Mantecadas artesanales por encargo La Provincia de Vélez",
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
