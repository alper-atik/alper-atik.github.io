// =====================================================
// products.js – All products of Brew House
// Every product is an object. All products are kept in one array.
// Other pages read this array to build the product cards.
//
// temp: "hot"  -> recommended when the weather is cold
//       "cold" -> recommended when the weather is warm
//       "any"  -> good in every weather (beans, gear)
// featured: true -> shown on the home page
// rating: store rating from 1 to 5 stars (sample data)
// =====================================================

const products = [
  // ---------- Hot coffee ----------
  {
    id: 1,
    name: "Espresso",
    category: "coffee",
    price: 140,
    rating: 4,
    temp: "hot",
    featured: false,
    image: "images/products/espresso.svg",
    description: "A short and strong coffee."
  },
  {
    id: 2,
    name: "Americano",
    category: "coffee",
    price: 170,
    rating: 4,
    temp: "hot",
    featured: false,
    image: "images/products/americano.svg",
    description: "Espresso with hot water."
  },
  {
    id: 3,
    name: "Cappuccino",
    category: "coffee",
    price: 195,
    rating: 5,
    temp: "hot",
    featured: true,
    image: "images/products/cappuccino.svg",
    description: "Espresso with steamed milk and milk foam."
  },
  {
    id: 4,
    name: "Latte",
    category: "coffee",
    price: 200,
    rating: 5,
    temp: "hot",
    featured: false,
    image: "images/products/latte.svg",
    description: "Espresso with a lot of steamed milk."
  },
  {
    id: 5,
    name: "Turkish Coffee",
    category: "coffee",
    price: 150,
    rating: 5,
    temp: "hot",
    featured: true,
    image: "images/products/turkish-coffee.svg",
    description: "Classic Turkish coffee, served with Turkish delight."
  },
  {
    id: 6,
    name: "Mocha",
    category: "coffee",
    price: 220,
    rating: 4,
    temp: "hot",
    featured: false,
    image: "images/products/mocha.svg",
    description: "Espresso with chocolate and steamed milk."
  },

  // ---------- Tea ----------
  {
    id: 7,
    name: "Turkish Tea",
    category: "tea",
    price: 60,
    rating: 5,
    temp: "hot",
    featured: false,
    image: "images/products/turkish-tea.svg",
    description: "Black tea served in a tea glass."
  },
  {
    id: 8,
    name: "Sage Tea",
    category: "tea",
    price: 110,
    rating: 4,
    temp: "hot",
    featured: false,
    image: "images/products/sage-tea.svg",
    description: "Sage tea with a slice of lemon."
  },
  {
    id: 9,
    name: "Earl Grey",
    category: "tea",
    price: 120,
    rating: 4,
    temp: "hot",
    featured: false,
    image: "images/products/earl-grey.svg",
    description: "Black tea with bergamot."
  },
  {
    id: 10,
    name: "Salep",
    category: "tea",
    price: 170,
    rating: 5,
    temp: "hot",
    featured: false,
    image: "images/products/salep.svg",
    description: "Hot milk drink with cinnamon."
  },

  // ---------- Iced drinks ----------
  {
    id: 11,
    name: "Iced Latte",
    category: "iced",
    price: 210,
    rating: 5,
    temp: "cold",
    featured: true,
    image: "images/products/iced-latte.svg",
    description: "Espresso and cold milk with ice."
  },
  {
    id: 12,
    name: "Cold Brew",
    category: "iced",
    price: 200,
    rating: 4,
    temp: "cold",
    featured: false,
    image: "images/products/cold-brew.svg",
    description: "Coffee brewed in cold water for many hours."
  },
  {
    id: 13,
    name: "Iced Lemon Tea",
    category: "iced",
    price: 150,
    rating: 4,
    temp: "cold",
    featured: false,
    image: "images/products/iced-lemon-tea.svg",
    description: "Cold black tea with lemon."
  },
  {
    id: 14,
    name: "Frappé",
    category: "iced",
    price: 260,
    rating: 4,
    temp: "cold",
    featured: false,
    image: "images/products/frappe.svg",
    description: "Coffee blended with ice and milk."
  },

  // ---------- Beans and gear (take home) ----------
  {
    id: 15,
    name: "Ethiopia Coffee Beans 250 g",
    category: "beans",
    price: 650,
    rating: 5,
    temp: "any",
    featured: false,
    image: "images/products/ethiopia-beans.svg",
    description: "Whole coffee beans from Ethiopia."
  },
  {
    id: 16,
    name: "Turkish Coffee 250 g",
    category: "beans",
    price: 300,
    rating: 4,
    temp: "any",
    featured: false,
    image: "images/products/turkish-coffee-pack.svg",
    description: "Ground Turkish coffee for home."
  },
  {
    id: 17,
    name: "Copper Cezve",
    category: "gear",
    price: 750,
    rating: 5,
    temp: "any",
    featured: true,
    image: "images/products/cezve.svg",
    description: "Copper pot for making Turkish coffee."
  },
  {
    id: 18,
    name: "French Press",
    category: "gear",
    price: 650,
    rating: 4,
    temp: "any",
    featured: false,
    image: "images/products/french-press.svg",
    description: "Glass coffee maker for 4 cups."
  }
];
