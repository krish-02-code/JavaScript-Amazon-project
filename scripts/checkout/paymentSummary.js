
import { cart } from '../../data/cart.js'
import { getProduct, product } from '../../data/products.js';
import { getDeliveryOption } from '../../data/deliveryOption.js';
import {formatCurrency} from '../utils/money.js';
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

          <button class="place-order-button button-primary">
            Place your order
          </button>
`

document.querySelector('.js-payment-summary').innerHTML = payMentSummaryHTML;
}
