
const products = [
    {id:1, name:"Wireless Headphones", category:"Electronics", price:1499},
    {id:2, name:"Smart Watch", category:"Electronics", price:2499},
    {id:3, name:"Bluetooth Speaker", category:"Electronics", price:999},
    {id:4, name:"Gaming Mouse", category:"Electronics", price:799},

    {id:5, name:"Men's T-Shirt", category:"Clothing", price:499},
    {id:6, name:"Women's Kurti", category:"Clothing", price:899},
    {id:7, name:"Denim Jeans", category:"Clothing", price:1199},

    {id:8, name:"Running Shoes", category:"Footwear", price:1799},
    {id:9, name:"Casual Sneakers", category:"Footwear", price:1290},

    {id:10, name:"JavaScript Guide", category:"Books", price:599},
    {id:11, name:"React Handbook", category:"Books", price:699},
    {id:12, name:"Node.js Mastery", category:"Books", price:799}
];

let cart = [];

let selectedCategory = "All";


// HTML elements

const productGrid = document.getElementById("product-grid");

const searchInput = document.getElementById("search");

const cartItems = document.getElementById("cart-items");


// Product Search and Category Filter

function displayProducts() {

    const searchText = searchInput.value.toLowerCase();

    const cards = productGrid.querySelectorAll(".product-card");

    cards.forEach((card, index) => {

        const product = products[index];

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


// Category Filter Buttons

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedCategory = this.dataset.content;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        displayProducts();

    });

});


// Search Products

searchInput.addEventListener("input", function() {

    displayProducts();

});


// Add to Cart

function addToCart(productId) {

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        const product = products.find(
            item => item.id === productId
        );

        cart.push({
            ...product,
            quantity: 1
        });

    }

    displayCart();

}


// Increase or Decrease Quantity

function changeQuantity(productId, amount) {

    const item = cart.find(
        item => item.id === productId
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(
            item => item.id !== productId
        );

    }

    displayCart();

}


// Remove Product from Cart

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    displayCart();

}


// Display Shopping Cart

function displayCart() {

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );


    // Update cart count

    document.getElementById("cart-count").textContent =
        `🛒 Cart: ${totalItems}`;


    // Empty cart message

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty.</p>';

    } else {

        cartItems.innerHTML = "";


        cart.forEach(item => {

            const row = document.createElement("div");

            row.className = "cart-row";

            row.innerHTML = `

                <div>

                    <div class="cart-name">
                        ${item.name}
                    </div>

                    <div class="cart-sub">
                        ₹${item.price} × ${item.quantity}
                    </div>

                </div>


                <div class="quantity">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>


                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">

                    Remove

                </button>

            `;

            cartItems.appendChild(row);

        });

    }


    // Update total price

    document.getElementById("cart-total").textContent =
        `₹${totalPrice}`;

}


// Initial Display

filterButtons[0].classList.add("active");

displayProducts();

displayCart();
