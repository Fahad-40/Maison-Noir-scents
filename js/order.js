import { getCurrentUser } from "./authShared.js";
import { getOrders } from "./sharedOrder.js";
import { addToCart } from "./cart.js";
import { updateCartBadge } from "./script.js";
import { showToast } from "./toast.js";

let emptyOrders = document.querySelector(".js-empty-orders")
let ordersList = document.querySelector(".js-orders-list")
let authNotice = document.querySelector(".js-auth-notice");
let ordersListContainer = document.querySelector(".js-orders-list");

let user = getCurrentUser();
const userOrders = getUserOrders();


console.log("user order", userOrders);
function getUserOrders() {
  if (!user) {
    authNotice.classList.remove("hidden");
    ordersList.classList.add("hidden");

  }
  else {
    authNotice.classList.add("hidden");
    ordersList.classList.remove("hidden");
    checkOrders();
    return getOrders()
      .filter(order => order.userId === user.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

  }

}
renderOrders(userOrders);
function checkOrders() {
  let orderslength = getOrders().length;
  if (orderslength === 0) {
    ordersList.classList.add("hidden")
    emptyOrders.classList.remove("hidden");
  }
}

function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

function renderOrders(orders) {

  ordersListContainer.innerHTML = "";

  ordersListContainer.innerHTML = orders.map((order) => `
  
        <!-- Sample Order Card 1 -->
    <article class="js-order-card w-full bg-surface-container-lowest dark:bg-[#161619] border border-outline-variant/40 dark:border-zinc-800 transition-colors" data-order-id="${order.id}">
  <!-- Order Header Bar -->
  <div class="p-4 sm:px-6 sm:py-4 bg-surface-container-low/70 dark:bg-zinc-900/60 border-b border-outline-variant/30 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
      <div>
        <span class="block text-[10px] font-medium uppercase tracking-widest text-on-surface-variant dark:text-zinc-400">Order Reference</span>
        <span class="js-order-id text-xs font-semibold uppercase tracking-widest text-primary dark:text-white">${order.id}</span>
      </div>

      <div>
        <span class="block text-[10px] font-medium uppercase tracking-widest text-on-surface-variant dark:text-zinc-400">Date Placed</span>
        <span class="js-order-date text-xs text-on-surface dark:text-zinc-200">${formatDate(order.date)}</span>
      </div>

      <div>
        <span class="block text-[10px] font-medium uppercase tracking-widest text-on-surface-variant dark:text-zinc-400">Status</span>
        <span class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-secondary dark:text-secondary-fixed-dim">
          <span class="w-1.5 h-1.5 rounded-full bg-secondary dark:bg-secondary-fixed-dim"></span>
          Confirmed
        </span>
      </div>
    </div>

    <div class="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/20 dark:border-zinc-800">
      <div class="sm:text-right">
        <span class="block text-[10px] font-medium uppercase tracking-widest text-on-surface-variant dark:text-zinc-400">Order Total</span>
        <span class="js-order-total font-serif text-lg font-medium text-primary dark:text-white">$${order.total}</span>
      </div>
    </div>
  </div>

  <!-- Purchased Items List -->
  <div class="js-order-items divide-y divide-outline-variant/25 dark:divide-zinc-800 px-4 sm:px-6">
    ${order.items.map((item) => ` 
      <div class="py-4 flex items-center justify-between gap-4">
        <div class="flex items-center gap-4 min-w-0">
          <a class="w-14 h-14 sm:w-16 sm:h-16 shrink-0 overflow-hidden bg-surface-container-low dark:bg-zinc-900 border border-outline-variant/30 dark:border-zinc-800" href="product.html?id=${item.id}">
            <img alt="${item.name}" class="w-full h-full object-cover object-center" src="${item.image}">
          </a>
          <div class="min-w-0">
            <span class="text-[10px] font-medium uppercase tracking-widest text-secondary dark:text-secondary-fixed-dim block">${item.brand}</span>
            <h2 class="font-serif text-base sm:text-lg font-normal text-primary dark:text-white truncate">
              <a class="hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors" href="product.html?id=${item.id}">${item.name}</a>
            </h2>
            <div class="flex items-center gap-2.5 text-xs text-on-surface-variant dark:text-zinc-400 mt-0.5">
              <span>${item.size}</span>
              <span>•</span>
              <span>× ${item.quantity}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-4 shrink-0">
          <span class="text-sm font-medium text-primary dark:text-zinc-100">$${(item.price * item.quantity).toFixed(2)}</span>
          <button "data-id=${item.id}" "data-id=${item.size}" class="js-reorder-item hidden sm:inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-widest text-on-surface-variant dark:text-zinc-400 hover:text-secondary dark:hover:text-secondary-fixed-dim transition-colors" data-id="${item.id}" data-size="${item.size}" type="button">
            <span class="material-symbols-outlined text-[15px]">refresh</span>
            <span>Reorder</span>
          </button>
        </div>
      </div>
    `).join("")}
  </div>

  <!-- Discreet Delivery & Action Footer Bar -->
  <div class="w-full px-4 sm:px-6 py-3 bg-surface/50 dark:bg-zinc-900/30 border-t border-outline-variant/25 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-on-surface-variant dark:text-zinc-400">
    <div class="flex items-center gap-2 flex-1 min-w-0">
      <span class="material-symbols-outlined text-[15px] text-secondary dark:text-secondary-fixed-dim shrink-0">location_on</span>
      <span class="truncate">Dispatched to: ${order.address.address}</span>
    </div>
    <button "data-id=${order.id}" class="js-replenish-order shrink-0 text-[11px] font-medium uppercase tracking-widest text-primary dark:text-zinc-200 hover:text-secondary dark:hover:text-secondary-fixed-dim inline-flex items-center gap-1.5 self-start sm:self-auto transition-colors" type="button">
      <span>Replenish Order</span>
      <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
    </button>
  </div>
</article>

  
  `).join("");

}

ordersListContainer.addEventListener("click", (e) => {

  const reorderBtn = e.target.closest(".js-reorder-item");
  const replenishBtn = e.target.closest(".js-replenish-order");

  if (reorderBtn) {
    addToCart(reorderBtn.dataset.id, reorderBtn.dataset.size)
    updateCartBadge();
    showToast("Item Reorded Successfully! Go to your Shopping Bag.")
  }

  if (replenishBtn) {
    let order = userOrders.find(order => order.id === replenishBtn.dataset.id)
    order.items.forEach((item) => {
      addToCart(item.productId, item.size);
    });
    updateCartBadge();
    showToast("Item Replenished Successfully! Go to your Shopping Bag.")
    // order = userOrders me find (id === replenishBtn.dataset.orderId)
    // order.items.forEach: addToCart(item.productId, item.size)
  }

  // dono ke baad: updateCartBadge() aur showToast(...)
});