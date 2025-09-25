import type { RecipeItem } from "@typeData/types";
import { recipeItemIcons } from "@assets/RecipeItemsIcons";

export const minecraftRecipes: RecipeItem[] = [
  // Resurse primare
  {
    id: 1,
    type: "primary",
    name: "Copac",
    description: "Material de bază din lemn.",
    icon: recipeItemIcons[1],
  },
  {
    id: 2,
    type: "primary",
    name: "Piatra",
    description: "Material din piatră pentru unelte.",
    icon: recipeItemIcons[2],
  },
  {
    id: 3,
    type: "primary",
    name: "Iron Ingot",
    description: "Fier rafinat pentru unelte mai bune.",
    icon: recipeItemIcons[3],
  },
  {
    id: 4,
    type: "primary",
    name: "Diamant",
    description: "Piatră prețioasă pentru cele mai bune unelte.",
    icon: recipeItemIcons[4],
  },
  {
    id: 5,
    type: "primary",
    name: "Cărbune",
    description: "Combustibil și material de crafting.",
    icon: recipeItemIcons[5],
  },
  {
    id: 6,
    type: "primary",
    name: "Ață",
    description: "De la păianjeni, folosită în diverse rețete.",
    icon: recipeItemIcons[6],
  },
  {
    id: 7,
    type: "primary",
    name: "Cremene",
    description: "Material ascuțit pentru săgeți.",
    icon: recipeItemIcons[7],
  },
  {
    id: 8,
    type: "primary",
    name: "Pană",
    description: "De la găini, folosită pentru săgeți.",
    icon: recipeItemIcons[8],
  },

  // Obiecte craftate - Progresie lemn
  {
    id: 9,
    type: "crafted",
    name: "Scânduri de Stejar",
    description: "4 scânduri dintr-un buștean de stejar.",
    ingredients: [1, null, null, null, null, null, null, null, null],
    icon: recipeItemIcons[9],
  },
  {
    id: 10,
    type: "crafted",
    name: "Băț",
    description: "Folosit în aproape toate uneltele.",
    ingredients: [9, null, null, 9, null, null, null, null, null],
    icon: recipeItemIcons[10],
  },

  // Infrastructura de crafting
  {
    id: 11,
    type: "crafted",
    name: "Masă de Lucru",
    description: "Extinde grila la 3x3.",
    ingredients: [9, 9, null, 9, 9, null, null, null, null],
    icon: recipeItemIcons[11],
  },
  {
    id: 12,
    type: "crafted",
    name: "Cuptor",
    description: "Folosit pentru topire.",
    ingredients: [2, 2, 2, 2, null, 2, 2, 2, 2],
    icon: recipeItemIcons[12],
  },
  {
    id: 13,
    type: "crafted",
    name: "Sunduc",
    description: "Depozitare pentru obiecte.",
    ingredients: [9, 9, 9, 9, null, 9, 9, 9, 9],
    icon: recipeItemIcons[13],
  },

  // Unelte din lemn
  {
    id: 14,
    type: "crafted",
    name: "Kirka de lemn",
    description: "Prima da kirka.",
    ingredients: [9, 9, 9, null, 10, null, null, 10, null],
    icon: recipeItemIcons[14],
  },
  {
    id: 15,
    type: "crafted",
    name: "Topor de Lemn",
    description: "Pentru tăierea lemnului.",
    ingredients: [9, 9, null, 9, 10, null, null, 10, null],
    icon: recipeItemIcons[15],
  },
  {
    id: 16,
    type: "crafted",
    name: "Lopata de Lemn",
    description: "Pentru săparea pământului.",
    ingredients: [9, null, null, 10, null, null, 10, null, null],
    icon: recipeItemIcons[16],
  },
  {
    id: 17,
    type: "crafted",
    name: "Sabie de Lemn",
    description: "Armă de bază.",
    ingredients: [9, null, null, 9, null, null, 10, null, null],
    icon: recipeItemIcons[17],
  },

  // Unelte din piatră
  {
    id: 18,
    type: "crafted",
    name: "Kirka din piatra",
    description: "Kirca mai durabila.",
    ingredients: [2, 2, 2, null, 10, null, null, 10, null],
    icon: recipeItemIcons[18],
  },
  {
    id: 19,
    type: "crafted",
    name: "Topor de Piatra",
    description: "Unealtă mai bună pentru tăierea lemnului.",
    ingredients: [2, 2, null, 2, 10, null, null, 10, null],
    icon: recipeItemIcons[19],
  },

  // Unelte din fier
  {
    id: 20,
    type: "crafted",
    name: "Sabie de Fier",
    description: "Armă puternică din fier.",
    ingredients: [3, null, null, 3, null, null, 10, null, null],
    icon: recipeItemIcons[20],
  },
  {
    id: 21,
    type: "crafted",
    name: "Târnăcop de Fier",
    description: "Kirka de minerit din fier.",
    ingredients: [3, 3, 3, null, 10, null, null, 10, null],
    icon: recipeItemIcons[21],
  },

  // Unelte din diamant
  {
    id: 22,
    type: "crafted",
    name: "Sabie de Diamant",
    description: "Arma legendară OP.",
    ingredients: [4, null, null, 4, null, null, 10, null, null],
    icon: recipeItemIcons[22],
  },
  {
    id: 23,
    type: "crafted",
    name: "Târnăcop de Diamant",
    description: "Unealta legendară de minerit.",
    ingredients: [4, 4, 4, null, 10, null, null, 10, null],
    icon: recipeItemIcons[23],
  },

  // Utilitare
  {
    id: 24,
    type: "crafted",
    name: "Torță",
    description: "Lumină în întuneric.",
    ingredients: [5, null, null, 10, null, null, null, null, null],
    icon: recipeItemIcons[24],
  },

  // Arme la distanta
  {
    id: 25,
    type: "crafted",
    name: "Arc",
    description: "Pentru lupta la distanță.",
    ingredients: [10, 6, null, 10, null, 6, 10, 6, null],
    icon: recipeItemIcons[25],
  },
  {
    id: 26,
    type: "crafted",
    name: "Săgeată",
    description: "Muniție pentru arc.",
    ingredients: [7, null, null, 10, null, null, 8, null, null],
    icon: recipeItemIcons[26],
  },

  // Set de armură din fier
  {
    id: 27,
    type: "crafted",
    name: "Cască de Fier",
    description: "Protecție pentru cap.",
    ingredients: [3, 3, 3, 3, null, 3, null, null, null],
    icon: recipeItemIcons[27],
  },
  {
    id: 28,
    type: "crafted",
    name: "Platoșă de Fier",
    description: "Protecție pentru torso.",
    ingredients: [3, null, 3, 3, 3, 3, 3, 3, 3],
    icon: recipeItemIcons[28],
  },
  {
    id: 29,
    type: "crafted",
    name: "Jambiere de Fier",
    description: "Protecție pentru picioare.",
    ingredients: [3, 3, 3, 3, null, 3, 3, null, 3],
    icon: recipeItemIcons[29],
  },
  {
    id: 30,
    type: "crafted",
    name: "Cizme de Fier",
    description: "Protecție pentru picioare.",
    ingredients: [null, null, null, 3, null, 3, 3, null, 3],
    icon: recipeItemIcons[30],
  },

  // OBIECTUL FINAL
  {
    id: 31,
    type: "crafted",
    name: "Coroana Minecraft",
    description:
      "Realizarea supremă - ești maestrul crafting-ului! Această coroană legendară dovedește că ai cucerit toate rețetele.",
    ingredients: [4, 22, 4, 23, 3, 21, 4, 30, 4],
    icon: recipeItemIcons[31],
  },
];
