import { getOrder } from "../data/orders.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { calculateCartQuantity } from "./utils/updatecartQuantity.js";
import { cart } from "../data/cart.js";

loadPage();

async function loadPage() {
    await loadProductsFetch();


    const url = new URL(window.location.href)
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');

    const order = getOrder(orderId);
    const product = getProduct(productId);

    const productDetails = '';
    order.products.forEach((product) => {
        if (product.id == productId) {
            productDetails = product;
        }
    })

    const currTime = dayjs();
    const orderTime = dayjs(order.orderTime);
    const deliveryTime = dayjs(productDetails.estimatedDeliveryTime);

    const progress = (currTime - orderTime) / (deliveryTime - orderTime) * 100;
    console.log(progress);

    const html = ` <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>

      <div class="delivery-date">
        Arriving on  ${dayjs(productDetails.estimatedDeliveryTime).format('dddd,MMMM D')}
      </div>

      <div class="product-info">
        ${product.name}
      </div>

      <div class="product-info">
        Quantity: ${productDetails.quantity}
      </div>

      <img class="product-image" src="${product.image}">

      <div class="progress-labels-container">
        <div class="progress-label ${progress < 50 ? 'current-status':''}">
          Preparing
        </div>
        <div class="progress-label ${progress < 100 ? 'current-status':''}">
          Shipped
        </div>
        <div class="progress-label ${progress >= 100 ? 'current-status':''}">
          Delivered
        </div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar" style="width:${progress}%;"></div>
      </div>`

    
    document.querySelector('.js-order-tracking').innerHTML = html;

    document.querySelector('.js-cart-quantity').innerHTML = calculateCartQuantity(cart);
}