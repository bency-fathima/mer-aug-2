let products = [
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

let productcards = document.getElementById("cards");
let searchBox = document.getElementById("searchbox")

let allbtn = document.getElementById("allbtn")
let electronicsbtn = document.getElementById("electronicsbtn")
let clothingbtn = document.getElementById("clothingbtn")
let footwearbtn = document.getElementById("footwearbtn")
let booksbtn = document.getElementById("booksbtn")

let cartItems = document.getElementById("cartItems")
let cartCount = document.getElementById("cartCount")
let cartTotal = document.getElementById("cartTotal")

let cartArray = [];

function displayProduct(productList) {
    productcards.innerHTML = "";

    productList.forEach(product => {
        productcards.innerHTML += `
        <div class="product-card">
            <img src="${product.imageUrl}">
            <h2>${product.name}</h2>
            <p>${product.category}</p>
            <p>⭐${product.rating}</p>
            <p>
    <span style="color:green;">₹${product.price}</span>
    <span style="color:gray;">
        ₹${product.originalPrice}
    </span>
</p>
            <button data-id="${product.id}">Add to Cart</button>
        </div>
        `;
    });
}
displayProduct(products)

searchBox.addEventListener("input", function () {
    let searchText = searchBox.value
    let filterSearch = products.filter((product) => {
        return product.name.toLowerCase().includes(searchText.toLowerCase())
    })
    displayProduct(filterSearch)
})

function filterCategory(category) {
    let filterProduct = products.filter((product) => {
        return product.category === category
    })
    displayProduct(filterProduct)
}
allbtn.addEventListener("click", function () {
    displayProduct(products)
})
electronicsbtn.addEventListener("click", function () {
    filterCategory("Electronics")
})
clothingbtn.addEventListener("click", function () {
    filterCategory("Clothing")
})
footwearbtn.addEventListener("click", function () {
    filterCategory("Footwear")
})
booksbtn.addEventListener("click", function () {
    filterCategory("Books")
})

// Add to Cart
productcards.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
        let productId = Number(e.target.dataset.id);
        let selectedProduct = products.find(product => product.id === productId)
        let existingProduct = cartArray.find(product => product.id === productId)

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cartArray.push({
                ...selectedProduct,
                quantity: 1
            });
        }
        displayCart();
    }
});


function displayCart() {
    cartItems.innerHTML = "";
    cartArray.forEach(product => {
        cartItems.innerHTML += `
        <div class="cart-card">
            <div class="cart-info">
                <h4>${product.name}</h4>
                <p>₹${product.price} × ${product.quantity}</p>
            </div>
            <div class="cart-quantity">
                <button data-action="decrease" data-id="${product.id}">−</button>
                <span>${product.quantity}</span>
                <button data-action="increase" data-id="${product.id}">+</button>
            </div>
            <button class="remove-btn" data-action="remove" data-id="${product.id}">
                Remove
            </button>
        </div>
        `;
    });
    cartCount.innerHTML = cartArray.reduce((sum, product) => sum + product.quantity, 0)
    let total = cartArray.reduce((sum, product) => sum + (product.price * product.quantity), 0)
    cartTotal.innerHTML = total;
}

// Increase, Decrease & Remove
cartItems.addEventListener("click", function (e) {
    let action = e.target.dataset.action;
    let productId = Number(e.target.dataset.id);
    let selectedProduct = cartArray.find(product => product.id === productId);
    if (!selectedProduct) return;
    if (action === "increase") {
        selectedProduct.quantity++;
    }
    if (action === "decrease") {
        selectedProduct.quantity--;
        if (selectedProduct.quantity === 0) {
            cartArray = cartArray.filter(product => product.id !== productId);
        }
    }
    if (action === "remove") {
        cartArray = cartArray.filter(product => product.id !== productId);
    }
    displayCart();
});

