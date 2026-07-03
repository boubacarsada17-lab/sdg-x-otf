// =====================================
// SDG X OTF - SCRIPT JS
// =====================================

// Compteur du panier
let cartCount = 0;

// Boutons Ajouter au panier
const addButtons = document.querySelectorAll(".add-cart");

// Compteur du panier
const cartCounter = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cart = [];
const clearCart = document.getElementById("clear-cart");

let total = 0;

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("cartCount", cartCount);
    localStorage.setItem("cartTotal", total);
}

// Initialisation
if (cartCounter) {
    cartCounter.textContent = cartCount;
}

// Ajout au panier
addButtons.forEach(button => {

    button.addEventListener("click", () => {

       
      const name = button.dataset.name;

if (cart.includes(name)) {
    alert("Ce produit est déjà dans le panier.");
    return;
}

cart.push(name);
cartCount++;
cartCounter.textContent = cartCount;


const price = Number(button.dataset.price);

total += price;

cartTotal.textContent = total.toLocaleString();

saveCart();

if (cartItems.innerHTML.includes("Votre panier est vide")) {
    cartItems.innerHTML = "";
}
const item = document.createElement("div");
item.className = "cart-item";

item.innerHTML = `
    <div class="cart-product">
        <span class="product-name">${name}</span>
        <span class="product-price">${price.toLocaleString()} FCFA</span>
    </div>

    <div class="cart-actions">
        <button class="qty-minus">−</button>
        <span class="qty">1</span>
        <button class="qty-plus">+</button>
        <button class="remove-item">🗑️</button>
    </div>
`;

cartItems.appendChild(item);

  let quantity = 1;

const qtyDisplay = item.querySelector(".qty");
const plusBtn = item.querySelector(".qty-plus");
const minusBtn = item.querySelector(".qty-minus");

plusBtn.addEventListener("click", () => {
    quantity++;
    qtyDisplay.textContent = quantity;

    total += price;
    cartTotal.textContent = total.toLocaleString();
   
    saveCart();

});
minusBtn.addEventListener("click", () => {
    if (quantity > 1) {
        quantity--;
        qtyDisplay.textContent = quantity;

      total -= price;
        cartTotal.textContent = total.toLocaleString();
    } else {
        item.remove();
        
        const index = cart.indexOf(name);

if (index > -1) {
    cart.splice(index, 1);
}

        cartCount--;
        cartCounter.textContent = cartCount;

        total -= price;
        cartTotal.textContent = total.toLocaleString();

        if (cartItems.children.length === 0) {
            cartItems.innerHTML = "<p>Votre panier est vide.</p>";
        }
    }
});
item.querySelector(".remove-item").addEventListener("click", () => {

    item.remove();
   
    const index = cart.indexOf(name);

if (index > -1) {
    cart.splice(index, 1);
}

    cartCount--;
total -= price * quantity;

    cartCounter.textContent = cartCount;
    cartTotal.textContent = total.toLocaleString();

    if (cartItems.children.length === 0) {
        total = 0;
        cartCount = 0;

        cartItems.innerHTML = "<p>Votre panier est vide.</p>";
        cartTotal.textContent = "0";
        cartCounter.textContent = "0";
    }
});
        const originalText = button.textContent;

        button.textContent = "Ajouté ✓";
        button.style.background = "#053b12";
        button.style.color = "#fff";

       setTimeout(() => {
            button.textContent = originalText;
            button.style.background = "#FFD700";
            button.style.color = "#111";
        }, 1000);

    });

}); 

// =====================================
// Animation des produits
// =====================================

const products = document.querySelectorAll(".product");

if (products.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: 0.2
    });

    products.forEach(product => {
        observer.observe(product);
    });

}

// =====================================
// Défilement fluide
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

 // ================================
// Ouvrir / Fermer le panier
// ================================
 const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");
const cartPanel = document.getElementById("cart-panel");

if (openCart && cartPanel) {
    openCart.addEventListener("click", function () {
        cartPanel.classList.add("active");
    });
}

if (closeCart && cartPanel) {
    closeCart.addEventListener("click", function () {
        cartPanel.classList.remove("active");
    });
}
if (clearCart) {
    clearCart.addEventListener("click", () => {
        cartItems.innerHTML = "";
        cartTotal.textContent = "0";
        cartCounter.textContent = "0";
        cartCount = 0;
        total = 0;
        cart.length = 0;
    });
}
