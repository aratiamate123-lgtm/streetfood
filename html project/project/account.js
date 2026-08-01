/* ==========================================
   StreetFoodHub - Account Dashboard
========================================== */

console.log("StreetFoodHub Account Loaded");

// ===========================
// Welcome Animation
// ===========================

window.addEventListener("load", () => {

    const profile = document.querySelector(".profile-card");

    profile.style.opacity = "0";
    profile.style.transform = "translateY(40px)";

    setTimeout(() => {

        profile.style.transition = "0.8s";

        profile.style.opacity = "1";
        profile.style.transform = "translateY(0)";

    },300);

});

// ===========================
// Dashboard Card Animation
// ===========================

const cards = document.querySelectorAll(".card");

cards.forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(30px)";

    setTimeout(()=>{

        card.style.transition=".6s";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*150);

});

// ===========================
// Card Click Effect
// ===========================

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        card.style.transform="scale(.96)";

        setTimeout(()=>{

            card.style.transform="scale(1)";

        },120);

    });

});

// ===========================
// Display User Name
// ===========================

const username = localStorage.getItem("username");

if(username){

    document.querySelector(".profile-card h2").innerHTML =
    "Welcome, " + username;

}

// ===========================
// Notification
// ===========================

setTimeout(()=>{

    alert("🍔 Welcome to StreetFoodHub Dashboard!");

},800);

// ===========================
// Logout
// ===========================

function logout(){

    if(confirm("Do you really want to logout?")){

        localStorage.removeItem("username");

        window.location.href="login.html";

    }

}

// ===========================
// Animated Counters
// ===========================

const values=document.querySelectorAll(".card p");

values.forEach(value=>{

    const text=value.innerText;

    const number=parseInt(text);

    if(!isNaN(number)){

        let count=0;

        value.innerHTML="0";

        const timer=setInterval(()=>{

            count++;

            value.innerHTML=count;

            if(count>=number){

                clearInterval(timer);

                value.innerHTML=text;

            }

        },40);

    }

});

// ===========================
// Greeting
// ===========================

const hour=new Date().getHours();

let greeting="";

if(hour<12){

    greeting="Good Morning ☀️";

}
else if(hour<18){

    greeting="Good Afternoon 🌤️";

}
else{

    greeting="Good Evening 🌙";

}

console.log(greeting);