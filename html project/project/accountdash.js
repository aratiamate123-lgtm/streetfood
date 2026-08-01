/* ==========================================
   StreetFoodHub - Account Dashboard JS
   Part 1
========================================== */


/* ==========================
      CHECK LOGIN SESSION
========================== */


const currentUser =

JSON.parse(

    localStorage.getItem(
        "streetFoodUser"
    )

);



function checkUserLogin(){


    if(!currentUser){


        alert(
        "Please login first"
        );


        window.location.href =
        "login.html";


        return false;


    }


    return true;


}



checkUserLogin();






/* ==========================
      LOAD USER PROFILE
========================== */


function loadUserProfile(){



    if(!currentUser)

    return;



    const name =

    document.getElementById(
        "userName"
    );



    const email =

    document.getElementById(
        "userEmail"
    );



    if(name){


        name.innerText =

        currentUser.name ||
        "StreetFood User";


    }



    if(email){


        email.innerText =

        currentUser.email ||
        "user@example.com";


    }



}




loadUserProfile();







/* ==========================
      LOAD ORDER HISTORY
========================== */


function loadOrders(){



    const orderContainer =

    document.getElementById(
        "orderList"
    );



    if(!orderContainer)

    return;




    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];




    if(orders.length === 0){


        orderContainer.innerHTML = `

        <div class="order-card">

        <h3>
        No Orders Yet 🍔
        </h3>

        <p>
        Start ordering your favourite food.
        </p>

        </div>

        `;


        return;


    }





    orderContainer.innerHTML = "";



    orders.reverse()
    .forEach(order=>{


        const card =

        document.createElement(
            "div"
        );



        card.className =
        "order-card";



        card.innerHTML = `


        <h3>
        Order #${order.orderID}
        </h3>


        <p>
        👤 ${order.customer}
        </p>


        <p>
        💰 Amount:
        ${order.amount}
        </p>


        <p>
        📅 ${order.date}
        </p>


        <span class="order-status">

        Delivered

        </span>


        `;



        orderContainer
        .appendChild(card);



    });


}



loadOrders();






/* ==========================
      LOAD REVIEWS
========================== */


function loadReviews(){



    const reviewContainer =

    document.getElementById(
        "reviewList"
    );



    if(!reviewContainer)

    return;



    const review =

    JSON.parse(

        localStorage.getItem(
            "restaurantReview"
        )

    );



    if(!review){


        reviewContainer.innerHTML = `

        <div class="review-card">

        <p>
        No reviews submitted yet ⭐
        </p>

        </div>

        `;


        return;


    }





    reviewContainer.innerHTML = `


    <div class="review-card">


    <div class="stars">

    ${

    "⭐".repeat(review.rating)

    }

    </div>


    <p>

    ${review.message || 
    "Great food experience!"}

    </p>


    <small>

    ${review.date}

    </small>


    </div>


    `;


}



loadReviews();






/* ==========================
      EDIT PROFILE
========================== */


const editButton =

document.getElementById(
"editProfile"
);



if(editButton){


editButton.addEventListener(
"click",
()=>{


    const newName =

    prompt(

    "Enter your name",

    currentUser.name

    );



    if(newName){


        currentUser.name =
        newName;



        localStorage.setItem(

            "streetFoodUser",

            JSON.stringify(
                currentUser
            )

        );



        loadUserProfile();



    }



});


}






/* ==========================
      LOGOUT SYSTEM
========================== */


const logoutButton =

document.getElementById(
"logoutBtn"
);



if(logoutButton){


logoutButton.addEventListener(
"click",
()=>{


    localStorage.removeItem(

        "streetFoodUser"

    );



    alert(

    "Logged out successfully"

    );



    window.location.href =
    "login.html";



});


}





console.log(
"StreetFoodHub Account Dashboard Part 1 Loaded 🚀"
);
/* ==========================================
   StreetFoodHub - Account Dashboard JS
   Part 2
========================================== */


/* ==========================
      FAVOURITE RESTAURANTS
========================== */


let favourites =

JSON.parse(

    localStorage.getItem(
        "favouriteRestaurants"
    )

) || [];





function saveFavourite(name,rating,image){


    const exists =

    favourites.some(
        item =>
        item.name === name
    );



    if(!exists){


        favourites.push({

            name:name,

            rating:rating,

            image:image

        });



        localStorage.setItem(

            "favouriteRestaurants",

            JSON.stringify(
                favourites
            )

        );


        showMessage(
        "❤️ Added to favourites"
        );


    }

    else{


        favourites =

        favourites.filter(

            item =>
            item.name !== name

        );


        localStorage.setItem(

            "favouriteRestaurants",

            JSON.stringify(
                favourites
            )

        );


        showMessage(
        "💔 Removed from favourites"
        );


    }


}





/* ==========================
      DISPLAY FAVOURITES
========================== */


function loadFavouriteRestaurants(){



    const container =

    document.querySelector(
        ".restaurant-favourites"
    );



    if(!container)

    return;



    if(favourites.length===0){


        container.innerHTML = `

        <div class="fav-card">

        <h3>
        No favourites added ❤️
        </h3>


        <p>
        Save restaurants you love.
        </p>


        </div>

        `;


        return;


    }




    container.innerHTML="";



    favourites.forEach(
    restaurant=>{


        const card =

        document.createElement(
            "div"
        );



        card.className =
        "fav-card";



        card.innerHTML = `


        <img src="${restaurant.image}">


        <h3>
        ${restaurant.name}
        </h3>


        <span>
        ⭐ ${restaurant.rating}
        </span>


        `;



        container.appendChild(
            card
        );


    });



}



loadFavouriteRestaurants();






/* ==========================
      ADDRESS MANAGEMENT
========================== */


let addresses =

JSON.parse(

    localStorage.getItem(
        "savedAddresses"
    )

) || [

{

title:"Home",

address:"Bengaluru, Karnataka"

}

];





function displayAddresses(){


    const addressBox =

    document.querySelector(
        ".address-box"
    );



    if(!addressBox)

    return;



    addressBox.innerHTML = "";



    addresses.forEach(
    item=>{


        addressBox.innerHTML += `


        <div class="single-address">


        <i class="fa-solid fa-location-dot"></i>


        <p>

        <b>
        ${item.title}
        </b>

        <br>

        ${item.address}

        </p>



        <button
        onclick="removeAddress('${item.title}')">

        Remove

        </button>


        </div>


        `;


    });


}




function removeAddress(title){


    addresses =

    addresses.filter(

        item =>
        item.title !== title

    );



    localStorage.setItem(

        "savedAddresses",

        JSON.stringify(
            addresses
        )

    );


    displayAddresses();


}





displayAddresses();







/* ==========================
      WALLET SYSTEM
========================== */


let wallet =

JSON.parse(

    localStorage.getItem(
        "streetWallet"
    )

) || {


balance:500,


transactions:[

"Welcome Bonus +₹500"

]

};





function updateWallet(){


    localStorage.setItem(

        "streetWallet",

        JSON.stringify(
            wallet
        )

    );


    console.log(
    "Wallet Updated",
    wallet
    );


}



function addWalletMoney(amount){


    wallet.balance += amount;



    wallet.transactions.push(

    "Added ₹"+amount

    );



    updateWallet();



    showMessage(
    "💰 Wallet Updated"
    );


}





updateWallet();






/* ==========================
      USER STATISTICS
========================== */


function userStatistics(){


    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    const stats = {


        totalOrders:
        orders.length,


        favouriteCount:
        favourites.length,


        reviews:
        localStorage.getItem(
            "restaurantReview"
        )
        ? 1
        : 0



    };



    console.log(
    "User Statistics:",
    stats
    );



    return stats;


}



userStatistics();







/* ==========================
      NOTIFICATION DISPLAY
========================== */


function loadNotifications(){



    const notifications =

    JSON.parse(

        localStorage.getItem(
            "notifications"
        )

    ) || [];



    console.log(

    "Notifications:",

    notifications

    );


}



loadNotifications();






/* ==========================
      MESSAGE POPUP
========================== */


function showMessage(message){


    const box =

    document.createElement(
        "div"
    );



    box.innerText =
    message;



    box.style.position =
    "fixed";



    box.style.bottom =
    "25px";



    box.style.right =
    "25px";



    box.style.padding =
    "15px 25px";



    box.style.background =
    "#ff5722";



    box.style.color =
    "white";



    box.style.borderRadius =
    "15px";



    box.style.zIndex =
    "9999";



    document.body.appendChild(
        box
    );



    setTimeout(()=>{


        box.remove();


    },2500);


}





console.log(
"StreetFoodHub Account Dashboard Part 2 Loaded ✅"
);
/* ==========================================
   StreetFoodHub - Account Dashboard JS
   Part 3 Final
========================================== */


/* ==========================
      PROFILE IMAGE UPLOAD
========================== */


function createProfileUpload(){


    const profileCard =
    document.querySelector(
        ".profile-card"
    );


    if(!profileCard)

    return;



    const uploadInput =
    document.createElement(
        "input"
    );


    uploadInput.type =
    "file";


    uploadInput.accept =
    "image/*";


    uploadInput.style.display =
    "none";



    const image =
    document.querySelector(
        ".profile-img"
    );



    image.style.cursor =
    "pointer";



    image.title =
    "Click to change profile photo";



    image.addEventListener(
    "click",
    ()=>{


        uploadInput.click();


    });



    uploadInput.addEventListener(
    "change",
    ()=>{


        const file =
        uploadInput.files[0];


        if(file){


            const reader =
            new FileReader();



            reader.onload =
            function(e){


                image.src =
                e.target.result;



                localStorage.setItem(

                    "profileImage",

                    e.target.result

                );


            };



            reader.readAsDataURL(
                file
            );


        }


    });



    profileCard.appendChild(
        uploadInput
    );


}



createProfileUpload();







/* ==========================
      LOAD PROFILE IMAGE
========================== */


function loadProfileImage(){


    const savedImage =

    localStorage.getItem(
        "profileImage"
    );



    const image =

    document.querySelector(
        ".profile-img"
    );



    if(
    savedImage &&
    image
    ){


        image.src =
        savedImage;


    }


}



loadProfileImage();






/* ==========================
      REORDER FOOD
========================== */


function reorder(orderID){


    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    const order =

    orders.find(

        item =>
        item.orderID === orderID

    );



    if(order){


        showMessage(

        "🛒 Your previous order is added again"

        );



        localStorage.setItem(

            "reorderItem",

            JSON.stringify(
                order
            )

        );



        setTimeout(()=>{


            window.location.href =
            "cart.html";


        },1500);



    }



}







/* ==========================
      EXPORT ORDER HISTORY
========================== */


function exportOrders(){



    const orders =

    JSON.stringify(

        JSON.parse(

            localStorage.getItem(
                "orderHistory"
            )

        ) || [],

        null,

        2

    );



    const file =

    new Blob(

        [orders],

        {
            type:
            "application/json"
        }

    );



    const link =

    document.createElement(
        "a"
    );



    link.href =

    URL.createObjectURL(
        file
    );



    link.download =
    "StreetFoodHub-Orders.json";



    link.click();



    showMessage(
    "📦 Order history exported"
    );


}







/* ==========================
      DARK MODE
========================== */


function createDarkMode(){



    const button =

    document.createElement(
        "button"
    );



    button.innerHTML =
    "🌙";



    button.className =
    "dark-toggle";



    document.body.appendChild(
        button
    );



    const dark =
    localStorage.getItem(
        "darkMode"
    );



    if(dark==="enabled"){


        document.body.classList.add(
            "dark"
        );


    }



    button.onclick =
    ()=>{


        document.body.classList.toggle(
            "dark"
        );



        if(
        document.body.classList.contains(
            "dark"
        )){


            localStorage.setItem(
                "darkMode",
                "enabled"
            );


        }

        else{


            localStorage.removeItem(
                "darkMode"
            );


        }



    };



}



createDarkMode();







/* ==========================
      LOGIN SESSION TIMER
========================== */


function sessionMonitor(){


    const loginTime =

    localStorage.getItem(
        "loginTime"
    );



    if(!loginTime)

    return;



    const currentTime =
    Date.now();



    const sessionTime =
    currentTime -
    loginTime;



    // 24 hour session

    if(
    sessionTime >
    86400000
    ){


        localStorage.removeItem(
            "streetFoodUser"
        );



        showMessage(
        "Session expired. Login again"
        );



        setTimeout(()=>{


            window.location.href =
            "login.html";


        },2000);



    }


}



sessionMonitor();







/* ==========================
      FINAL DASHBOARD LOAD
========================== */


window.addEventListener(
"load",
()=>{


    console.log(`

    =================================

       StreetFoodHub Account Dashboard

       ✔ Profile Management
       ✔ Order History
       ✔ Favourites
       ✔ Wallet
       ✔ Reviews
       ✔ Image Upload
       ✔ Dark Mode
       ✔ Session Security

    =================================

    `);


});



console.log(
"StreetFoodHub Account Dashboard Part 3 Completed 🚀"
);