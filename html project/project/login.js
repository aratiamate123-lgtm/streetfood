/* ==========================================
   StreetFoodHub - Login JavaScript
========================================== */

// ===============================
// Show / Hide Password
// ===============================

function togglePassword() {

    const password = document.getElementById("password");
    const eye = document.querySelector(".toggle-password");

    if (password.type === "password") {

        password.type = "text";

        eye.classList.remove("fa-eye");
        eye.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        eye.classList.remove("fa-eye-slash");
        eye.classList.add("fa-eye");

    }

}

// ===============================
// Form Validation
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.getElementById("password").value.trim();

    // Email Validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        alert("Please enter your email.");

        return;

    }

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }

    // Password Validation

    if (password === "") {

        alert("Please enter your password.");

        return;

    }

    if (password.length < 8) {

        alert("Password must contain at least 8 characters.");

        return;

    }

    // Loading Effect

    const loginBtn = document.querySelector(".login-btn");

    loginBtn.innerHTML = "Logging in...";

    loginBtn.disabled = true;

    // Simulate Login

    setTimeout(() => {

        alert("Login Successful!");

        window.location.href = "account.html";

    }, 1500);

});

// ===============================
// Input Animation
// ===============================

const inputs = document.querySelectorAll("input");

inputs.forEach(input => {

    input.addEventListener("focus", () => {

        input.style.transform = "scale(1.02)";

    });

    input.addEventListener("blur", () => {

        input.style.transform = "scale(1)";

    });

});

// ===============================
// Enter Key Login
// ===============================

document.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        form.requestSubmit();

    }

});

// ===============================
// Google Button
// ===============================

const googleBtn = document.querySelector(".google-btn");

googleBtn.addEventListener("click", function(){

    alert("Google Login will be connected later.");

});

// ===============================
// Facebook Button
// ===============================

const facebookBtn = document.querySelector(".facebook-btn");

facebookBtn.addEventListener("click", function(){

    alert("Facebook Login will be connected later.");

});

// ===============================
// Button Hover Effect
// ===============================

const buttons = document.querySelectorAll("button");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transition=".3s";

    });

});

// ===============================
// Welcome
// ===============================

console.log("StreetFoodHub Login Loaded Successfully");