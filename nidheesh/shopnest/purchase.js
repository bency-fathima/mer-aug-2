// Product Data

const products = [

    // Electronics
    {
        id: 1,
        name: "Wireless Headphones",
        image: "Headphones",
        category: "Electronics",
        rating: 4.5,
        price: 1499,
        oldPrice: 1999
    },
    {
        id: 2,
        name: "Smart Watch",
        image: "Smart Watch",
        category: "Electronics",
        rating: 4.3,
        price: 2499,
        oldPrice: 2999
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        image: "Speaker",
        category: "Electronics",
        rating: 4.2,
        price: 999,
        oldPrice: 1499
    },
    {
        id: 4,
        name: "Gaming Mouse",
        image: "Mouse",
        category: "Electronics",
        rating: 4.4,
        price: 799,
        oldPrice: 1199
    },

    // Clothing
    {
        id: 5,
        name: "Men's T-Shirt",
        image: "T-Shirt",
        category: "Clothing",
        rating: 4.1,
        price: 499,
        oldPrice: 799
    },
    {
        id: 6,
        name: "Women's Kurti",
        image: "Kurti",
        category: "Clothing",
        rating: 4.6,
        price: 899,
        oldPrice: 1299
    },
    {
        id: 7,
        name: "Denim Jeans",
        image: "Jeans",
        category: "Clothing",
        rating: 4.3,
        price: 1199,
        oldPrice: 1509
    },

    // Footwear
    {
        id: 8,
        name: "Running Shoes",
        image: "Shoes",
        category: "Footwear",
        rating: 4.5,
        price: 1799,
        oldPrice: 2299
    },
    {
        id: 9,
        name: "Casual Sneakers",
        image: "Sneakers",
        category: "Footwear",
        rating: 4.2,
        price: 1209,
        oldPrice: 1799
    },

    // Books
    {
        id: 10,
        name: "JavaScript Guide",
        image: "JavaScript Book",
        category: "Books",
        rating: 4.8,
        price: 599,
        oldPrice: 799
    },
    {
        id: 11,
        name: "React Handbook",
        image: "React Book",
        category: "Books",
        rating: 4.7,
        price: 699,
        oldPrice: 899
    },
    {
        id: 12,
        name: "Node.js Mastery",
        image: "Node Book",
        category: "Books",
        rating: 4.6,
        price: 799,
        oldPrice: 999
    }

];


// DOM Elements

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalPrice =
    document.getElementById("totalPrice");


// Variables

let selectedCategory = "All";

let cart = [];


// Display Products

function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {

        productContainer.innerHTML =
            "<p>No products found!</p>";

        return;
    }

    productList.forEach(function(product) {

        productContainer.innerHTML += `

            <div class="product-card">

                <div class="product-image">
                    ${product.image}
                </div>

                <h4>${product.name}</h4>

                <p>Category: ${product.category}</p>

                <p class="rating">
                    ⭐ ${product.rating}
                </p>

                <div class="price">

                    <span class="current-price">
                        ₹${product.price}
                    </span>

                    <span class="old-price">
                        ₹${product.oldPrice}
                    </span>

                </div>

                <button
                    class="add-btn"
                    onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>

        `;

    });

}


// Category Filter

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        // Active Button

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        filterProducts();

    });

});


// Search Products

searchInput.addEventListener("input", function() {

    filterProducts();

});


// Search + Category Filter

function filterProducts() {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        const matchCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchSearch =
            product.name.toLowerCase().includes(searchText);

        return matchCategory && matchSearch;

    });

    displayProducts(filteredProducts);

}


// Add to Cart

function addToCart(productId) {

    const existingProduct = cart.find(function(item) {

        return item.id === productId;

    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            id: productId,
            quantity: 1

        });

    }

    displayCart();

}


// Display Cart

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let count = 0;

    cart.forEach(function(item) {

        const product = products.find(function(p) {

            return p.id === item.id;

        });

        const itemTotal =
            product.price * item.quantity;

        total += itemTotal;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <h4>${product.name}</h4>

                    <p>
                        ₹${product.price} x ${item.quantity}
                    </p>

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

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})">

                    Remove

                </button>

            </div>

        `;

    });


    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty!</p>";

    }

    // Update Cart Count

    cartCount.innerText = count;

    // Update Total Price

    totalPrice.innerText = "₹" + total;

}


// Increase / Decrease Quantity

function changeQuantity(productId, change) {

    const item = cart.find(function(item) {

        return item.id === productId;

    });

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {

            cart = cart.filter(function(cartItem) {

                return cartItem.id !== productId;

            });

        }

    }

    displayCart();

}


// Remove Product

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });

    displayCart();

}


// Initial Display

displayProducts(products);

displayCart();