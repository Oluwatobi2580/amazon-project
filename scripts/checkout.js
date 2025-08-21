import { cart } from '../data/cart.js';
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/cart-class.js';
import '../data/backend-practice.js';

let totalItems = 0;
cart.forEach((cartItem) => {
  totalItems += cartItem.quantity;
});
document.querySelector('.return-to-home-link').textContent =
  `${totalItems} item${totalItems !== 1 ? 's' : ''}`;

renderOrderSummary();
renderPaymentSummary();