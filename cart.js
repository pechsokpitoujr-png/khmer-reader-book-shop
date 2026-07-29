let cart = [];

const cartIcon = document.getElementById("cartIcon");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItem = document.getElementById("cartItem");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

// open and close
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

cartIcon.addEventListener("click", (e) => {
  e.preventDefault();

  renderCart();
  openCart();
});

// return function to close the cart
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// add to cart
document.querySelectorAll(".btn-primary").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const name = card.querySelector(".fw-bold").innerText.trim();
    const priceText = card.querySelector(".price").innerText.trim();
    const price = parseFloat(priceText.replace("$", ""));
    const image = card.querySelector("img").getAttribute("src");

    addToCart({ name, price, image });
    // openCart();
    // alert(`${name} has been added to your cart!`)
  });
});

function addToCart(item) {
  const existing = cart.find((i) => i.name === item.name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

function changeQty(name, delta) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.name !== name);
  }
  renderCart();
}

function removeItem(name) {
  cart = cart.filter((i) => i.name !== name);
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCount.innerText = totalCount;

  if (cart.length === 0) {
    cartItem.innerHTML = `<p class="cart-empty">Your cart is empty</p>`;
  } else {
    cartItem.innerHTML = cart.map(
      (item) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-qty">
                            <button onclick="changeQty('${item.name}', -1)">-</button>
                            <span>${item.qty}</span>
                            <button onclick="changeQty('${item.name}', 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeItem('${item.name}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
                `,
    )
    .join("");
  }

  //update total
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  cartTotal.innerText = `$${total.toFixed(2)}`;
}
