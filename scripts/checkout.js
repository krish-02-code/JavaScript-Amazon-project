import {cart,deleteFromCart,updateQuantity} from '../data/cart.js'
import { product } from '../data/products.js';
import { formatCurrency, } from './utils/money.js';
import { calculateCartQuantity } from './utils/updatecartQuantity.js';                             

let cartSummaryHTML='';
 let matchingProduct;
     updateCartQuantity();

cart.forEach((cartItem)=>{
    const productId = cartItem.productId;
    
    product.forEach((product)=>{
        if(product.id === productId){
           matchingProduct = product;
        }
    });

   cartSummaryHTML+= `<div class="cart-item-container js-cart-items-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image" src="${matchingProduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span class="js-display-Quantity-x">
                    Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary " data-product-update-id="${matchingProduct.id}">
                  Update
                  </span>
                  <input class="quantity-input">
                  <span class="save-qauntity-link link-primary"     >Save</span>
                  <span class="delete-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-${matchingProduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>  
             `
});

document.querySelector('.order-summary').innerHTML = cartSummaryHTML;


function updateCartQuantity(){
  
        let totalQuantity = calculateCartQuantity(cart);
        
        const check = document.querySelector('.js-checkout'); 
        
        check.innerHTML = '';
        check.innerHTML = `${totalQuantity} items`
         
        
        const cartQ = document.querySelector('.js-cart-quantity');

        if(cartQ){
          cartQ.innerHTML = totalQuantity;
        }
}

updateCartQuantity();


document.querySelectorAll('.delete-quantity-link').forEach((link)=>{
    link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        deleteFromCart(productId);

       const container = document.querySelector(`.js-cart-items-container-${productId}`);
    
       container.remove();
       updateCartQuantity();
    });
})

document.querySelectorAll('.update-quantity-link').forEach((Update)=>{
Update.addEventListener('click',()=>{

  document.querySelector('.cart-item-container').classList.add('is-editing-quantity')

  const productId = Update.dataset.productUpdateId;

  console.log(productId);
})
});

document.querySelectorAll('.save-qauntity-link').forEach((Save)=>{
  Save.addEventListener('click',()=>{
    const cls = document.querySelector('.cart-item-container')   
    cls.classList.remove('is-editing-quantity');
    const productId = matchingProduct.id; 

    const val = Number(document.querySelector('.quantity-input').value);

    updateQuantity(productId,val);

    const cartLabel = document.querySelector(`js-quantity-label-${matchingProduct.id}`);
    cart.innerHTML = val;

    updateCartQuantity();
  })
});

