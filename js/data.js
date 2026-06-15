const products = [
  {
    id: 1,
    name: "Royal Blue Zari Silk Saree",
    category: "Sarees",
    price: 15499,
    image: "images/hero_saree.png",
    description: "Experience the sheer luxury of our Royal Blue Zari Silk Saree. Woven with pure gold threads, this masterpiece is a testament to traditional Indian craftsmanship, perfect for weddings and grand occasions."
  },
  {
    id: 2,
    name: "Crimson Red Bridal Lehenga",
    category: "Lehengas",
    price: 34999,
    image: "images/lehenga.png",
    description: "Make your special day unforgettable with this exquisite Crimson Red Bridal Lehenga. Featuring heavy golden embroidery, intricate beadwork, and a matching dupatta."
  },
  {
    id: 3,
    name: "Emerald Green Silk Kurta Set",
    category: "Kurtas",
    price: 6999,
    image: "images/kurta.png",
    description: "A contemporary take on traditional wear. This elegant Emerald Green Silk Kurta straight set comes complete with a beautifully patterned dupatta."
  },
  {
    id: 4,
    name: "Golden Tissue Silk Saree",
    category: "Sarees",
    price: 12999,
    image: "images/hero_saree.png",
    description: "Lightweight and radiant, this Golden Tissue Silk Saree is the epitome of festive grace."
  },
  {
    id: 5,
    name: "Banarasi Heritage Saree",
    category: "Sarees",
    price: 21999,
    image: "images/hero_saree.png",
    description: "An authentic Banarasi handloom saree featuring rich brocade work for timeless elegance."
  },
  {
    id: 6,
    name: "Pastel Pink Designer Lehenga",
    category: "Lehengas",
    price: 26500,
    image: "images/lehenga.png",
    description: "Soft pastel pink net lehenga adorned with sequins and mirror work, ideal for daytime events."
  }
];

function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function getAllProducts() {
  return products;
}

function getFeaturedProducts() {
  return products.slice(0, 3);
}
