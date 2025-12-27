import { orders } from "../data/orders.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { product, getProduct, loadProductsFetch } from "../data/products.js";
import { getDeliveryOption } from "../data/deliveryOption.js";
import formatCurrency from "./utils/money.js";
import { addToCart, cart } from "../data/cart.js";

async function loadPage() {
    await loadProductsFetch();
    console.log('orders before submiting to page', orders);

    let html = '';

    orders.forEach((order) => {
        const Stringtime = dayjs(order.orderTime).format('MMMM D');

        html +=
            `<div class="order-container">
            <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${Stringtime}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.id}}</div>
            </div>
          </div>
           
           <div class="order-details-grid js-order-detail-grid">
            ${loadAllProducts(order)}
            </div>
        </div>
            `
    })

    function loadAllProducts(order) {
        let html = '';

        order.products.forEach((productDetails) => {

            const product = getProduct(productDetails.productId);

            html += `
       <div class="product-image-container">
              <img src="${product.image
                }">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${product.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${dayjs(productDetails.estimatedDeliveryTime).format('MMMM D')}
              </div>
              <div class="product-quantity">
                Quantity: ${productDetails.quantity}
              </div>
              <button class="buy-again-button button-primary js-buy-again-button"  data-product-id="${product.id}">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${order.id}&productId=${product.id}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>`
        });
        return html;
    }

    document.querySelector('.js-orders-grid').innerHTML = html;

    document.querySelectorAll('.js-buy-again-button').forEach((buy)=>{
    buy.addEventListener('click',()=>{
       const id = buy.dataset.productId;
       addToCart(id);
       totalcartQuantity();

       buy.innerHTML = 'Added';
       setTimeout(()=>{
        buy.innerHTML = `
         <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>`
       },1000)
    });
});
}

function totalcartQuantity() {
    let total = 0;
    cart.forEach((product) => {
        total += product.quantity;
    })
    document.querySelector('.js-cart-quantity').innerHTML = total;
}

loadPage();
totalcartQuantity();