
// Products Array of Objects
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

// Variables
let cart = [];
let selectedCategory = "All";

// Variables
const productGrid = document.getElementById("cards");
const searchInput = document.getElementById("search");
const cartItems = document.getElementById("cart-items");
const filterButtons = document.querySelectorAll(".filter-btn");

// display products
function displayProducts() {
    const searchText = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    
    productGrid.innerHTML = "";
    filteredProducts.forEach(product => {
        productGrid.innerHTML += `
<div class="product-card">
<img src="${product.imageUrl}" alt="${product.name}">
<h2>${product.name}</h2>
<p>${product.category}</p>
<p>⭐ ${product.rating}</p>
<p><span style="color:green;">₹${product.price}</span><del>₹${product.originalPrice}</del></p>
<button onclick="addToCart(${product.id})">Add to Cart</button>
</div>`;
    });
}

 //Category Filter Buttons
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        selectedCategory = this.dataset.content;
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        displayProducts();
    });
});

// Search Products
searchInput.addEventListener("input", function () {
    displayProducts();
});

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(item => item.id === productId);
        cart.push({ ...product, quantity: 1 });
    }
    displayCart();
}

// Increase or Decrease Quantity
function changeQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
    }
    displayCart();
}

// Remove Product from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    displayCart();
}

// Display Shopping Cart
function displayCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
   
   // Update Cart Count
    document.getElementById("cart-count").textContent = `🛒 Cart: ${totalItems}`;
        
    // Empty Cart Message
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    } else {
        cartItems.innerHTML = "";
        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "cart-row";
            row.innerHTML = `
<div>
<div class="cart-name">${item.name}</div>
<div class="cart-sub">₹${item.price} × ${item.quantity}</div>
</div>
<div class="quantity">
<button onclick="changeQuantity(${item.id},-1)">-</button>
<span>${item.quantity}</span>
<button onclick="changeQuantity(${item.id},1)">+</button>
</div>
<button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>`;
            cartItems.appendChild(row);
        });
    }

       // Update Total Price
    document.getElementById("cart-total").textContent = `₹${totalPrice}`;
}

// Initial Display
filterButtons[0].classList.add("active");
displayProducts();
displayCart();