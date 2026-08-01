// =========================
// STREETFOODHUB
// JavaScript
// =========================

console.log("Welcome to StreetFoodHub");

// Explore Button
const exploreBtn = document.querySelector(".hero-btn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
        const restaurants = document.querySelector(".restaurants");

        if (restaurants) {
            restaurants.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// Search

const search = document.querySelector(".search-box input");

search.addEventListener("keyup", function () {

    console.log("Searching:", this.value);

});

// Restaurant Buttons

const buttons = document.querySelectorAll(".restaurant-info button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Restaurant page will open soon!");

    });

});

// Login

const login = document.querySelector(".login-btn");

login.addEventListener("click", () => {

    window.location.href = "login.html";

});

// Signup

const signup = document.querySelector(".signup-btn");

signup.addEventListener("click", () => {

    window.location.href = "signup.html";

});