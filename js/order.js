import { getCart } from "./cart.js";
import { getCurrentUser } from "./authShared.js";


let emptyOrders = document.querySelector(".js-empty-orders")
let ordersList = document.querySelector(".js-orders-list")
let authNotice = document.querySelector(".js-auth-notice");

let user = getCurrentUser();

if (!user) {
    authNotice.classList.remove("hidden");
    ordersList.classList.add("hidden");
    
}
else {
    authNotice.classList.add("hidden");
    ordersList.classList.remove("hidden");
    checkOrders();
}

function checkOrders() {
    let orderslength = getCart().length;
    if (orderslength === 0) {
        ordersList.classList.add("hidden")
        emptyOrders.classList.remove("hidden");
    }
}
