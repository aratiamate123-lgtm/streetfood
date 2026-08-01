/* ==========================================
   StreetFoodHub - Admin Dashboard JS
   Part 1
========================================== */


/* ==========================
      ADMIN AUTH CHECK
========================== */


const adminSession =

localStorage.getItem(
    "adminLogin"
);



function checkAdmin(){


    if(!adminSession){


        alert(
        "Admin login required"
        );


        window.location.href =
        "login.html";


        return false;


    }


    return true;


}



checkAdmin();







/* ==========================
      FOOD DATABASE
========================== */


let foodItems =

JSON.parse(

    localStorage.getItem(
        "foodItems"
    )

) || [];






/* ==========================
      ADD FOOD ITEM
========================== */


const addFoodButton =

document.getElementById(
"addFood"
);



if(addFoodButton){


addFoodButton.addEventListener(
"click",
()=>{


    const name =

    document.getElementById(
        "foodName"
    )
    .value
    .trim();



    const price =

    document.getElementById(
        "foodPrice"
    )
    .value
    .trim();



    const image =

    document.getElementById(
        "foodImage"
    )
    .value
    .trim();





    if(
    !name ||
    !price ||
    !image
    ){


        showAdminMessage(
        "⚠️ Fill all food details"
        );


        return;


    }





    const food = {


        id:
        Date.now(),


        name:name,


        price:Number(price),


        image:image,


        category:
        "Popular"



    };




    foodItems.push(
        food
    );



    saveFoodItems();



    displayFoodItems();




    document.getElementById(
        "foodName"
    ).value="";



    document.getElementById(
        "foodPrice"
    ).value="";



    document.getElementById(
        "foodImage"
    ).value="";



    showAdminMessage(

    "🍔 Food item added"

    );



});


}






/* ==========================
      SAVE FOOD ITEMS
========================== */


function saveFoodItems(){


    localStorage.setItem(

        "foodItems",

        JSON.stringify(
            foodItems
        )

    );


}







/* ==========================
      DISPLAY FOOD MENU
========================== */


function displayFoodItems(){



    const container =

    document.getElementById(
        "foodList"
    );



    if(!container)

    return;



    container.innerHTML="";



    if(foodItems.length===0){


        container.innerHTML=`

        <p>
        No food items added yet 🍽️
        </p>

        `;


        return;


    }





    foodItems.forEach(
    food=>{


        const card =

        document.createElement(
            "div"
        );



        card.className =
        "food-card";



        card.innerHTML = `


        <img src="${food.image}">


        <div class="food-card-content">


        <h3>
        ${food.name}
        </h3>


        <p class="food-price">

        ₹${food.price}

        </p>


        <div class="food-actions">


        <button class="edit-btn"
        onclick="editFood(${food.id})">

        Edit

        </button>



        <button class="delete-btn"
        onclick="deleteFood(${food.id})">

        Delete

        </button>


        </div>


        </div>


        `;



        container.appendChild(
            card
        );


    });



}



displayFoodItems();







/* ==========================
      DELETE FOOD
========================== */


function deleteFood(id){



    foodItems =

    foodItems.filter(

        item =>
        item.id !== id

    );



    saveFoodItems();


    displayFoodItems();



    showAdminMessage(

    "🗑️ Food removed"

    );


}






/* ==========================
      EDIT FOOD
========================== */


function editFood(id){



    const food =

    foodItems.find(

        item =>
        item.id === id

    );



    if(food){



        const newName =

        prompt(

        "Update food name",

        food.name

        );



        const newPrice =

        prompt(

        "Update price",

        food.price

        );



        if(newName && newPrice){


            food.name =
            newName;


            food.price =
            Number(newPrice);



            saveFoodItems();


            displayFoodItems();



            showAdminMessage(

            "✏️ Food updated"

            );


        }


    }



}





/* ==========================
      ADMIN MESSAGE
========================== */


function showAdminMessage(message){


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



    box.style.background =
    "#ff5722";



    box.style.color =
    "white";



    box.style.padding =
    "15px 25px";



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
"StreetFoodHub Admin Dashboard Part 1 Loaded 🚀"
);
/* ==========================================
   StreetFoodHub - Admin Dashboard JS
   Part 3 Final
========================================== */


/* ==========================
      SALES ANALYTICS DATA
========================== */


function generateSalesAnalytics(){


    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    let dailySales = [

        0,0,0,0,0,0,0

    ];



    orders.forEach(order=>{


        let amount =

        Number(
            order.amount || 0
        );



        let day =

        new Date(
            order.date
        )
        .getDay();



        dailySales[day] += amount;



    });



    console.log(

    "Weekly Sales:",

    dailySales

    );



    updateChart(
        dailySales
    );


}



generateSalesAnalytics();







/* ==========================
      UPDATE SALES CHART
========================== */


function updateChart(data){



    const bars =

    document.querySelectorAll(
        ".bar"
    );



    if(!bars.length)

    return;



    const max =

    Math.max(...data,100);



    bars.forEach(
    (bar,index)=>{


        let height =

        (data[index] /
        max) * 100;



        if(height < 20){

            height = 20;

        }



        bar.style.height =

        height + "%";



        bar.title =

        "Sales ₹" +
        data[index];


    });



}







/* ==========================
      TOP SELLING ITEMS
========================== */


function topSellingFood(){



    const orders =

    JSON.parse(

        localStorage.getItem(
            "orderHistory"
        )

    ) || [];



    let foodCount = {};



    orders.forEach(order=>{


        if(order.items){


            order.items.forEach(
            food=>{


                if(
                foodCount[food.name]
                ){


                    foodCount[food.name]++;


                }

                else{


                    foodCount[food.name]=1;


                }


            });


        }



    });





    let popularFood =

    Object.entries(
        foodCount
    )
    .sort(
        (a,b)=>
        b[1]-a[1]
    )
    .slice(0,5);



    console.log(

    "Top Selling Food:",

    popularFood

    );



}



topSellingFood();







/* ==========================
      CUSTOMER STATISTICS
========================== */


function customerStatistics(){



    const users =

    JSON.parse(

        localStorage.getItem(
            "streetFoodUsers"
        )

    ) || [];



    const statistics = {


        totalCustomers:
        users.length,


        activeCustomers:
        users.filter(
            user=>
            user.active
        ).length


    };



    console.log(

    "Customer Statistics:",

    statistics

    );



}



customerStatistics();







/* ==========================
      ADMIN DARK MODE
========================== */


function createAdminDarkMode(){



    const button =

    document.createElement(
        "button"
    );



    button.innerHTML =
    "🌙";



    button.className =
    "admin-dark-toggle";



    document.body.appendChild(
        button
    );



    button.addEventListener(
    "click",
    ()=>{


        document.body.classList.toggle(
            "dark-mode"
        );



    });



}



createAdminDarkMode();







/* ==========================
      SECURITY CHECK
========================== */


function adminSecurity(){



    const loginTime =

    localStorage.getItem(
        "adminLoginTime"
    );



    if(!loginTime)

    return;



    const sessionAge =

    Date.now() -
    loginTime;



    // 12 hour admin session

    if(
    sessionAge >
    43200000
    ){


        localStorage.removeItem(
            "adminLogin"
        );


        localStorage.removeItem(
            "adminLoginTime"
        );



        alert(
        "Admin session expired"
        );



        window.location.href =
        "login.html";


    }



}



adminSecurity();







/* ==========================
      EXPORT SALES REPORT
========================== */


function exportSalesReport(){



    const report = {


        date:

        new Date()
        .toLocaleDateString(),


        orders:

        adminOrders.length,


        revenue:

        document
        .getElementById(
            "totalRevenue"
        )
        ?.innerText


    };





    const file =

    new Blob(

        [
            JSON.stringify(
                report,
                null,
                2
            )
        ],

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
    "StreetFoodHub-Sales-Report.json";



    link.click();



    showAdminMessage(

    "📊 Sales report exported"

    );


}







/* ==========================
      FINAL INITIALIZATION
========================== */


window.addEventListener(
"load",
()=>{


console.log(`

=================================

 StreetFoodHub Admin Dashboard

 ✔ Food Management
 ✔ Order Management
 ✔ Revenue Analytics
 ✔ Customer Tracking
 ✔ Sales Reports
 ✔ Security System

 Admin Panel Ready 🚀

=================================

`);


});



console.log(
"StreetFoodHub Admin Dashboard Part 3 Completed 🎉"
);