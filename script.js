// =====================================
// SDG X OTF - SCRIPT
// =====================================

// ---------- VARIABLES ----------

let cart = [];

const cartCounter = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const addButtons = document.querySelectorAll(".add-cart");
const clearCart = document.getElementById("clear-cart");

const openCart = document.getElementById("open-cart");
const closeCart = document.getElementById("close-cart");
const cartPanel = document.getElementById("cart-panel");


// ---------- LOCAL STORAGE ----------

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {

    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

}


// ---------- CALCULS ----------

function updateTotals() {

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

    });

    cartCounter.textContent = count;

    cartTotal.textContent = total.toLocaleString();

}


// ---------- CHOIX DES TAILLES ----------

document.querySelectorAll(".size-selector").forEach(selector => {

    const buttons = selector.querySelectorAll(".size-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

        });

    });

});

// =====================================
// AFFICHAGE DU PANIER
// =====================================

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Votre panier est vide.</p>";

        updateTotals();

        saveCart();

        return;

    }

    cart.forEach((item, index) => {

        const article = document.createElement("div");

        article.className = "cart-item";

        article.innerHTML = `
            <div class="cart-product">

                <img src="${item.image}" class="cart-image" alt="${item.name}">

                <div class="cart-info">

                    <span class="product-name">${item.name}</span>

                    <span class="product-size">Taille : ${item.size}</span>

                    <span class="product-price">${item.price.toLocaleString()} FCFA</span>

                </div>

            </div>

            <div class="cart-actions">

                <button class="qty-minus">−</button>

                <span class="qty">${item.quantity}</span>

                <button class="qty-plus">+</button>

                <button class="remove-item">🗑️</button>

            </div>
        `;

        cartItems.appendChild(article);

        // Augmenter quantité

        article.querySelector(".qty-plus").addEventListener("click", () => {

            cart[index].quantity++;

            renderCart();

        });

        // Diminuer quantité

        article.querySelector(".qty-minus").addEventListener("click", () => {

            if (cart[index].quantity > 1) {

                cart[index].quantity--;

            } else {

                cart.splice(index, 1);

            }

            renderCart();

        });

        // Supprimer

        article.querySelector(".remove-item").addEventListener("click", () => {

            cart.splice(index, 1);

            renderCart();

        });

    });

    updateTotals();

    saveCart();

}



// =====================================
// AJOUT AU PANIER
// =====================================

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product = button.closest(".product");

        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const image = button.dataset.image;

        const size = product.querySelector(".size-btn.active").textContent;

        const existing = cart.find(item =>

            item.name === name &&
            item.size === size

        );

        if (existing) {

            existing.quantity++;

        } else {

            cart.push({

                name,
                price,
                image,
                size,
                quantity: 1

            });

        }

        renderCart();

        const oldText = button.textContent;

        button.textContent = "Ajouté ✓";

        button.style.background = "#053b12";

        button.style.color = "#fff";

        setTimeout(() => {

            button.textContent = oldText;

            button.style.background = "#FFD700";

            button.style.color = "#111";

        },1000);

    });

});

// =====================================
// VIDER LE PANIER
// =====================================

if (clearCart) {

    clearCart.addEventListener("click", () => {

        cart = [];

        renderCart();

    });

}


// =====================================
// OUVRIR / FERMER LE PANIER
// =====================================

if (openCart) {

    openCart.addEventListener("click", () => {

        cartPanel.classList.add("active");

    });

}

if (closeCart) {

    closeCart.addEventListener("click", () => {

        cartPanel.classList.remove("active");

    });

}


// =====================================
// ANIMATION DES PRODUITS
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
// DÉFILEMENT FLUIDE
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// =====================================
// INITIALISATION
// =====================================

loadCart();

if (cartItems) {
    renderCart();
}
// =====================================
// RECHERCHE DE PRODUITS
// =====================================

const searchInput = document.getElementById("search");

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".product").forEach(product => {

            const name = product.querySelector("h3").textContent.toLowerCase();

            if (name.includes(value)) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

}
// ===========================
// FAVORIS
// ===========================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

document.querySelectorAll(".favorite").forEach((heart,index)=>{

    if(favorites.includes(index)){

        heart.classList.add("active");

        heart.querySelector("i").className="fa-solid fa-heart";

    }

    heart.addEventListener("click",()=>{

        heart.classList.toggle("active");

        const icon=heart.querySelector("i");

        if(heart.classList.contains("active")){

            icon.className="fa-solid fa-heart";

            favorites.push(index);

        }else{

            icon.className="fa-regular fa-heart";

            favorites=favorites.filter(id=>id!==index);

        }

        localStorage.setItem("favorites",JSON.stringify(favorites));

    });

});
// ======================
// CHECKOUT
// ======================

const checkoutBtn = document.getElementById("checkout-btn");

if(checkoutBtn){

    checkoutBtn.addEventListener("click",()=>{

        if(cart.length===0){

            alert("Votre panier est vide.");

            return;

        }

        window.location.href="checkout.html";

    });

}
// ======================
// CHECKOUT PAGE
// ======================

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

if (checkoutItems && checkoutTotal) {

    let total = 0;

    checkoutItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.quantity;

        checkoutItems.innerHTML += `
<div class="checkout-item">

    <img src="${item.image}" class="checkout-image" alt="${item.name}">

    <div class="checkout-info">
        <h4>${item.name}</h4>
        <p>Taille : ${item.size}</p>
        <p>Quantité : ${item.quantity}</p>
        <strong>${(item.price * item.quantity).toLocaleString()} FCFA</strong>
    </div>

</div>
`;

    });

    const subtotal = document.getElementById("checkout-subtotal");

const delivery = 1000;

if (subtotal) {
    subtotal.textContent = total.toLocaleString() + " FCFA";
}

checkoutTotal.textContent =
    (total + delivery).toLocaleString() + " FCFA";
}
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(e){

        e.preventDefault();

        const inputs = checkoutForm.querySelectorAll("input");
        const selects = checkoutForm.querySelectorAll("select");

        const nom = inputs[0].value;
        const prenom = inputs[1].value;
        const telephone = inputs[2].value;
        if (!/^[0-9]{8,15}$/.test(telephone)) {
    alert("Veuillez saisir un numéro de téléphone valide.");
    return;
}
        const adresse = inputs[3].value;
        const ville = inputs[4].value;
        const pays = inputs[5].value;

        const livraison = selects[0].value;
        const paiement = selects[1].value;

        const commandeId =
    "SDG-" +
    Date.now().toString().slice(-8);

      let message =
`🛍️ *Nouvelle commande SDG X OTF*%0A
🧾 Commande : ${commandeId}%0A%0A`;

        message += `👤 Nom : ${nom} ${prenom}%0A`;
        message += `📞 Téléphone : ${telephone}%0A`;
        message += `📍 Adresse : ${adresse}, ${ville}, ${pays}%0A`;
        message += `🚚 Livraison : ${livraison}%0A`;
        message += `💳 Paiement : ${paiement}%0A%0A`;

        message += `📦 *Produits :*%0A`;

        let total = 0;

        cart.forEach(item => {

            message += `• ${item.name}%0A`;
            message += `   Taille : ${item.size}%0A`;
            message += `   Quantité : ${item.quantity}%0A`;
            message += `   Prix : ${(item.price * item.quantity).toLocaleString()} FCFA%0A%0A`;

            total += item.price * item.quantity;

        });

        const livraisonPrix = 2500;

        message += `💰 Sous-total : ${total.toLocaleString()} FCFA%0A`;
        message += `🚚 Livraison : ${livraisonPrix.toLocaleString()} FCFA%0A`;
        message += `✅ Total : ${(total + livraisonPrix).toLocaleString()} FCFA`;

        const numero = "22378152164";

       window.open(
    `https://wa.me/${numero}?text=${message}`,
    "_blank"
);

localStorage.removeItem("cart");

setTimeout(() => {
    window.location.href = "confirmation.html";
}, 1000);
    });

}
const orderNumber = document.getElementById("order-number");

if (orderNumber) {

    orderNumber.innerHTML =
        "<strong>Commande :</strong> SDG-" +
        Date.now().toString().slice(-8);

}
// ======================
// FILTRE PAR CATÉGORIE
// ======================

console.log("Script chargé");

const categoryFilter = document.getElementById("category-filter");

if (categoryFilter) {

   categoryFilter.addEventListener("change", () => {

    const category = categoryFilter.value;

    console.log(category);

    document.querySelectorAll(".product").forEach(product => {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});

}
// ======================
// TRI PAR PRIX
// ======================

const priceFilter = document.getElementById("price-filter");

if (priceFilter) {

    priceFilter.addEventListener("change", () => {

        const productsContainer = document.querySelector(".products");

        const products = [...document.querySelectorAll(".product")];

        products.sort((a, b) => {

            const priceA = Number(
                a.querySelector(".add-cart").dataset.price
            );

            const priceB = Number(
                b.querySelector(".add-cart").dataset.price
            );

            if (priceFilter.value === "low") {
                return priceA - priceB;
            }

            if (priceFilter.value === "high") {
                return priceB - priceA;
            }

            return 0;

        });

        products.forEach(product => {
            productsContainer.appendChild(product);
        });

    });

}
const mainImage = document.getElementById("product-image");

document.querySelectorAll(".thumb").forEach(img => {

    img.addEventListener("click", () => {

        mainImage.src = img.src;

        document.querySelectorAll(".thumb").forEach(t =>
            t.classList.remove("active")
        );

        img.classList.add("active");

    });

});
// =======================
// PAGE PRODUIT DYNAMIQUE
// =======================

const productsData = {
    "tshirt-black": {
        name: "T-shirt Signature Black",
        price: "10 000 FCFA",
        image: "images/tshirt-noir.jpg",
        description: "T-shirt premium SDG X OTF de couleur noire."
    },

    "tshirt-white": {
        name: "T-shirt Signature White",
        price: "10 000 FCFA",
        image: "images/tshirt-blanc.jpg",
        description: "T-shirt premium SDG X OTF de couleur blanche."
    },

    "hoodie-black": {
        name: "Hoodie Premium Black",
        price: "15 000 FCFA",
        image: "images/hoodie-noir.jpg",
        description: "Hoodie premium SDG X OTF noir."
    },

    "tshirt-limited-black": {
        name: "T-shirt Limited Edition",
        price: "10 000 FCFA",
        image: "images/tshirt-noir-2.jpg",
        description: "Édition limitée SDG X OTF."
    },

    "hoodie-white": {
        name: "Hoodie White",
        price: "15 000 FCFA",
        image: "images/hoodie-blanc.jpg",
        description: "Hoodie premium SDG X OTF blanc."
    },

"tshirt-limited-white": {
    name: "T-shirt White Limited",
    price: "10 000 FCFA",
    image: "images/tshirt-blanc-2.jpg",
    description: "Édition limitée blanche SDG X OTF."
},

"sdg-x-otf-premium-black": {
    name: "SDG-X-OTF-Premium-Black",
    price: "10 000 FCFA",
    image: "images/SDG-X-OTF-Premium-Black.jpg",
    description: "Collection Premium SDG X OTF."
},

"sdg-x-otf-premium-white": {
    name: "SDG-X-OTF-Premium-White",
    price: "10 000 FCFA",
    image: "images/SDG-X-OTF-Premium-White.jpg",
    description: "Collection Premium SDG X OTF."
}

};

const params = new URLSearchParams(window.location.search);
const productId = params.get("product");

if (
    productId &&
    productsData[productId] &&
    document.getElementById("product-name")
) {

    const product = productsData[productId];

    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = product.price;
    document.getElementById("product-image").src = product.image;

const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(img => {
    img.src = product.image;
});

document.getElementById("product-description").textContent =
    product.description;
    document.getElementById("product-description").textContent = product.description;
}