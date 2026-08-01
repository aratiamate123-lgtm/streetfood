/* ==========================================
   StreetFoodHub - Restaurants Page
========================================== */

console.log("Restaurants Loaded Successfully");

/* ==========================================
        FAVORITE BUTTON
========================================== */

const favorites = document.querySelectorAll(".favorite");

favorites.forEach((btn) => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation();

        const icon = btn.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            icon.style.color = "#ff1744";

            showToast("❤️ Added to Favorites");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            icon.style.color = "";

            showToast("Removed from Favorites");

        }

    });

});

/* ==========================================
        LIVE SEARCH
========================================== */

const searchInput = document.getElementById("searchInput");

const cards = document.querySelectorAll(".restaurant-card");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    cards.forEach(card => {

        const name = card.querySelector("h3").innerText.toLowerCase();

        const type = card.querySelector("p").innerText.toLowerCase();

        if (name.includes(value) || type.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

/* ==========================================
        CATEGORY FILTER
========================================== */

const categoryButtons = document.querySelectorAll(".categories button");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.innerText.toLowerCase();

        categoryButtons.forEach(btn => {

            btn.style.background = "";
            btn.style.color = "";

        });

        button.style.background = "#ff5722";
        button.style.color = "#fff";

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (category.includes("pizza") && text.includes("pizza")) {

                card.style.display = "block";

            }

            else if (category.includes("burger") && text.includes("burger")) {

                card.style.display = "block";

            }

            else if (category.includes("biryani") && text.includes("biryani")) {

                card.style.display = "block";

            }

            else if (category.includes("dosa") && text.includes("south")) {

                card.style.display = "block";

            }

            else if (category.includes("chinese") && text.includes("chinese")) {

                card.style.display = "block";

            }

            else if (category.includes("desserts") && text.includes("dessert")) {

                card.style.display = "block";

            }

            else if (category.includes("healthy") && text.includes("healthy")) {

                card.style.display = "block";

            }

            else if (category.includes("cafe") && text.includes("cafe")) {

                card.style.display = "block";

            }

            else {

                if (
                    category.includes("pizza") ||
                    category.includes("burger") ||
                    category.includes("biryani") ||
                    category.includes("dosa") ||
                    category.includes("chinese") ||
                    category.includes("desserts") ||
                    category.includes("healthy") ||
                    category.includes("cafe")
                ) {

                    card.style.display = "none";

                }

            }

        });

    });

});

/* ==========================================
        ADD TO CART
========================================== */

const orderButtons = document.querySelectorAll(".details button");

let cart = [];

orderButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".restaurant-card");

        const name = card.querySelector("h3").innerText;

        cart.push(name);

        localStorage.setItem("cart", JSON.stringify(cart));

        showToast(name + " added to cart 🛒");

    });

});

/* ==========================================
        CARD HOVER EFFECT
========================================== */

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = ".3s";

    });

});

/* ==========================================
        OPEN RESTAURANT
========================================== */

cards.forEach(card => {

    card.addEventListener("click", () => {

        const restaurant = card.querySelector("h3").innerText;

        alert("Opening " + restaurant + "...");

        // Future:
        // window.location.href="restaurant-details.html";

    });

});

/* ==========================================
        SCROLL ANIMATION
========================================== */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".restaurant-card").forEach(card => {

    card.classList.add("fade-in");

    observer.observe(card);

});

/* ==========================================
        BACK TO TOP
========================================== */

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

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
        TOAST MESSAGE
========================================== */

function showToast(message) {

    let toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.right = "30px";
    toast.style.background = "#ff5722";
    toast.style.color = "#fff";
    toast.style.padding = "14px 22px";
    toast.style.borderRadius = "10px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
    toast.style.zIndex = "9999";
    toast.style.fontWeight = "600";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.remove();

    }, 2500);

}

console.log("StreetFoodHub Interactive Features Ready");