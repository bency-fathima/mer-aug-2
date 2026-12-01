const searchInput = document.getElementById("searchInput");
const productContainer = document.getElementById("productContainer");
const categoryButtons = document.querySelectorAll(".categoryBtn");
const cartBtn = document.getElementById("cartBtn");
const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");
const cartSection = document.querySelector(".cartSection");


const products = [
    {
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        rating: 4.5,
        image: "https://placehold.co/200x150?text=Headphones"
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: 2999,
        rating: 4.3,
        image: "https://placehold.co/200x150?text=Smartwatch"
    },
    {
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1499,
        rating: 4.2,
        image: "https://placehold.co/200x150?text=Speaker"

    },
    {
        name: "React book",
        category: "Books",
        price: 400,
        rating: 4.4,
        image: "https://placehold.co/200x150?text=React Book"
    },
    {
        name: "Men's T-Shirt",
        category: "Clothing",
        price: 499,
        rating: 4.1,
        image: "https://placehold.co/200x150?text=T-Shirt"
    },
    {
        name: "Women's Kurti",
        category: "Clothing",
        price: 899,
        rating: 4.6,
        image: "https://placehold.co/200x150?text=Womens kurti"

    },
    {
        name: "Denim Jeans",
        category: "Clothing",
        price: 1299,
        rating: 4.3,
        image: "https://placehold.co/200x150?text=Jeans"
    },
    {
        name: "Running Shoes",
        category: "Footwear",
        price: 1999,
        rating: 4.7,
        image: "https://placehold.co/200x150?text=Shoes"

    }
];

let cartCount = 0;
let selectedCategory = "All";
let cart = []


function displayProducts(productList) {
    productContainer.innerHTML = ""

 productList.forEach(function (product) {
    productContainer.innerHTML += `
     <div class="productCard">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p>⭐ ${product.rating}</p>
        <p>Price: ₹${product.price}</p>
        <button class="addCartBtn">Add to Cart</button>
    </div>
  `
})


const addCartButtons = document.querySelectorAll(".addCartBtn");
addCartButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
     let selectedProduct = productList[index];
     let existingProduct = cart.find(function (item) {
         return item.name === selectedProduct.name;
            });

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({
                    ...selectedProduct,
                    quantity: 1
                });
            }
cartBtn.textContent = `🛒 Cart: ${cart.length}`;
        });
    });
}
displayProducts(products)




searchInput.addEventListener("input", function () {
    let search = searchInput.value.toLowerCase()
    const filteredProducts = products.filter(function (product) {
        let productName = product.name.toLowerCase();
        if (productName.includes(search)) {
            return true
        }
    })
    displayProducts(filteredProducts);

});



categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let category = button.textContent;

        if (category === "All") {
            displayProducts(products);
        } else {
            let filteredProducts = products.filter(function (product) {
                return product.category === category;
            });

            displayProducts(filteredProducts);
        }
    });
});



cartBtn.addEventListener("click", function () {
    cartContainer.style.display = "block";

    cartContainer.innerHTML = "";

    let total = 0;

    
 cart.forEach(function (product, index) {
    cartContainer.innerHTML += `
     <div class="cartItem">
     <div class="cartProduct">
     <strong>${product.name}</strong>
     <p>₹${product.price} × ${product.quantity}</p>
        </div>

        <div class="cartQuantity">
            <button class="decreaseBtn" data-index="${index}">-</button>
            <span>${product.quantity}</span>
        <button class="increaseBtn" data-index="${index}">+</button>
        </div>

        <div class="cartActions">
            <button class="removeCartBtn" data-index="${index}">
                Remove
            </button>
        </div>
 </div>
`;
total += product.price * product.quantity;
    })
    if (cart.length === 0) {
        cartContainer.innerHTML = `
        <p>Your cart is empty.</p>
    `;
     cartTotal.textContent = "Total: ₹0";
        return;
    }


    document.querySelectorAll(".increaseBtn").forEach(function (button) {
        button.addEventListener("click", function () {
            let index = button.dataset.index;

            cart[index].quantity++;
            cartBtn.click();
        });
    });

    document.querySelectorAll(".decreaseBtn").forEach(function (button) {
        button.addEventListener("click", function () {
            let index = button.dataset.index;

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            }
           cartBtn.click();
        });
    });



    const removeButtons = document.querySelectorAll(".removeCartBtn");
     removeButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            let index = button.dataset.index;
             cart.splice(index, 1);
             cartBtn.textContent = `🛒 Cart: ${cart.length}`;
             cartBtn.click();
        });
    });

    cartTotal.textContent = `Total: ₹${total}`;
    cartSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
 
});
