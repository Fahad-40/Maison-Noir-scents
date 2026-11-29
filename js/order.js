import { getCart } from "./cart.js";
import { getCurrentUser } from "./authShared.js";

let orders = JSON.parse(localStorage.getItem("orders")) || [];
let emptyOrders = document.querySelector(".js-empty-orders")
let ordersList = document.querySelector(".js-orders-list")
let authNotice = document.querySelector(".js-auth-notice");

function saveOrders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function getOrders() {
  return orders;
}
let user = getCurrentUser();

if (!user) {
    authNotice.classList.remove("hidden");
    ordersList.classList.add("hidden");
    // ProgressIndicator.classList.add("hidden");
    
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

export function placeOrder(userId, items, totals, address) {
  const order = {
    id: "MN-" + Date.now(),
    userId: userId,
    date: new Date().toISOString(),
    status: "Confirmed",
    items: items.map((item) => ({ ...item })),
    subtotal: totals.subtotal,
    tax: totals.tax,
    shipping: totals.shipping,
    total: totals.total,
    address: address,
  };

  orders.push(order);
  saveOrders();
  return order;
}