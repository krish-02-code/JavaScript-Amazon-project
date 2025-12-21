import { cart } from "../../data/cart.js";
import { calculateCartQuantity } from "../utils/updatecartQuantity.js";

export function renderCheckOuHeader(){

const Quantity = calculateCartQuantity(cart);

const headerHTML = `<div class="header-content">
        <div class="checkout-header-left-section">
          <a href="amazon.html">
            <img class="amazon-logo" src="images/amazon-logo.png">
            <img class="amazon-mobile-logo" src="images/amazon-mobile-logo.png">
            <img src="" alt="">
          </a>
        </div>

        <div class="checkout-header-middle-section">
          Checkout (<a class="return-to-home-link js-checkout"
            href="amazon.html">${Quantity} items</a>)
        </div>

        <div class="checkout-header-right-section">
          <img src="images/icons/checkout-lock-icon.png">
        </div>
      </div>`
      
    const header = document.querySelector('.js-checkout-header');
     if(header){
        header.innerHTML = headerHTML;
     }
}