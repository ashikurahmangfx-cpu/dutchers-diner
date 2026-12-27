export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  if (!path.startsWith("/") || (BASE_PATH && path.startsWith(BASE_PATH))) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

export type Dish = {
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
};

export type MenuExtraCategory = {
  title: string;
  subtitle: string;
  items: { name: string; description: string; price: string }[];
};

export const fallbackDishes: Dish[] = [
  {
    name: "The Road King",
    description:
      "Double smash patty, aged cheddar, caramelized onions, house sauce, toasted brioche.",
    price: "$ 14",
    image: asset("/images/hero.jpg"),
    category: "Burgers",
  },
  {
    name: "Classic Smash",
    description:
      "Crispy lacy edges, melted American cheese, dill pickles, griddled potato bun.",
    price: "$ 11",
    image: asset("/images/burger.jpg"),
    category: "Burgers",
  },
  {
    name: "Full Throttle Breakfast",
    description:
      "Two farm eggs any style, thick-cut bacon, crisp hash browns, buttermilk stack.",
    price: "$ 13",
    image: asset("/images/breakfast.jpg"),
    category: "Breakfast",
  },
  {
    name: "Smokehouse Wings",
    description:
      "Slow-smoked bone-in wings glazed in smoky house BBQ with cool herb ranch.",
    price: "$ 12",
    image: asset("/images/wings.jpg"),
    category: "Plates",
  },
  {
    name: "Cherry Bomb Shake",
    description:
      "Hand-spun vanilla custard, tart dark cherries, whipped cream, fountain cherry.",
    price: "$ 7",
    image: asset("/images/shake.jpg"),
    category: "Shakes",
  },
];

export const fullMenuExtras: MenuExtraCategory[] = [
  {
    title: "Flat-Top Burgers",
    subtitle: "Hand-pressed fresh beef, seared at 425° and served with golden fries",
    items: [
      {
        name: "The Road King",
        description: "Double smash patty, aged cheddar, caramelized onions, house sauce, brioche.",
        price: "$ 14",
      },
      {
        name: "Classic Smash",
        description: "Crispy-edged double patty, American cheese, pickles, mustard, griddled bun.",
        price: "$ 11",
      },
      {
        name: "Blacktop Mushroom Swiss",
        description: "Cast-iron roasted cremini mushrooms, melted Swiss, black pepper mayo.",
        price: "$ 13",
      },
      {
        name: "Route 66 Melt",
        description: "Thick patty on butter-toasted rye with grilled onions and cheddar-jack.",
        price: "$ 13",
      },
    ],
  },
  {
    title: "All-Day Breakfast",
    subtitle: "Griddled to order from sunrise until the doors close",
    items: [
      {
        name: "Full Throttle Breakfast",
        description: "Two eggs any style, thick bacon, crisp hash browns, two buttermilk cakes.",
        price: "$ 13",
      },
      {
        name: "Chrome Bumper Omelet",
        description: "Three eggs folded with smoked ham, sharp cheddar, peppers, and toast.",
        price: "$ 12",
      },
      {
        name: "Buttermilk Griddle Stack",
        description: "Three tall golden pancakes, whipped salted butter, warm maple syrup.",
        price: "$ 10",
      },
      {
        name: "Biscuits & Country Gravy",
        description: "Split flaky biscuits drowned in slow-simmered cracked pepper sausage gravy.",
        price: "$ 11",
      },
    ],
  },
  {
    title: "Hot Plates & Sides",
    subtitle: "Comfort staples built for long rides and hungry tables",
    items: [
      {
        name: "Smokehouse Wings",
        description: "Slow-smoked and tossed in sticky house BBQ, served with herb ranch.",
        price: "$ 12",
      },
      {
        name: "Beer-Battered Onion Rings",
        description: "Thick-cut sweet onions fried golden with smoky comeback dip.",
        price: "$ 8",
      },
      {
        name: "Country Fried Steak",
        description: "Hand-breaded ribeye steak, white pepper gravy, garlic mashed potatoes.",
        price: "$ 16",
      },
    ],
  },
  {
    title: "Shakes & Homemade Pie",
    subtitle: "Vintage fountain classics & fresh-baked counter slices",
    items: [
      {
        name: "Cherry Bomb Shake",
        description: "Hand-spun vanilla bean, dark cherries, whipped cream, striped straw.",
        price: "$ 7",
      },
      {
        name: "Toasted Malt Shake",
        description: "Old-school chocolate or vanilla malt spun thick in a chilled glass.",
        price: "$ 7",
      },
      {
        name: "Warm Apple Lattice Pie",
        description: "Cinnamon-spiced orchard apples under flaky crust, optional vanilla scoop.",
        price: "$ 6",
      },
      {
        name: "Bottomless House Coffee",
        description: "Dark diner roast poured hot in heavy ceramic mugs all day.",
        price: "$ 3",
      },
    ],
  },
];

export const journalStories = [
  {
    date: "AUTUMN · COMMUNITY",
    title: "Friday night bike meet under the neon glow",
    image: asset("/images/interior.jpg"),
    href: "https://www.facebook.com/DutchersDiner",
  },
  {
    date: "KITCHEN · CRAFT",
    title: "How we sear a lace-edged smash patty at 425°",
    image: asset("/images/burger.jpg"),
    href: "https://www.facebook.com/DutchersDiner",
  },
  {
    date: "SPECIALS · COUNTER",
    title: "Warm lattice apple pie & weekend counter slices",
    image: asset("/images/pie.jpg"),
    href: "https://www.facebook.com/DutchersDiner",
  },
];
