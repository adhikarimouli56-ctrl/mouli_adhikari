
const products = [
  {
    name: "Beautiful Saree",
    category: "Sarees",
    price: "₹799",
    image: "free-747-pink-ideal-if-you-are-looking-for-sarees-for-women-new-original-imah3kgnwpyrwckf.webp",
    link: "https://fktr.in/nRqrizW"
  },
  {
    name: "Stylish Dress",
    category: "Dresses",
    price: "₹599",
    image: "WhatsApp Image 2026-12-30 at 22.07.54.jpeg",
    link: "https://myntr.it/aEg7wEz"
  },
  {
    name: "Pretty Bracelet",
    category: "Jewellery",
    price: "₹299",
    image: "free-2-4-na-1-metal-dhanyog-bracelet-for-women-attracts-money-original-imahpnfgxv9qxhjk.webp",
    link: "https://myntr.it/IkBejvq"
  },
  {
    name: "Makeup Kit",
    category: "Beauty",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    link: ""
  },
  {
    name: "Winter Sweater",
    category: "Winter Wear",
    price: "₹899",
    image: "Capture.png",
    link: "https://myntr.it/aEg7wEz"
  },
  {
  name: "Beautiful Home Decor",
  category: "Home Decor",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500",
  link: ""
},
{
  name: "Beautiful Necklace",
  category: "Necklace",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
  link: ""
},
{
  name: "Elegant Earrings",
  category: "Earrings",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500",
  link: ""
},
{
  name: "Pretty Finger Ring",
  category: "Finger Rings",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500",
  link: ""
},
{
  name: "Face Wash",
  category: "Skin Care",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500",
  link: ""
},
{
  name: "Moisturizer",
  category: "Skin Care",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
  link: ""
},
{
  name: "Sunscreen SPF 50",
  category: "Skin Care",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
  link: ""
},
{
  name: "Face Serum",
  category: "Skin Care",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
  link: ""
},
{
  name: "Face Toner",
  category: "Skin Care",
  price: "Add price",
  image: "-original-imahq95jyxh7ysaz.webp",
  link: ""
},
{
  name: "Face Cream",
  category: "Skin Care",
  price: "Add price",
  image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500",
  link: ""
}
];

let selectedCategory = "All";

function showProducts() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchSearch =
      product.name.toLowerCase().includes(search);

    return matchCategory && matchSearch;
  });

  const container = document.getElementById("productList");

  container.innerHTML = filtered.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      ${
        product.link
        ? `<a class="buy-btn" href="${product.link}" target="_blank" rel="sponsored nofollow noopener">Buy Now →</a>`
        : `<button class="buy-btn" disabled>Link coming soon</button>`
      }
    </div>
  `).join("");
}

function filterCategory(category) {
  selectedCategory = category;
  showProducts();
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

showProducts();
