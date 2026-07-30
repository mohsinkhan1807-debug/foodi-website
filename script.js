let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = 0;

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");


// ================= CART UPDATE =================

function updateCart(){

    cartItems.innerHTML = "";

    if(cart.length === 0){

        cartItems.innerHTML = "<p>No items added.</p>";
        totalPrice.innerHTML = "0";
        cartCount.innerHTML = "0";

        localStorage.setItem("cart", JSON.stringify(cart));
        return;
    }


    let total = 0;


    cart.forEach(function(item){

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

        <h4>${item.name}</h4>

        <div class="cart-controls">

        <button class="minus">-</button>

        <span>${item.quantity}</span>

        <button class="plus">+</button>

        <button class="remove">🗑</button>

        </div>

        <p>₹${item.price * item.quantity}</p>

        `;


        cartItems.appendChild(div);


        total += item.price * item.quantity;



        div.querySelector(".plus").addEventListener("click",function(){

            item.quantity++;
            updateCart();

        });


        div.querySelector(".minus").addEventListener("click",function(){

            item.quantity--;

            if(item.quantity <= 0){

                cart = cart.filter(function(i){
                    return i.name !== item.name;
                });

                resetButton(item.name);

            }

            updateCart();

        });



        div.querySelector(".remove").addEventListener("click",function(){

            cart = cart.filter(function(i){
                return i.name !== item.name;
            });


            resetButton(item.name);
const notification = document.getElementById("notification");

    notification.innerHTML = "❌ Item removed from cart";
    notification.classList.add("show");
    notification.style.background = "red";

    setTimeout(function(){
        notification.classList.remove("show");
        notification.style.background = "green";
    },2000);
 updateCart();

    

});



    });


    totalPrice.innerHTML = total;
    cartCount.innerHTML = cart.length;


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ================= RESET BUTTON =================

function resetButton(name){

    document.querySelectorAll(".order-btn").forEach(function(btn){

        if(btn.dataset.name === name){

            btn.dataset.added="false";
            btn.innerHTML="Order Now";
            btn.style.backgroundColor="orange";

        }

    });

}


// ================= ADD TO CART =================


document.querySelectorAll(".order-btn").forEach(function(button){


button.dataset.added="false";


let saved = cart.find(function(item){

    return item.name === button.dataset.name;

});


if(saved){

    button.dataset.added="true";
    button.innerHTML="✔ Added";
    button.style.backgroundColor="green";

}



button.addEventListener("click",function(){
let name = button.dataset.name;

let price = Number(button.dataset.price);



let item = cart.find(function(i){

    return i.name === name;
resetButton(name);

    const notification = document.getElementById("notification");

    notification.innerHTML = "❌ Item removed from cart";
    notification.classList.add("show");
    notification.style.background = "red";

    setTimeout(function(){
        notification.classList.remove("show");
        notification.style.background = "";
    },2000);




}
);

if(item){

    cart = cart.filter(function(i){
        return i.name !== name;
    });

    resetButton(name);

    const notification = document.getElementById("notification");

    notification.innerHTML = "❌ Item removed from cart";
    notification.classList.add("show");
    notification.style.background = "red";

    setTimeout(function(){
        notification.classList.remove("show");
        notification.style.background = "";
    },2000);




}else{


    cart.push({

        name:name,
        price:price,
        quantity:1

    });


    button.dataset.added="true";
    button.innerHTML="✔ Added";
    button.style.backgroundColor="green";

    console.log("button clicked");
const notification = document.getElementById("notification");

notification.innerHTML = "✅ Item added to cart";

notification.classList.add("show");

setTimeout(function(){
    notification.classList.remove("show");
},2000);

}



updateCart();




});


});


updateCart();
const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");

if(cartBtn && cartSidebar){

    cartBtn.addEventListener("click", function(e){
        e.preventDefault();
        cartSidebar.classList.add("active");
    });

}

if(closeCart && cartSidebar){

    closeCart.addEventListener("click", function(){
        cartSidebar.classList.remove("active");
    });

}

// ================= FILTER =================


const filterButtons = document.querySelectorAll(".filter-btn");


filterButtons.forEach(function(button){


button.addEventListener("click",function(){


filterButtons.forEach(function(btn){

    btn.classList.remove("active");

});


button.classList.add("active");


let category = button.dataset.filter;



document.querySelectorAll(".menu-card").forEach(function(card){


if(category==="all" || card.dataset.category===category){

    card.style.display="";

}else{

    card.style.display="none";

}


});


});


});




// ================= FAVOURITE =================


let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];


document.querySelectorAll(".favorite")
.forEach(function(heart){


let name = heart.dataset.name;


if(favorites.includes(name)){

    heart.innerHTML="❤️";

}



heart.addEventListener("click",function(){


if(favorites.includes(name)){


favorites = favorites.filter(function(item){

return item!==name;

});


heart.innerHTML="🤍";


}else{


favorites.push(name);

heart.innerHTML="❤️";


}



localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);


});


});




// ================= COUPON =================


const applyCoupon =
document.getElementById("apply-coupon");


const couponInput =
document.getElementById("coupon");


const discountText =
document.getElementById("discount-text");



if(applyCoupon){


applyCoupon.addEventListener("click",function(){


let code =
couponInput.value.trim().toUpperCase();



let total =
cart.reduce(function(sum,item){

return sum + item.price*item.quantity;

},0);



if(code==="SAVE20"){


discount = total*0.20;


discountText.innerHTML =
"Discount : ₹"+discount.toFixed(0);


alert("🎉 Coupon Applied");


}else{


discount=0;


discountText.innerHTML =
"Discount : ₹0";


alert("❌ Invalid Coupon");


}


});


}

const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModal = document.getElementById("close-modal");
const placeOrder = document.getElementById("place-order");


if(checkoutBtn){

checkoutBtn.addEventListener("click",function(){

    if(cart.length===0){

        alert("Your cart is empty!");
        return;

    }

    checkoutModal.style.display="block";

});

}



if(closeModal){

closeModal.addEventListener("click",function(){

    checkoutModal.style.display="none";

});

}



if(placeOrder){

placeOrder.addEventListener("click",function(){


let name =
document.getElementById("customer-name").value.trim();


let address =
document.getElementById("customer-address").value.trim();


let phone =
document.getElementById("customer-phone").value.trim();



if(name==="" || address==="" || phone===""){

alert("Please fill all details");
return;

}



let total =
cart.reduce(function(sum,item){

return sum + item.price*item.quantity;

},0);



let finalAmount = total - discount;


alert(
"🎉 Thank you "+name+
"\n\nOrder placed successfully!"+
"\n\nFinal Amount : ₹"+finalAmount
);



cart=[];

updateCart();


document.querySelectorAll(".order-btn").forEach(function(btn){

btn.dataset.added="false";
btn.innerHTML="Order Now";
btn.style.backgroundColor="orange";

});


checkoutModal.style.display="none";


});

}



// ================= DARK MODE =================


const themeToggle =
document.getElementById("theme-toggle");


if(themeToggle){


if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark-mode");

themeToggle.innerHTML="☀️";

}



themeToggle.addEventListener("click",function(){


document.body.classList.toggle("dark-mode");


if(document.body.classList.contains("dark-mode")){

localStorage.setItem("theme","dark");

themeToggle.innerHTML="☀️";


}else{


localStorage.setItem("theme","light");

themeToggle.innerHTML="🌙";


}


});


}

const searchBox = document.getElementById("search");

searchBox.addEventListener("input", function(){

    let value = this.value.toLowerCase().trim();

    let found = false;

    document.querySelectorAll(".menu-card").forEach(function(card){

        let name = card.querySelector("h3").innerText.toLowerCase();

        if(name.includes(value)){

            card.style.display = "block";
            found = true;

        }else{

            card.style.display = "none";

        }

    });


    // Search karte hi Menu section par scroll
    if(value !== "" && found){

        document.getElementById("Menu").scrollIntoView({
            behavior:"smooth"
        });

    }


});
function sendWhatsApp() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let text =
`Hello Foodi's Restaurant,

Name: ${name}
Email: ${email}

Message:
${message}`;

    let url = "https://wa.me/918556955123?text=" + encodeURIComponent(text);

    window.open(url, "_blank");
}
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("preloader").style.display = "none";
    }, 1500);
});

window.onload=function(){
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top:0,
        behavior: "smooth"
    });
});
}

window.addEventListener("scroll", function () {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let scrollPercent = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =
        scrollPercent + "%";
});