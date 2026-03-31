/* ================= CART COUNT ================= */

function getCart(){
return JSON.parse(localStorage.getItem("cart")) || [];
}

function updateCartCount(){

const cart = getCart();

let total = 0;

cart.forEach(item=>{
total += item.qty;
});

const cartCount = document.getElementById("cartCountFloat");

if(cartCount){
cartCount.innerText = total;
}

}

/* ================= PRODUCT FILTER ================= */


document.addEventListener("DOMContentLoaded", function(){

const genderFilter = document.getElementById("genderFilter");
const toneFilter = document.getElementById("toneFilter");
const typeFilter = document.getElementById("typeFilter");
const products = document.querySelectorAll(".product-card");

function filterProducts(){

products.forEach(product => {

const gender = product.getAttribute("data-gender");
const tone = product.getAttribute("data-tone");
const type = product.getAttribute("data-type");

const showGender =
!genderFilter || genderFilter.value === "all" || gender === genderFilter.value;

const showTone =
!toneFilter || toneFilter.value === "all" || tone === toneFilter.value;

const showType =
!typeFilter || typeFilter.value === "all" || type === typeFilter.value;

if(showGender && showTone && showType){
product.style.display = "block";
}else{
product.style.display = "none";
}

});

}

genderFilter?.addEventListener("change", filterProducts);
toneFilter?.addEventListener("change", filterProducts);
typeFilter?.addEventListener("change", filterProducts);

});


/* ================= CONTACT FORM ================= */

const form = document.getElementById("contactForm")
const msg = document.getElementById("formMessage")

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault()
        msg.innerText = "✨ Message sent successfully!"
        form.reset()
    })
}

/* ================= LOADER ================= */


window.addEventListener("load", function () {

const loader = document.querySelector(".loader")

if(loader){
loader.style.opacity = "0"

setTimeout(()=>{
loader.style.display = "none"
},500)

}
})
/* ================= LOADER FINAL FIX ================= */

window.onload = function () {
    const loader = document.querySelector(".loader")

    if (loader) {
        loader.style.display = "none"
    }
}


/* ================= FLOATING CART ================= */

const floatCart = document.getElementById("cartCountFloat")

function updateCart() {
if(floatCart){
floatCart.innerText = cartCount
}
}

function addToCart() {
cartCount++
cartDisplay.innerText = cartCount
updateCart()
}


/* ================= BACK TO TOP ================= */

const topBtn = document.getElementById("backToTop")

window.addEventListener("scroll",()=>{
if(window.scrollY>300){
topBtn.style.display="block"
}else{
topBtn.style.display="none"
}
})

topBtn?.addEventListener("click",()=>{
window.scrollTo({top:0,behavior:"smooth"})
})


/* ================= DARK MODE ================= */

function toggleDark(){
document.body.classList.toggle("dark-mode")
}


/* ================= SCROLL ANIMATION ================= */

const observer = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})

document.querySelectorAll(
".product-card,.about-card,.review-card,.featured-card,.why-card"
).forEach(el=>observer.observe(el))

const search = document.getElementById("searchProduct")

search?.addEventListener("keyup",()=>{
const value = search.value.toLowerCase()

products.forEach(p=>{
const text = p.innerText.toLowerCase()
p.style.display = text.includes(value) ? "block":"none"
})
})

/* NAVBAR SCROLL EFFECT */

window.addEventListener("scroll",()=>{
const nav = document.querySelector(".navbar")
if(window.scrollY>50){
nav.classList.add("scrolled")
}else{
nav.classList.remove("scrolled")
}
})


/* PREMIUM FADE ANIMATION */

const fade = document.querySelectorAll(
"section,.product-card,.review-card,.about-card,.story-card"
)

const fadeObserver = new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.style.opacity=1
entry.target.style.transform="translateY(0)"
}
})
})

fade.forEach(el=>{
el.style.opacity=0
el.style.transform="translateY(40px)"
fadeObserver.observe(el)
})

/* ================= LOGIN ================= */

function login(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;
const message = document.getElementById("authMessage");

if(username === "" || password === ""){

message.innerText = "Please fill all fields";
message.style.color = "red";
return;

}

localStorage.setItem("user", username);

message.innerText = "Login Successful";
message.style.color = "green";

setTimeout(function(){

window.location.href = "products.html";

},1000);

}



/* ================= SIGNUP ================= */

function signup(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;
const message = document.getElementById("authMessage");

if(username && password){

localStorage.setItem("user",username);
localStorage.setItem("pass",password);

message.innerText="Account Created";
message.style.color="green";

}else{

message.innerText="Fill all fields";
message.style.color="red";

}

}

/* CHECKOUT */

function checkout(){

window.location.href = "checkout.html";

}

/* PREMIUM NOTIFICATION */

function showCartNotification(name){

const notify = document.createElement("div");

notify.className = "cart-notify";
notify.innerText = name + " added to cart";

document.body.appendChild(notify);

setTimeout(()=>{
notify.remove();
},2000);

}

});


/* ================= PROCEED TO CHECKOUT ================= */

function proceedToCheckout(){

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length === 0){
alert("Your cart is empty");
return;
}

window.location.href = "checkout.html";

}

/* ================= CHECKOUT ================= */

function proceedToCheckout(){

console.log("Checkout clicked"); // Debug

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length === 0){
alert("Your cart is empty");
return;
}

window.location.href = "checkout.html";

}

/* ================= CART SYSTEM ================= */

function getCart(){
return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
}


/* ================= ADD TO CART ================= */

function addToCart(button){

let cart = getCart();

const card = button.closest(".product-card");

const name = card.querySelector("h3").innerText;
const price = parseInt(card.querySelector("p").innerText.replace("₹",""));
const image = card.querySelector("img").src;

const existing = cart.find(item => item.name === name);

if(existing){
existing.qty += 1;
}else{
cart.push({
name:name,
price:price,
image:image,
qty:1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

showCartSummary();

}

/* ================= FLOATING CART COUNT ================= */

function updateCartCount(){

const cart = getCart();

let total = 0;

cart.forEach(item=>{
total += item.qty;
});

const cartCount = document.getElementById("cartCountFloat");

if(cartCount){
cartCount.innerText = total;
}

}


/* ================= CART SUMMARY ================= */
function showCartSummary(){

const cart = getCart();

let total = 0;

cart.forEach(item=>{
total += item.price * item.qty;
});

const popup = document.createElement("div");

popup.className = "cart-summary-popup";

popup.innerHTML = `
<h4>Added to Cart</h4>
<p>Items: ${cart.length}</p>
<p>Total ₹${total}</p>
`;

document.body.appendChild(popup);

setTimeout(()=>{
popup.remove();
},2000);

}

/* ================= LOAD CART PAGE ================= */

function loadCart(){

const cart = getCart();

const cartContainer = document.getElementById("cartItems");

if(!cartContainer) return;

cartContainer.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price * item.qty;

cartContainer.innerHTML += `
<div class="cart-card">

<img src="${item.image}">

<div class="cart-info">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<div class="qty">

<button onclick="decreaseQty(${index})">-</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${index})">+</button>

</div>

<button onclick="removeItem(${index})">
Remove
</button>

</div>

</div>
`;

});

document.getElementById("totalPrice").innerText =
"Total : ₹" + total;

}


/* ================= INCREASE ================= */

function increaseQty(index){

let cart = getCart();

cart[index].qty++;

saveCart(cart);

loadCart();

}


/* ================= DECREASE ================= */

function decreaseQty(index){

let cart = getCart();

if(cart[index].qty > 1){
cart[index].qty--;
}

saveCart(cart);

loadCart();

}


/* ================= REMOVE ================= */

function removeItem(index){

let cart = getCart();

cart.splice(index,1);

saveCart(cart);

loadCart();

}


/* ================= PAGE LOAD ================= */
document.addEventListener("DOMContentLoaded", function(){
updateCartCount();
});