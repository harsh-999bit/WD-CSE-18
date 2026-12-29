const CART_KEY = "wd_cse18_cart";
const PRODUCTS = [
  { id: 1, name: "Mechanical Keyboard", category: "electronics", price: 79.99 },
  { id: 2, name: "Wireless Mouse", category: "electronics", price: 29.5 },
  { id: 3, name: "LED Desk Lamp", category: "office", price: 42.0 },
  { id: 4, name: "Wool Desk Mat", category: "office", price: 24.0 },
];

let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
const catalogEl = document.getElementById("catalog");
const searchEl = document.getElementById("searchInput");
const categoryEl = document.getElementById("categorySelect");

function renderCatalog() {
  const q = searchEl.value.trim().toLowerCase();
  const cat = categoryEl.value;
  const visible = PRODUCTS.filter((p) => {
    const matchCat = cat === "all" || p.category === cat;
    const matchQ = p.name.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  catalogEl.innerHTML = "";
  visible.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product";
    card.innerHTML = `<div><h3>${p.name}</h3><p>${p.category}</p><strong>$${p.price.toFixed(2)}</strong></div>`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p));
    card.appendChild(btn);
    catalogEl.appendChild(card);
  });
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  renderCart();
}

function renderCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  const listEl = document.getElementById("cartItems");
  listEl.innerHTML = "";
  let total = 0;
  let count = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    count += item.qty;
    const li = document.createElement("li");
    li.textContent = `${item.name} × ${item.qty}`;
    const price = document.createElement("span");
    price.textContent = `$${(item.price * item.qty).toFixed(2)}`;
    li.appendChild(price);
    listEl.appendChild(li);
  });
  document.getElementById("cartCount").textContent = String(count);
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;
}

searchEl.addEventListener("input", renderCatalog);
categoryEl.addEventListener("change", renderCatalog);
document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

renderCatalog();
renderCart();
