/* ==========================================
   StreetFoodHub - Order Tracking JavaScript
   Part 1
========================================== */


/* ==========================
      LOAD ORDER DATA
========================== */


const savedOrder =

JSON.parse(

    localStorage.getItem(
        "streetFoodOrder"
    )

);



function loadOrderDetails(){


    if(!savedOrder){


        console.log(
        "No order found"
        );


        return;


    }



    const orderID =

    document.getElementById(
        "orderID"
    );



    if(orderID){


        orderID.innerText =

        "#" + savedOrder.orderID;


    }



    console.log(
        "Order Loaded:",
        savedOrder
    );


}



loadOrderDetails();





/* ==========================
      TRACKING STATUS SYSTEM
========================== */


const trackingSteps =

document.querySelectorAll(
".timeline-step"
);



let currentStep = 0;




function updateTracking(){



    if(currentStep >= trackingSteps.length)

    return;



    trackingSteps.forEach(
    (step,index)=>{


        if(index <= currentStep){


            step.classList.add(
                "active"
            );


        }


    });



    currentStep++;



}





/* Automatic order progress */


setInterval(()=>{


    updateTracking();



},4000);






/* ==========================
      DELIVERY PARTNER CALL
========================== */


const callButton =

document.getElementById(
"callPartner"
);



if(callButton){


callButton.addEventListener(
"click",
()=>{


    showToast(
    "📞 Calling delivery partner..."
    );



    setTimeout(()=>{


        window.location.href =
        "tel:+919876543210";



    },1000);



});


}





/* ==========================
      STAR RATING SYSTEM
========================== */


const stars =

document.querySelectorAll(
".star"
);



let selectedRating = 0;




stars.forEach(star=>{


    star.addEventListener(
    "click",
    ()=>{


        selectedRating =

        star.dataset.value;



        stars.forEach(
        item=>{


            if(
            item.dataset.value <= selectedRating
            ){


                item.classList.add(
                    "active"
                );


            }

            else{


                item.classList.remove(
                    "active"
                );


            }


        });



        showToast(

        "⭐ Rating: "
        + selectedRating
        + " Stars"

        );



    });


});






/* ==========================
      SAVE REVIEW
========================== */


const reviewButton =

document.getElementById(
"submitReview"
);



if(reviewButton){


reviewButton.addEventListener(
"click",
()=>{


    const review =

    document.getElementById(
        "review"
    )
    .value
    .trim();



    if(selectedRating === 0){


        showToast(
        "⭐ Please select rating"
        );


        return;


    }



    const reviewData = {


        rating:
        selectedRating,


        message:
        review,


        date:
        new Date()
        .toLocaleDateString()



    };




    localStorage.setItem(

        "restaurantReview",

        JSON.stringify(
            reviewData
        )

    );



    showToast(

    "🎉 Thanks for your feedback!"

    );



});


}





/* ==========================
      TOAST MESSAGE
========================== */


function showToast(message){


    const toast =

    document.createElement(
        "div"
    );



    toast.innerText =
    message;



    toast.style.position =
    "fixed";



    toast.style.bottom =
    "25px";



    toast.style.right =
    "25px";



    toast.style.background =
    "#ff5722";



    toast.style.color =
    "white";



    toast.style.padding =
    "15px 25px";



    toast.style.borderRadius =
    "15px";



    toast.style.fontWeight =
    "600";



    toast.style.zIndex =
    "99999";



    document.body.appendChild(
        toast
    );



    setTimeout(()=>{


        toast.remove();


    },2500);



}




console.log(
"StreetFoodHub Order Tracking Part 1 Loaded 🚚"
);
/* ==========================================
   StreetFoodHub - Order Tracking JavaScript
   Part 2
========================================== */


/* ==========================
      REAL TIME STATUS UPDATE
========================== */


const orderStatuses = [

    {
        title:"Order Confirmed",
        message:"Restaurant accepted your order 🍔"
    },

    {
        title:"Preparing Food",
        message:"Chef is preparing your delicious food 👨‍🍳"
    },

    {
        title:"Delivery Partner Assigned",
        message:"Your delivery partner is on the way 🛵"
    },

    {
        title:"Out For Delivery",
        message:"Your food is reaching you soon 🚚"
    },

    {
        title:"Delivered",
        message:"Enjoy your meal 🎉"
    }

];



let statusIndex = 0;



function updateLiveStatus(){


    if(statusIndex >= orderStatuses.length){

        return;

    }



    const currentStatus =
    orderStatuses[statusIndex];



    showToast(
        currentStatus.message
    );



    localStorage.setItem(

        "currentOrderStatus",

        JSON.stringify(
            currentStatus
        )

    );



    statusIndex++;


}



setInterval(()=>{


    updateLiveStatus();


},5000);






/* ==========================
      ORDER NOTIFICATION
========================== */


function saveNotification(message){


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

        JSON.stringify(
            notifications
        )

    );



}




saveNotification(

"🚚 Your order tracking has started"

);







/* ==========================
      DELIVERY LOCATION
========================== */


function simulateDeliveryLocation(){


    const locations = [

        "Restaurant Kitchen 🍽️",

        "Picked up by Rider 🛵",

        "Near your location 📍",

        "Arriving Soon 🚀"

    ];



    let locationIndex = 0;



    setInterval(()=>{


        if(
        locationIndex <
        locations.length
        ){



            showToast(

            "📍 "
            + locations[locationIndex]

            );



            locationIndex++;


        }



    },7000);



}



simulateDeliveryLocation();






/* ==========================
      ACCOUNT ORDER HISTORY
========================== */


function loadPreviousOrders(){


    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    console.log(

        "Previous Orders:",

        orders

    );



}



loadPreviousOrders();






/* ==========================
      BACK TO TOP
========================== */


const backTop =

document.getElementById(
"backTop"
);



window.addEventListener(
"scroll",
()=>{


    if(!backTop)

    return;



    if(window.scrollY > 400){


        backTop.style.display =
        "block";


    }

    else{


        backTop.style.display =
        "none";


    }



});





if(backTop){


backTop.addEventListener(
"click",
()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });



});


}





/* ==========================
      PAGE LOAD EFFECT
========================== */


window.addEventListener(
"load",
()=>{


    document.body.style.opacity =
    "1";



    console.log(

    "Order Tracking System Active 🚀"

    );


});






console.log(
"StreetFoodHub Order Tracking Part 2 Loaded ✅"
);
/* ==========================================
   StreetFoodHub - Order Tracking JavaScript
   Part 3 Final
========================================== */


/* ==========================
      ORDER PROGRESS BAR
========================== */


function createProgressBar(){


    const progressContainer =
    document.createElement("div");


    progressContainer.className =
    "order-progress";



    progressContainer.innerHTML = `

        <h3>
            Delivery Progress
        </h3>

        <div class="progress-track">

            <div class="progress-fill"
            id="progressFill">
            </div>

        </div>


        <p id="progressText">
            20% Completed
        </p>

    `;



    const trackingCard =
    document.querySelector(
        ".tracking-card"
    );



    if(trackingCard){


        trackingCard.prepend(
            progressContainer
        );


    }



}



createProgressBar();






/* ==========================
      UPDATE PROGRESS
========================== */


let progressValue = 20;



function updateProgress(){


    if(progressValue >= 100)

    return;



    progressValue += 20;



    const progressFill =
    document.getElementById(
        "progressFill"
    );



    const progressText =
    document.getElementById(
        "progressText"
    );



    if(progressFill){


        progressFill.style.width =
        progressValue + "%";


    }



    if(progressText){


        progressText.innerText =
        progressValue +
        "% Completed";


    }



}



setInterval(

updateProgress,

5000

);






/* ==========================
      ADD MAP SIMULATION
========================== */


function deliveryMapAnimation(){



    const mapBox =
    document.createElement("div");



    mapBox.className =
    "delivery-map";



    mapBox.innerHTML = `

        <h3>
            Live Delivery Location 📍
        </h3>


        <div class="map-area">

            <div class="rider">

                🛵

            </div>

        </div>


    `;



    const partnerCard =
    document.querySelector(
        ".partner-card"
    );



    if(partnerCard){


        partnerCard.after(
            mapBox
        );


    }



}



deliveryMapAnimation();







/* ==========================
      RIDER MOVEMENT
========================== */


function moveRider(){



    const rider =
    document.querySelector(
        ".rider"
    );



    if(!rider)

    return;



    let position = 0;



    setInterval(()=>{


        position += 20;



        if(position > 80){

            position = 0;

        }



        rider.style.left =
        position + "%";



    },2000);



}



moveRider();






/* ==========================
      BROWSER STYLE ALERT
========================== */


function orderAlert(message){


    if(
    "Notification" in window
    ){


        Notification.requestPermission()
        .then(permission=>{


            if(permission === "granted"){


                new Notification(
                    "StreetFoodHub 🍔",
                    {
                        body:message
                    }
                );


            }


        });


    }


}




orderAlert(

"Your food delivery is being tracked 🚚"

);






/* ==========================
      CLEAR COMPLETED ORDER
========================== */


function clearCompletedOrder(){


    const delivered =
    localStorage.getItem(
        "currentOrderStatus"
    );



    if(
    delivered &&
    delivered.includes("Delivered")
    ){


        localStorage.removeItem(
            "streetFoodOrder"
        );


        console.log(
        "Completed order cleared"
        );


    }


}



clearCompletedOrder();






/* ==========================
      ADVANCED REVIEW SYSTEM
========================== */


function saveDetailedReview(){


    const rating =
    localStorage.getItem(
        "restaurantReview"
    );



    if(rating){


        console.log(

        "Customer Review Saved:",

        JSON.parse(rating)

        );


    }


}



saveDetailedReview();






/* ==========================
      FINAL INITIALIZATION
========================== */


console.log(`

================================

 StreetFoodHub Tracking Complete 🚀


 ✔ Order Tracking
 ✔ Live Status
 ✔ Progress Bar
 ✔ Delivery Animation
 ✔ Notifications
 ✔ Reviews
 ✔ Order Management


================================

`);