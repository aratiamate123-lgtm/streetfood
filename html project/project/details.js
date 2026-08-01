/* ==========================================
   StreetFoodHub
   Restaurant Details JavaScript
   Part 1
========================================== */

console.log("StreetFoodHub Restaurant Page Loaded");

/* ==========================================
        CART DATA
========================================== */

let cart = JSON.parse(localStorage.getItem("streetFoodCart")) || [];

let totalItems = 0;

let totalPrice = 0;

/* ==========================================
        TOAST MESSAGE
========================================== */

function showToast(message){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    toast.style.position = "fixed";
    toast.style.right = "25px";
    toast.style.bottom = "25px";
    toast.style.background = "#ff5722";
    toast.style.color = "#fff";
    toast.style.padding = "15px 25px";
    toast.style.borderRadius = "12px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "9999";
    toast.style.animation = "fadeIn .3s";

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.remove();

    },2500);

}

/* ==========================================
        FAVORITE BUTTON
========================================== */

const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach((button)=>{

    button.addEventListener("click",(e)=>{

        e.stopPropagation();

        const icon = button.querySelector("i");

        if(icon.classList.contains("fa-regular")){

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

            icon.style.color="#ff1744";

            showToast("❤️ Added to Wishlist");

        }

        else{

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

            icon.style.color="#777";

            showToast("Removed from Wishlist");

        }

    });

});

/* ==========================================
      QUANTITY BUTTONS
========================================== */

const quantityBoxes = document.querySelectorAll(".quantity-box");

quantityBoxes.forEach((box)=>{

    const minus = box.children[0];

    const value = box.children[1];

    const plus = box.children[2];

    let qty = 1;

    plus.addEventListener("click",()=>{

        qty++;

        value.innerText = qty;

    });

    minus.addEventListener("click",()=>{

        if(qty>1){

            qty--;

            value.innerText = qty;

        }

    });

});

/* ==========================================
      ADD TO CART
========================================== */

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((button)=>{

    button.addEventListener("click",()=>{

        const card = button.closest(".food-card");

        const foodName = card.querySelector("h3").innerText;

        const foodPrice = parseInt(

            card.querySelector(".price")

            .innerText.replace("₹","")

        );

        const quantity = parseInt(

            card.querySelector(".quantity-box span")

            .innerText

        );

        const item = {

            name:foodName,

            price:foodPrice,

            quantity:quantity,

            total:foodPrice*quantity

        };

        cart.push(item);

        localStorage.setItem(

            "streetFoodCart",

            JSON.stringify(cart)

        );

        showToast("🛒 "+foodName+" Added to Cart");

        updateFloatingCart();

    });

});

/* ==========================================
     FLOATING CART UPDATE
========================================== */

function updateFloatingCart(){

    totalItems = 0;

    totalPrice = 0;

    cart.forEach(item=>{

        totalItems += item.quantity;

        totalPrice += item.total;

    });

    const floating = document.querySelector(".floating-cart");

    if(floating){

        floating.querySelector("span").innerText =
            totalItems + " Items";

        floating.querySelector("strong").innerText =
            "₹" + totalPrice;

    }

}

/* ==========================================
      LOAD CART
========================================== */

updateFloatingCart();

console.log("Part 1 Loaded Successfully");
/* ==========================================
   StreetFoodHub
   Restaurant Details JavaScript
   Part 2
========================================== */

/* ==========================================
        REMOVE DUPLICATE ITEMS
========================================== */

function mergeCartItems() {

    const merged = [];

    cart.forEach(item => {

        const existing = merged.find(
            food => food.name === item.name
        );

        if (existing) {

            existing.quantity += item.quantity;
            existing.total =
                existing.quantity * existing.price;

        } else {

            merged.push({
                ...item
            });

        }

    });

    cart = merged;

    localStorage.setItem(
        "streetFoodCart",
        JSON.stringify(cart)
    );

}

mergeCartItems();

/* ==========================================
        UPDATE FLOATING CART
========================================== */

function refreshFloatingCart() {

    totalItems = 0;
    totalPrice = 0;

    cart.forEach(item => {

        totalItems += item.quantity;
        totalPrice += item.total;

    });

    const floating =
        document.querySelector(".floating-cart");

    if (!floating) return;

    floating.querySelector("span").innerText =
        totalItems + " Items";

    floating.querySelector("strong").innerText =
        "₹" + totalPrice;

}

refreshFloatingCart();

/* ==========================================
        CHECKOUT BUTTON
========================================== */

const floatingButton =
    document.querySelector(".floating-cart button");

if (floatingButton) {

    floatingButton.addEventListener("click", () => {

        if (cart.length === 0) {

            showToast("🛒 Your cart is empty!");

            return;

        }

        showToast("Redirecting to Checkout...");

        setTimeout(() => {

            window.location.href = "cart.html";

        }, 800);

    });

}

/* ==========================================
        GET DIRECTIONS
========================================== */

const directionButton =
    document.querySelector(".direction-btn");

if (directionButton) {

    directionButton.addEventListener("click", () => {

        window.open(
            "https://maps.google.com/?q=MG Road Bengaluru",
            "_blank"
        );

    });

}

/* ==========================================
        FOOD CARD EFFECT
========================================== */

const foodCards =
    document.querySelectorAll(".food-card");

foodCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";

    });

});

/* ==========================================
        SCROLL REVEAL
========================================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform =
                "translateY(0)";

        }

    });

});

foodCards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform =
        "translateY(40px)";

    observer.observe(card);

});

/* ==========================================
        PAGE LOADER
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/* ==========================================
        WELCOME MESSAGE
========================================== */

setTimeout(() => {

    showToast("🍕 Welcome to Pizza Palace!");

}, 800);

console.log("Part 2 Loaded Successfully");
/* ==========================================
   StreetFoodHub
   Restaurant Details JavaScript
   Part 3
========================================== */

/* ==========================================
        FAVORITES (LOCAL STORAGE)
========================================== */

let favorites =
    JSON.parse(localStorage.getItem("streetFoodFavorites")) || [];

const favoriteButtons =
    document.querySelectorAll(".fav-btn");

favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".food-card");

        const foodName =
            card.querySelector("h3").innerText;

        if (!favorites.includes(foodName)) {

            favorites.push(foodName);

            localStorage.setItem(
                "streetFoodFavorites",
                JSON.stringify(favorites)
            );

        } else {

            favorites =
                favorites.filter(item => item !== foodName);

            localStorage.setItem(
                "streetFoodFavorites",
                JSON.stringify(favorites)
            );

        }

    });

});

/* ==========================================
        BACK TO TOP
========================================== */

const topButton =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (!topButton) return;

    if (window.scrollY > 350) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

if (topButton) {

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================
        CART BADGE
========================================== */

function updateCartBadge() {

    const badge =
        document.querySelector(".cart-count");

    if (!badge) return;

    let count = 0;

    cart.forEach(item => {

        count += item.quantity;

    });

    badge.innerText = count;

}

updateCartBadge();

/* ==========================================
        SIMILAR RESTAURANTS
========================================== */

const similarCards =
    document.querySelectorAll(".similar-card");

similarCards.forEach(card => {

    card.addEventListener("click", () => {

        const restaurant =
            card.querySelector("h3").innerText;

        showToast("Opening " + restaurant);

        setTimeout(() => {

            // Future page
            // window.location.href="restaurant-details.html";

        }, 700);

    });

});

/* ==========================================
        CLEAR CART FUNCTION
========================================== */

function clearCart() {

    cart = [];

    localStorage.removeItem("streetFoodCart");

    refreshFloatingCart();

    updateCartBadge();

    showToast("🗑 Cart Cleared");

}

/* ==========================================
        KEYBOARD SHORTCUTS
========================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        showToast("StreetFoodHub Ready");

    }

});

/* ==========================================
        PREMIUM RIPPLE EFFECT
========================================== */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple =
            document.createElement("span");

        const size =
            Math.max(this.clientWidth, this.clientHeight);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            e.offsetX - size / 2 + "px";

        ripple.style.top =
            e.offsetY - size / 2 + "px";

        ripple.style.position = "absolute";
        ripple.style.borderRadius = "50%";
        ripple.style.background =
            "rgba(255,255,255,.45)";
        ripple.style.transform = "scale(0)";
        ripple.style.animation =
            "ripple .6s linear";
        ripple.style.pointerEvents = "none";

        this.style.position = "relative";
        this.style.overflow = "hidden";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ==========================================
        RIPPLE ANIMATION
========================================== */

const rippleStyle =
document.createElement("style");

rippleStyle.innerHTML = `

@keyframes ripple{

0%{

transform:scale(0);

opacity:.9;

}

100%{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(rippleStyle);

/* ==========================================
        AUTO RESTORE FAVORITES
========================================== */

favoriteButtons.forEach(button => {

    const card =
        button.closest(".food-card");

    const name =
        card.querySelector("h3").innerText;

    if (favorites.includes(name)) {

        const icon =
            button.querySelector("i");

        icon.classList.remove("fa-regular");

        icon.classList.add("fa-solid");

        icon.style.color = "#ff1744";

    }

});

/* ==========================================
        PAGE READY
========================================== */

console.log("===================================");

console.log("StreetFoodHub Ready 🚀");

console.log("Restaurant Details Loaded");

console.log("Cart System Ready");

console.log("Wishlist Ready");

console.log("Animations Ready");

console.log("===================================");