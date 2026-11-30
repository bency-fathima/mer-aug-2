const products = [
    {
        "id": 1,
        "name": "Wireless Headphones",
        "category": "Electronics",
        "price": 1499,
        "originalPrice": 1999,
        "rating": 4.5,
        "imageUrl": "https://placehold.co/300x200?text=Headphones"
    },
    {
        "id": 2,
        "name": "Smart Watch",
        "category": "Electronics",
        "price": 2499,
        "originalPrice": 2999,
        "rating": 4.3,
        "imageUrl": "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        "id": 3,
        "name": "Bluetooth Speaker",
        "category": "Electronics",
        "price": 999,
        "originalPrice": 1499,
        "rating": 4.2,
        "imageUrl": "https://placehold.co/300x200?text=Speaker"
    },
    {
        "id": 4,
        "name": "Gaming Mouse",
        "category": "Electronics",
        "price": 799,
        "originalPrice": 1199,
        "rating": 4.4,
        "imageUrl": "https://placehold.co/300x200?text=Mouse"
    },
    {
        "id": 5,
        "name": "Men's T-Shirt",
        "category": "Clothing",
        "price": 499,
        "originalPrice": 799,
        "rating": 4.1,
        "imageUrl": "https://placehold.co/300x200?text=T-Shirt"
    },
    {
        "id": 6,
        "name": "Women's Kurti",
        "category": "Clothing",
        "price": 899,
        "originalPrice": 1299,
        "rating": 4.6,
        "imageUrl": "https://placehold.co/300x200?text=Kurti"
    },
    {
        "id": 7,
        "name": "Denim Jeans",
        "category": "Clothing",
        "price": 1199,
        "originalPrice": 1599,
        "rating": 4.3,
        "imageUrl": "https://placehold.co/300x200?text=Jeans"
    },
    {
        "id": 8,
        "name": "Running Shoes",
        "category": "Footwear",
        "price": 1799,
        "originalPrice": 2299,
        "rating": 4.5,
        "imageUrl": "https://placehold.co/300x200?text=Shoes"
    },
    {
        "id": 9,
        "name": "Casual Sneakers",
        "category": "Footwear",
        "price": 1299,
        "originalPrice": 1799,
        "rating": 4.2,
        "imageUrl": "https://placehold.co/300x200?text=Sneakers"
    },
    {
        "id": 10,
        "name": "JavaScript Guide",
        "category": "Books",
        "price": 599,
        "originalPrice": 799,
        "rating": 4.8,
        "imageUrl": "https://placehold.co/300x200?text=JavaScript+Book"
    },
    {
        "id": 11,
        "name": "React Handbook",
        "category": "Books",
        "price": 699,
        "originalPrice": 899,
        "rating": 4.7,
        "imageUrl": "https://placehold.co/300x200?text=React+Book"
    },
    {
        "id": 12,
        "name": "Node.js Mastery",
        "category": "Books",
        "price": 799,
        "originalPrice": 999,
        "rating": 4.6,
        "imageUrl": "https://placehold.co/300x200?text=Node+Book"
    }
]
// Display Products

const productList = document.getElementById("product-list");

function displayProducts(productArray) {

    productList.innerHTML = productArray.map(product => {

        return `
            <div class="product-card">

                <img src="${product.imageUrl}" alt="${product.name}">

                <h4>${product.name}</h4>

                <p>${product.category}</p>

                <p>⭐ ${product.rating}</p>

                <p>
                    ₹${product.price}
                    <del>₹${product.originalPrice}</del>
                </p>

                <button data-action="add" data-id="${product.id}">
    Add to Cart
</button>

            </div>
        `;

    }).join("");

}


// Show all products
displayProducts(products);

// Search and Category Filter

const searchInput = document.getElementById("search-input");

const categoryButtons = document.querySelectorAll(
    ".category-buttons button"
);

let selectedCategory = "All";


// Filter Products Function

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}
// Search Event
searchInput.addEventListener("input", filterProducts);
// Category Button Events
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});


// Display All Products Initially

filterProducts();

// Cart Data

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Add Product to Cart

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Display Cart

function displayCart() {

    cartItems.innerHTML = cart.map(item => {

        return `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} x ${item.quantity}</p>
                </div>

                <div>
                    <button data-action="decrease" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="increase" data-id="${item.id}">+</button>
                    <button data-action="remove" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;

    }).join("");

    const totalQuantity = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const totalPrice = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = totalPrice;
}

// Handle Product Add Button

productList.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.action === "add") {
        const productId = Number(button.dataset.id);
        addToCart(productId);
    }

});


// Handle Cart Buttons

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const cartProduct = cart.find(item => item.id === productId);

    if (button.dataset.action === "increase") {
        cartProduct.quantity++;
    }

    else if (button.dataset.action === "decrease") {
        cartProduct.quantity--;

        if (cartProduct.quantity === 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }

    else if (button.dataset.action === "remove") {
        cart = cart.filter(item => item.id !== productId);
    }

    displayCart();

});

