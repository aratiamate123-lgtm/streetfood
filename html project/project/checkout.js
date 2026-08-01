/* ==========================================
   StreetFoodHub - Checkout JavaScript
   Part 1
========================================== */


/* ==========================
        DOM ELEMENTS
========================== */


const placeOrderBtn =
document.getElementById("placeOrder");


const successPopup =
document.getElementById("successPopup");


const continueBtn =
document.getElementById("continueBtn");



/* ==========================
        GENERATE ORDER ID
========================== */


function generateOrderID(){

    const randomNumber =
    Math.floor(
        10000 + Math.random()*90000
    );


    return "SFH" + randomNumber;

}



/* ==========================
        CHECK ADDRESS
========================== */


function checkAddress(){


    const address =
    document.querySelector(
    'input[name="address"]:checked'
    );


    if(!address){


        showToast(
        "📍 Please select delivery address"
        );


        return false;


    }


    return true;


}




/* ==========================
        CHECK PAYMENT
========================== */


function checkPayment(){


    const payment =
    document.querySelector(
    'input[name="payment"]:checked'
    );



    if(!payment){


        showToast(
        "💳 Select payment method"
        );


        return false;


    }


    return true;


}




/* ==========================
        CUSTOMER VALIDATION
========================== */


function validateCustomer(){


    const name =
    document
    .getElementById("customerName")
    .value.trim();



    const mobile =
    document
    .getElementById("mobileNumber")
    .value.trim();



    if(name.length < 3){


        showToast(
        "Enter valid name"
        );


        return false;


    }



    if(
    mobile.length !== 10 ||
    isNaN(mobile)
    ){


        showToast(
        "Enter valid mobile number"
        );


        return false;


    }


    return true;


}




/* ==========================
        SAVE ORDER
========================== */


function saveOrder(){



    const orderID =
    generateOrderID();



    const order = {


        orderID:orderID,


        customer:

        document
        .getElementById("customerName")
        .value,



        mobile:

        document
        .getElementById("mobileNumber")
        .value,



        address:

        document
        .querySelector(
        'input[name="address"]:checked'
        )
        .parentElement
        .innerText,



        payment:

        document
        .querySelector(
        'input[name="payment"]:checked'
        )
        .parentElement
        .innerText,



        amount:

        document
        .getElementById("checkoutTotal")
        .innerText,



        date:

        new Date()
        .toLocaleString()



    };




    localStorage.setItem(

        "streetFoodOrder",

        JSON.stringify(order)

    );



    return orderID;


}





/* ==========================
        SHOW SUCCESS POPUP
========================== */


function showOrderSuccess(orderID){



    if(!successPopup)

    return;



    successPopup.style.display =
    "flex";



    const orderDetails =
    document.querySelectorAll(
    ".order-details strong"
    );



    if(orderDetails.length >= 2){


        orderDetails[0]
        .innerText =
        "#" + orderID;



        orderDetails[1]
        .innerText =
        "25-30 Minutes";


    }



}





/* ==========================
        PLACE ORDER
========================== */


if(placeOrderBtn){


placeOrderBtn.addEventListener(
"click",
()=>{


    if(!checkAddress())

    return;



    if(!checkPayment())

    return;



    if(!validateCustomer())

    return;




    const orderID =
    saveOrder();




    showToast(
    "🎉 Order Confirmed"
    );



    setTimeout(()=>{


        showOrderSuccess(
        orderID
        );



    },700);



});


}





/* ==========================
        CONTINUE SHOPPING
========================== */


if(continueBtn){


continueBtn.addEventListener(
"click",
()=>{


    window.location.href =
    "restaurants.html";


});


}




/* ==========================
        TOAST MESSAGE
========================== */


function showToast(message){



    const toast =
    document.createElement("div");



    toast.innerText =
    message;



    toast.style.position =
    "fixed";



    toast.style.bottom =
    "25px";



    toast.style.right =
    "25px";



    toast.style.padding =
    "15px 25px";



    toast.style.background =
    "#ff5722";



    toast.style.color =
    "white";



    toast.style.borderRadius =
    "12px";



    toast.style.fontWeight =
    "600";



    toast.style.zIndex =
    "99999";



    document.body.appendChild(toast);



    setTimeout(()=>{


        toast.remove();


    },2500);



}





console.log(
"StreetFoodHub Checkout Part 1 Loaded 🚀"
);
/* ==========================================
   StreetFoodHub - Checkout JavaScript
   Part 2
========================================== */


/* ==========================
      LOAD CART ITEMS
========================== */


function loadCheckoutCart(){


    const cart =
    JSON.parse(
        localStorage.getItem("streetFoodCart")
    ) || [];



    console.log(
        "Checkout Cart:",
        cart
    );



    return cart;


}



const checkoutCart =
loadCheckoutCart();





/* ==========================
      CALCULATE TOTAL
========================== */


function calculateCheckoutTotal(){


    let subtotal = 0;



    checkoutCart.forEach(item=>{


        subtotal +=
        item.price *
        item.quantity;


    });



    let delivery =
    subtotal >= 499
    ? 0
    : 49;



    let gst =
    subtotal * 0.05;



    let total =
    subtotal +
    delivery +
    gst;



    const totalElement =
    document.getElementById(
        "checkoutTotal"
    );



    if(totalElement){


        totalElement.innerText =
        "₹" + Math.round(total);


    }



    return total;


}



calculateCheckoutTotal();





/* ==========================
      CLEAR CART AFTER ORDER
========================== */


function clearCartAfterOrder(){


    localStorage.removeItem(
        "streetFoodCart"
    );


    console.log(
        "Cart cleared after order"
    );


}





/* ==========================
      ORDER HISTORY
========================== */


function saveOrderHistory(){


    const currentOrder =

    JSON.parse(

        localStorage.getItem(
            "streetFoodOrder"
        )

    );



    if(!currentOrder)

    return;



    let history =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];




    history.push(
        currentOrder
    );



    localStorage.setItem(

        "orderHistory",

        JSON.stringify(history)

    );



}




/* ==========================
      DELIVERY TRACKING
========================== */


function startDeliveryTracking(){



    const status = [

        "Restaurant accepted your order 🍔",

        "Food preparation started 👨‍🍳",

        "Delivery partner assigned 🛵",

        "Order is on the way 🚀",

        "Delivered successfully 🎉"

    ];



    let index = 0;



    const tracker =

    setInterval(()=>{


        if(index < status.length){


            showToast(
                status[index]
            );


            index++;


        }

        else{


            clearInterval(tracker);


        }


    },3000);



}





/* ==========================
      UPDATE ORDER SUCCESS
========================== */


const originalSaveOrder =
saveOrder;



saveOrder = function(){


    const id =
    originalSaveOrder();



    setTimeout(()=>{


        saveOrderHistory();


        clearCartAfterOrder();


        startDeliveryTracking();



    },1000);



    return id;


};





/* ==========================
      BACK TO TOP
========================== */


const backButton =
document.getElementById(
"backTop"
);



window.addEventListener(
"scroll",
()=>{


    if(!backButton)

    return;



    if(window.scrollY > 400){


        backButton.style.display =
        "block";


    }

    else{


        backButton.style.display =
        "none";


    }



});





if(backButton){


backButton.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});


}





/* ==========================
      PAGE LOAD ANIMATION
========================== */


window.addEventListener(
"load",
()=>{


    document.body.style.opacity =
    "1";



    console.log(
    "Checkout page ready ✅"
    );


});





console.log(
"StreetFoodHub Checkout Part 2 Loaded 🚀"
);
/* ==========================================
   StreetFoodHub - Checkout JavaScript
   Part 3
========================================== */


/* ==========================
      ORDER TRACKING DATA
========================== */


function createTrackingData(){


    const order =

    JSON.parse(

        localStorage.getItem(
            "streetFoodOrder"
        )

    );



    if(!order)

    return;



    const tracking = {


        orderID:
        order.orderID,


        status:
        "Order Confirmed",


        steps:[

            {
                title:"Order Confirmed",
                completed:true
            },

            {
                title:"Restaurant Preparing",
                completed:false
            },

            {
                title:"Delivery Partner Assigned",
                completed:false
            },

            {
                title:"Out For Delivery",
                completed:false
            },

            {
                title:"Delivered",
                completed:false
            }

        ]

    };



    localStorage.setItem(

        "orderTracking",

        JSON.stringify(tracking)

    );


}



createTrackingData();





/* ==========================
      ACCOUNT ORDER HISTORY
========================== */


function updateAccountOrders(){


    const history =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    console.log(
        "Total Orders:",
        history.length
    );


}



updateAccountOrders();





/* ==========================
      RATING SYSTEM
========================== */


function saveRestaurantRating(
rating
){



    let ratings =

    JSON.parse(

        localStorage.getItem(
            "restaurantRatings"
        )

    ) || [];




    ratings.push({

        rating:rating,

        date:
        new Date()
        .toLocaleDateString()

    });



    localStorage.setItem(

        "restaurantRatings",

        JSON.stringify(ratings)

    );



    showToast(
        "⭐ Thanks for rating us!"
    );


}





/* ==========================
      STAR BUTTON SUPPORT
========================== */


document
.querySelectorAll(".star")
.forEach(star=>{


    star.addEventListener(
    "click",
    ()=>{


        const value =
        star.dataset.value;



        saveRestaurantRating(
            value
        );



    });


});





/* ==========================
      NOTIFICATION SYSTEM
========================== */


function sendNotification(message){


    let notifications =

    JSON.parse(

        localStorage.getItem(
            "notifications"
        )

    ) || [];



    notifications.push({

        message:message,

        time:
        new Date()
        .toLocaleTimeString()

    });



    localStorage.setItem(

        "notifications",

        JSON.stringify(notifications)

    );


}




sendNotification(
"Your StreetFoodHub order was placed successfully 🎉"
);





/* ==========================
      ONLINE PAYMENT SIMULATION
========================== */


function processPayment(){


    const paymentMethod =

    document
    .querySelector(
    'input[name="payment"]:checked'
    );



    if(!paymentMethod)

    return false;



    const method =
    paymentMethod
    .parentElement
    .innerText;



    if(
    method.includes("UPI") ||
    method.includes("Card")
    ){


        showToast(
        "🔐 Processing Secure Payment..."
        );



        return true;


    }



    return true;


}





/* ==========================
      FINAL APP INITIALIZATION
========================== */


function initializeCheckout(){


    console.log(`

    =================================

       StreetFoodHub Checkout Ready 🚀

       ✔ Order Validation
       ✔ Payment System
       ✔ Order History
       ✔ Tracking System
       ✔ Notifications
       ✔ Rating System

    =================================

    `);


}



initializeCheckout();