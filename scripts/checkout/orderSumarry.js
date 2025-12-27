import { cart, deleteFromCart, updateQuantity, updateDeliveryOption } from '../../data/cart.js'
import { product, getProduct } from '../../data/products.js';
import { formatCurrency, } from '../utils/money.js';
import { calculateCartQuantity } from '../utils/updatecartQuantity.js';
import { hello } from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOption.js'
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckOuHeader } from './checkoutHeader.js';

// // hello();
// const day1 = dayjs();
// console.log(day1.add(1,'month').format('<MMMM><MM>'));
// console.log(day1.subtract(1,'month').format('dddd,MMMM D'));

// function isWeekend(day1){

// }


// const deliverydate = today.add(7, 'days');
// console.log(deliverydate.format('dddd,MMMM D'));

export function renderOrderSummary() {
  let cartSummaryHTML = '';
  let match;

  renderCheckOuHeader();

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct = getProduct(productId);

    match = matchingProduct;
    const deliveryOptionId = cartItem.deliveryOptionsId;

    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const today = dayjs();

    const deliverydate = today.add(deliveryOption.deliveryDays, 'days');

    const dateString = deliverydate.format('dddd,MMMM D');


    cartSummaryHTML += `<div class="cart-item-container js-cart-item-container
    js-cart-items-container-${matchingProduct.id}">
                  <div class="delivery-date">
                    Delivery date: ${dateString}
                  </div>

                  <div class="cart-item-details-grid">
                    <img class="product-image" src="${matchingProduct.image}">

                    <div class="cart-item-details">
                      <div class="product-name js-product-name-${matchingProduct.id}">
                        ${matchingProduct.name}
                      </div>
                      <div class="product-price js-product-price-${matchingProduct.id}">
                       ${matchingProduct.getPrice()}
                      </div>
                      <div class="product-quantity js-product-quality-${matchingProduct.id}">
                        <span class="js-display-Quantity-x">
                          Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                        </span>
                        <span class="update-quantity-link link-primary " data-product-update-id="${matchingProduct.id}">
                        Update
                        </span>
                        <input class="quantity-input js-quantity-input-${matchingProduct.id}">
                        <span class="save-qauntity-link link-primary " data-save-link="${matchingProduct.id}" >Save</span>
                        <span class="delete-quantity-link link-primary js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                          Delete
                        </span>
                      </div>
                    </div>

                    <div class="delivery-options">  
                      <div class="delivery-options-title">
                        Choose a delivery option:
                      </div>
                      ${deliveryOptionsHTMl(matchingProduct, cartItem)}
                    </div>
                  </div>
                </div>  
                  `
  });



  function deliveryOptionsHTMl(matchingProduct, cartItem) {
    let html = '';
    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();

      const deliverydate = today.add(deliveryOption.deliveryDays, 'days');

      const dateString = deliverydate.format('dddd,MMMM D');


      const price = deliveryOption.priceCents === 0 ? 'FREE' : `$${formatCurrency(deliveryOption.priceCents)} -`;
      const isChecked = deliveryOption.id === cartItem.deliveryOptionsId;

      html += `
                      <div class="delivery-option js-delivery-option
                      js-delivery-option-${matchingProduct.id}-${deliveryOption.id}" 
                      data-product-id="${matchingProduct.id}"
                      data-delivery-option-id = "${deliveryOption.id}">
                        <input type="radio"
                          ${isChecked ? 'checked' : ''}
                          class="delivery-option-input 
                           js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}"
                          name="delivery-option-${matchingProduct.id}">
                        <div>
                          <div class="delivery-option-date">
                            ${dateString}
                          </div>
                          <div class="delivery-option-price">
                            ${price} Shipping
                          </div>
                        </div>
                        </div>
      `
    })
    return html;
  }


  document.querySelector('.order-summary').innerHTML = cartSummaryHTML;


  // function updateCartQuantity() {

  //   let totalQuantity = calculateCartQuantity(cart);

  //   const check = document.querySelector('.js-checkout');

  //   check.innerHTML = '';
  //   check.innerHTML = `${totalQuantity} items`


  //   const cartQ = document.querySelector('.js-cart-quantity');

  //   if (cartQ) {
  //     cartQ.innerHTML = totalQuantity;
  //   }
  // }

  // updateCartQuantity();
  renderCheckOuHeader();

  document.querySelectorAll('.delete-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      deleteFromCart(productId);

      const container = document.querySelector(`.js-cart-items-container-${productId}`);

      // container.remove();

      renderOrderSummary();
      renderPaymentSummary();
      renderCheckOuHeader();
    });
  })

  document.querySelectorAll('.update-quantity-link').forEach((Update) => {
    Update.addEventListener('click', () => {
      
      const productId = Update.dataset.productUpdateId;
      
      const container = document.querySelector(`.js-cart-items-container-${productId}`);

      container.classList.add('is-editing-quantity');

    })
  });

  document.querySelectorAll('.save-qauntity-link').forEach((Save) => {
     const productId = Save.dataset.saveLink;
     

    Save.addEventListener('click', () => {
     const val = Number(document.querySelector(`.js-quantity-input-${productId}`).value);
      const cls = document.querySelector(`.js-cart-items-container-${productId}`);
      cls.classList.remove('is-editing-quantity');
         updateQuantity(productId, val);
      const cartLabel = document.querySelector(`js-quantity-label-${productId}`);
      cart.innerHTML = val;
    

       renderOrderSummary();
      renderCheckOuHeader();
      renderPaymentSummary();
    })
 
  });

  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;

      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
    });
  })
}
