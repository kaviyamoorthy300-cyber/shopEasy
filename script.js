const products = [

{
name:"iPhone 15",
price:69999,
oldPrice:79999,
category:"Electronics",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab"
},

{
name:"Smart Watch",
price:2999,
oldPrice:4999,
category:"Electronics",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12"
},

{
name:"Gaming Keyboard",
price:1499,
oldPrice:2499,
category:"Electronics",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},

{
name:"Sneakers",
price:1999,
oldPrice:3499,
category:"Fashion",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
name:"Backpack",
price:899,
oldPrice:1499,
category:"Fashion",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
},

{
name:"Sunglasses",
price:699,
oldPrice:1199,
category:"Fashion",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"
},

{
name:"Coffee Mug",
price:299,
oldPrice:499,
category:"Home",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1514228742587-6b1558fcf93a"
},

{
name:"Study Lamp",
price:799,
oldPrice:1299,
category:"Home",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
},

{
name:"Face Wash",
price:249,
oldPrice:399,
category:"Beauty",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1625772452859-1c03d5bf1137"
},

{
name:"Moisturizer",
price:399,
oldPrice:699,
category:"Beauty",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1556228578-8c89e6adf883"
}

];

let cart = [];

const productContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const searchInput = document.getElementById("search");

function displayProducts(items){

productContainer.innerHTML = "";

items.forEach(product=>{

productContainer.innerHTML += `

<div class="card">

<img src="${product.image}">

<h3>${product.name}</h3>

<p class="rating">${product.rating}</p>

<p class="price">₹${product.price}</p>

<p class="old-price">₹${product.oldPrice}</p>

<button onclick="addToCart('${product.name}')">
Add to Cart
</button>

</div>

`;

});

}

displayProducts(products);

function addToCart(name){

const product =
products.find(p=>p.name===name);

const existing =
cart.find(item=>item.name===name);

if(existing){
existing.quantity++;
}else{
cart.push({...product,quantity:1});
}

updateCart();
}

function updateCart(){

cartItems.innerHTML="";

let total = 0;

cart.forEach(item=>{

total += item.price * item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<h4>${item.name}</h4>

<p>₹${item.price}</p>

<button class="qty-btn"
onclick="decreaseQty('${item.name}')">-</button>

${item.quantity}

<button class="qty-btn"
onclick="increaseQty('${item.name}')">+</button>

<button
onclick="removeItem('${item.name}')">
❌
</button>

</div>

`;

});
document.getElementById("cart-count")
.textContent =
cart.reduce((sum,item)=>sum+item.quantity,0);
totalElement.textContent = total;

}

function increaseQty(name){

const item =
cart.find(i=>i.name===name);

item.quantity++;

updateCart();

}

function decreaseQty(name){

const item =
cart.find(i=>i.name===name);

if(item.quantity>1){
item.quantity--;
}
else{
cart = cart.filter(i=>i.name!==name);
}

updateCart();

}

function removeItem(name){

cart =
cart.filter(item=>item.name!==name);

updateCart();

}

searchInput.addEventListener("keyup",()=>{

const value =
searchInput.value.toLowerCase();

const filtered =
products.filter(product =>
product.name
.toLowerCase()
.includes(value)
);

displayProducts(filtered);

});

function filterCategory(category){

if(category==="All"){
displayProducts(products);
return;
}

const filtered =
products.filter(
product=>product.category===category
);

displayProducts(filtered);

};
document
.getElementById("darkModeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});
function showPopup(name,price){

document.getElementById("popup")
.style.display="block";

document.getElementById("popupTitle")
.textContent=name;

document.getElementById("popupPrice")
.textContent="₹"+price;

}

document
.getElementById("closePopup")
.onclick=()=>{

document.getElementById("popup")
.style.display="none";

};
function openModal(){

document.getElementById("checkoutModal")
.style.display="flex";

}

function closeModal(){

document.getElementById("checkoutModal")
.style.display="none";

}

function placeOrder(){

alert(
"🎉 Order Placed Successfully!\n\nThank you for shopping with ShopEasy."
);

closeModal();

}
function openCart(){

document
.getElementById("cartDrawer")
.style.right="0";

}

function closeCart(){

document
.getElementById("cartDrawer")
.style.right="-400px";

}