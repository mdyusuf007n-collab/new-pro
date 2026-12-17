
// GOJO INFINITY CART

// PRODUCT DATABASE

const products = [ 
    {
        id: 1,
        name: "Purple Hollow Keychain",
        price: 299,
        emoji: "💜"
    },

    {
        id: 2,
        name: "Gojo Infinity Poster",
        price: 399,
        emoji: "🖼️"
    },

    {
        id: 3,
        name: "Six Eyes Bracelet",
        price: 599,
        emoji: "📿"
    }
];

// SHOPPING CART

let cart = [];

// ADD TO CART

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}

// INCREASE QUANTITY

function increase(id) {

    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    }

    updateCart();

}

// DECREASE QUANTITY

function decrease(id) {

    const item = cart.find(p => p.id === id);

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(p => p.id !== id);

        }

    }

    updateCart();

}

// REMOVE PRODUCT

function removeItem(id) {

    cart = cart.filter(p => p.id !== id);

    updateCart();

}

// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const totalElement = document.getElementById("total");

    const countElement = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <h3>${item.emoji} ${item.name}</h3>

                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity">

                    <button onclick="decrease(${item.id})">
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button onclick="increase(${item.id})">
                        +
                    </button>

                </div>

                <strong>
                    ₹${item.price * item.quantity}
                </strong>

                <button class="remove"
                    onclick="removeItem(${item.id})">

                    Remove

                </button>

            </div>

        `;

    });

    totalElement.textContent =
        total.toLocaleString("en-IN");

    countElement.textContent = count;

}

// CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your Infinity Cart is Empty!");

        return;

    }

    const total = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);

    alert(
        "DOMAIN EXPANSION ACTIVATED!\n\n" +
        "Your Total Amount: ₹" +
        total.toLocaleString("en-IN") +
        "\n\nThank you for shopping!"
    );

    cart = [];

    updateCart();

}

// SCROLL TO PRODUCTS

function scrollToProducts() {

    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

}

// INITIALIZE CART

updateCart();
