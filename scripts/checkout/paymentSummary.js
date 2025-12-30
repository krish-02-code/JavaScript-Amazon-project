import { addOrder } from '../../data/orders.js';
import { cart,resetCart } from '../../data/cart.js'
import { getProduct, product } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryOption.js';
import { formatCurrency } from '../utils/money.js';
import { calculateCartQuantity } from '../utils/updatecartQuantity.js';

export function renderPaymentSummary() {
  let totalPrice = 0;
  let shippingCost = 0;
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    totalPrice += product.priceCents * cartItem.quantity;

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionsId);
    shippingCost += deliveryOption.priceCents;

  });

  const totalBeforeTaxCents = totalPrice + shippingCost;
  const tax = totalBeforeTaxCents * 0.1;

  const totalCents = totalBeforeTaxCents + tax;

  const cartQuantity = calculateCartQuantity(cart);
  console.log(cartQuantity);
  const payMentSummaryHTML = `
         <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cartQuantity}):</div>
            <div class="payment-summary-money">$${formatCurrency(totalPrice)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money js-payment-summary-shipping">$${formatCurrency(shippingCost)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(tax)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money js-payment-sumarry-total">${formatCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary js-place-order">
            Place your order
          </button>
`
  document.querySelector('.js-payment-summary').innerHTML = payMentSummaryHTML;

  document.querySelector(`.js-place-order`)
    .addEventListener('click', async () => {
      try {
        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-type': 'application/json'
          },
          body: JSON.stringify({
            cart: cart
          })
        });
        const order = await response.json(); // to get response its also an promise 
        addOrder(order);
      } catch (error) {
         console.log('Unexpected error , try again later ');
      }

      resetCart();
      
      window.location.href = 'orders.html';
    });
}
