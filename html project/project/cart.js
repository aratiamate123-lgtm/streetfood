
/* ==========================================
   StreetFoodHub - Cart JavaScript
   Part 1
========================================== */


/* ==========================
      CART VARIABLES
========================== */

let cartItems = JSON.parse(
    localStorage.getItem("streetFoodCart")
) || [];


let couponApplied = false;

let discountAmount = 0;


/* ==========================
      DOM ELEMENTS
========================== */

const cartItemsContainer =
document.querySelector(".cart-left");


const subtotalElement =
document.getElementById("subtotal");


const deliveryElement =
document.getElementById("delivery");


const gstElement =
document.getElementById("gst");


const discountElement =
document.getElementById("discount");


const totalElement =
document.getElementById("grandTotal");



/* ==========================
      UPDATE CART TOTAL
========================== */

function updateCartTotal(){

    let subtotal = 0;


    document.querySelectorAll(".cart-item")
    .forEach(item => {


        const price =
        parseInt(
            item.querySelector(".item-details span")
            .innerText.replace("₹","")
        );


        const quantity =
        parseInt(
            item.querySelector(".quantity span")
            .innerText
        );


        subtotal += price * quantity;


    });



    let delivery = 49;


    if(subtotal >= 499){

        delivery = 0;

    }


    let gst = subtotal * 0.05;


    let finalDiscount =
    couponApplied ? discountAmount : 0;



    let total =
    subtotal +
    delivery +
    gst -
    finalDiscount;



    subtotalElement.innerText =
    "₹" + Math.round(subtotal);



    deliveryElement.innerText =
    delivery === 0
    ? "FREE"
    : "₹" + delivery;



    gstElement.innerText =
    "₹" + Math.round(gst);



    discountElement.innerText =
    "-₹" + finalDiscount;



    totalElement.innerText =
    "₹" + Math.round(total);



}



/* ==========================
      QUANTITY BUTTONS
========================== */


const quantityBoxes =
document.querySelectorAll(".quantity");



quantityBoxes.forEach(box => {


    const minus =
    box.querySelector(".minus");


    const plus =
    box.querySelector(".plus");


    const number =
    box.querySelector("span");



    plus.addEventListener("click",()=>{


        let value =
        parseInt(number.innerText);


        value++;


        number.innerText =
        value;


        updateCartTotal();


    });



    minus.addEventListener("click",()=>{


        let value =
        parseInt(number.innerText);



        if(value > 1){

            value--;

            number.innerText =
            value;

        }


        updateCartTotal();


    });



});



/* ==========================
      REMOVE ITEM
========================== */


const removeButtons =
document.querySelectorAll(".remove");



removeButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const item =
        button.closest(".cart-item");



        item.style.transform =
        "translateX(100px)";


        item.style.opacity =
        "0";



        setTimeout(()=>{


            item.remove();


            updateCartTotal();


            showToast(
            "🗑 Item Removed"
            );


        },300);



    });


});



/* ==========================
      COUPON SYSTEM
========================== */


const couponButton =
document.getElementById("applyCoupon");



if(couponButton){


couponButton.addEventListener(
"click",
()=>{


    const code =
    document.getElementById("couponCode")
    .value
    .trim()
    .toUpperCase();



    if(code === "WELCOME100"){


        couponApplied = true;


        discountAmount = 100;


        showToast(
        "🎉 ₹100 Discount Applied"
        );


    }


    else if(code === "FREEDELIVERY"){


        couponApplied = true;


        discountAmount = 49;


        showToast(
        "🚚 Free Delivery Applied"
        );


    }


    else{


        showToast(
        "❌ Invalid Coupon"
        );


    }



    updateCartTotal();



});


}



/* ==========================
      TOAST MESSAGE
========================== */


function showToast(message){


    const toast =
    document.createElement("div");


    toast.innerHTML =
    message;


    toast.style.position =
    "fixed";


    toast.style.right =
    "25px";


    toast.style.bottom =
    "25px";


    toast.style.background =
    "#ff5722";


    toast.style.color =
    "#fff";


    toast.style.padding =
    "15px 25px";


    toast.style.borderRadius =
    "12px";


    toast.style.fontWeight =
    "600";


    toast.style.zIndex =
    "9999";


    document.body.appendChild(toast);



    setTimeout(()=>{


        toast.remove();


    },2500);



}


/* ==========================
      INITIAL LOAD
========================== */


updateCartTotal();


console.log(
"StreetFoodHub Cart Part 1 Loaded 🚀"
);
/* ==========================================
   StreetFoodHub - Cart JavaScript
   Part 2
========================================== */


/* ==========================
      ADD RECOMMENDED FOOD
========================== */

const addButtons =
document.querySelectorAll(".add-btn");


addButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const card =
        button.closest(".food-card");


        const name =
        card.querySelector("h3")
        .innerText;


        const price =
        parseInt(
            card.querySelector("span")
            .innerText
            .replace("₹","")
        );



        const newItem = {

            name:name,

            price:price,

            quantity:1,

            total:price

        };



        let savedCart =
        JSON.parse(
        localStorage.getItem("streetFoodCart")
        ) || [];



        savedCart.push(newItem);



        localStorage.setItem(

            "streetFoodCart",

            JSON.stringify(savedCart)

        );



        showToast(
        "🍕 "+name+" Added to Cart"
        );



        setTimeout(()=>{

            location.reload();

        },700);



    });


});



/* ==========================
      CHECKOUT BUTTON
========================== */


const checkoutButton =
document.getElementById("checkoutBtn");



if(checkoutButton){


checkoutButton.addEventListener(
"click",
()=>{


    let total =
    document.getElementById("grandTotal")
    .innerText;



    if(total === "₹0"){


        showToast(
        "🛒 Cart is Empty"
        );


        return;


    }



    showToast(
    "💳 Redirecting to Checkout..."
    );



    setTimeout(()=>{


        window.location.href =
        "checkout.html";


    },1000);



});


}



/* ==========================
      BACK TO TOP
========================== */


const topButton =
document.getElementById("backToTop");



window.addEventListener(
"scroll",
()=>{


    if(!topButton)
    return;



    if(window.scrollY > 400){


        topButton.style.display =
        "block";


    }

    else{


        topButton.style.display =
        "none";


    }



});



if(topButton){


topButton.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});


}



/* ==========================
      SAVE CART STATE
========================== */


function saveCurrentCart(){


    let currentCart=[];



    document.querySelectorAll(".cart-item")
    .forEach(item=>{


        let name =
        item.querySelector("h3")
        .innerText;



        let price =
        parseInt(

        item.querySelector(".item-details span")
        .innerText
        .replace("₹","")

        );



        let quantity =
        parseInt(

        item.querySelector(".quantity span")
        .innerText

        );



        currentCart.push({

            name:name,

            price:price,

            quantity:quantity,

            total:price*quantity

        });



    });



    localStorage.setItem(

        "streetFoodCart",

        JSON.stringify(currentCart)

    );


}



/* Save whenever quantity changes */

document.addEventListener(
"click",
(e)=>{


    if(
    e.target.classList.contains("plus") ||
    e.target.classList.contains("minus") ||
    e.target.classList.contains("remove")
    ){

        setTimeout(()=>{

            saveCurrentCart();

        },500);

    }


});



/* ==========================
      PAGE LOAD EFFECT
========================== */


window.addEventListener(
"load",
()=>{


    document.body.style.opacity="1";


    console.log(
    "Cart restored successfully"
    );


});



/* ==========================
      DELIVERY MESSAGE
========================== */


function deliveryMessage(){


    let subtotalText =
    subtotalElement.innerText;


    let amount =
    parseInt(
    subtotalText.replace("₹","")
    );



    if(amount < 499){


        showToast(
        "🚚 Add more items for FREE delivery"
        );


    }


}



setTimeout(()=>{


    deliveryMessage();


},1500);



/* ==========================
      CART PAGE READY
========================== */


console.log(
"StreetFoodHub Cart Part 2 Loaded ✅"
);
/* ==========================================
   StreetFoodHub - Cart JavaScript
   Part 3
========================================== */


/* ==========================
      RESTORE CART DATA
========================== */

function restoreCartData(){

    const savedCart =
    JSON.parse(
        localStorage.getItem("streetFoodCart")
    );


    if(!savedCart || savedCart.length === 0){

        console.log("No saved cart");

        return;

    }


    console.log(
        "Restored Items:",
        savedCart
    );

}


/* Load saved cart */

restoreCartData();



/* ==========================
      ORDER CONFIRMATION
========================== */

function orderSuccess(){


    const popup =
    document.createElement("div");


    popup.className =
    "order-popup";


    popup.innerHTML = `

        <div class="popup-box">

            <i class="fa-solid fa-circle-check"></i>

            <h2>
                Order Placed Successfully!
            </h2>

            <p>
                Your delicious food is being prepared 🍔
            </p>

            <button id="closePopup">
                Continue Shopping
            </button>

        </div>

    `;



    document.body.appendChild(popup);



    document
    .getElementById("closePopup")
    .onclick = ()=>{

        popup.remove();

    };


}



/* ==========================
      ADD POPUP STYLE
========================== */


const popupStyle =
document.createElement("style");


popupStyle.innerHTML = `


.order-popup{

position:fixed;

inset:0;

background:rgba(0,0,0,.5);

display:flex;

justify-content:center;

align-items:center;

z-index:99999;

}



.popup-box{

background:white;

padding:40px;

border-radius:25px;

text-align:center;

animation:popup .4s ease;

}



.popup-box i{

font-size:60px;

color:#16a34a;

}



.popup-box button{

margin-top:20px;

padding:12px 25px;

border:none;

border-radius:12px;

background:#ff5722;

color:white;

cursor:pointer;

font-weight:600;

}



@keyframes popup{


from{

transform:scale(.5);

opacity:0;

}


to{

transform:scale(1);

opacity:1;

}


}


`;


document.head.appendChild(popupStyle);



/* ==========================
      DOUBLE CLICK CLEAR CART
========================== */


const logo =
document.querySelector(".logo");


if(logo){


logo.addEventListener(
"dblclick",
()=>{


    localStorage.removeItem(
    "streetFoodCart"
    );


    showToast(
    "🗑 Cart Reset"
    );


});


}



/* ==========================
      MOBILE TOUCH EFFECT
========================== */


document
.querySelectorAll(".food-card,.cart-item")
.forEach(card=>{


card.addEventListener(
"touchstart",
()=>{


    card.style.transform =
    "scale(.97)";


});


card.addEventListener(
"touchend",
()=>{


    card.style.transform =
    "";


});


});



/* ==========================
      SECURITY CHECK
========================== */


function validateCheckout(){


    const total =
    document
    .getElementById("grandTotal")
    ?.innerText;



    if(!total){

        return false;

    }



    if(total === "₹0"){


        showToast(
        "Your cart is empty"
        );


        return false;

    }



    return true;


}



/* ==========================
      FINAL CHECKOUT UPDATE
========================== */


if(checkoutButton){


checkoutButton.onclick = ()=>{


    if(validateCheckout()){


        showToast(
        "Preparing your order..."
        );



        setTimeout(()=>{


            orderSuccess();


        },1200);



    }


};


}



/* ==========================
      NETWORK STYLE LOADER
========================== */


window.addEventListener(
"beforeunload",
()=>{


    saveCurrentCart();


});



/* ==========================
      FINAL MESSAGE
========================== */


console.log(`
================================
 StreetFoodHub Cart Completed 🚀

 ✔ Cart System
 ✔ Coupon System
 ✔ Local Storage
 ✔ Checkout Validation
 ✔ Animations
 ✔ Responsive Support

================================
`);