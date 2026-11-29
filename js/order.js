let orders = JSON.parse(localStorage.getItem("orders")) || [];
let emptyOrders = document.querySelector(".js-empty-orders")

function saveOrders() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function getOrders() {
  return orders;
}

checkOrders();

function checkOrders() {
    let orderslength = getOrders();
    emptyOrders.classList.remove("hidden");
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