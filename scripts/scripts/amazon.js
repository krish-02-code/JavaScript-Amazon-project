// const product = [
//     {
//     image : 'images/products/athletic-cotton-socks-6-pairs.jpg',
//     name : 'Black and Gray Athletic Cotton Socks - 6 Pairs',
//     rating : {
//      stars : 4.5,
//      count  :87
//     },
//     price: 1090
// },{
//     image : 'images/products/intermediate-composite-basketball.jpg',
//     name : 'Intermediate Size Basketball',
//     rating : {
//      stars : 4,
//      count :127
//     },
//     price: 2095
// },
// {
//     image : 'images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg',
//     name : ' Adults Plain Cotton T-Shirt - 2 Pack',
//     rating : {
//      stars:4.5,
//      count :56
//     },
//     price: 799
// },{
//     image:'images/products/black-2-slot-toaster.jpg',
//     name : '2 Slot Toaster - Black',
//     rating : {
//         stars : 5,
//         count  : 2197
//     },
//     price:1899
// }];

import { cart, addToCart } from '../data/cart.js';
import { product, loadProducts, loadProductsFetch } from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import { calculateCartQuantity } from './utils/updatecartQuantity.js';

let productHTML = '';

loadProducts(renderProductsGrid);
await loadProductsFetch();
function renderProductsGrid(){

    const url = new URL(window.location.href);
    const search = url.searchParams.get('search');
    
    let filterproducts = product;
    
    if(search){
      filterproducts = product.filter((product)=>{
        const newsearch = search.toLowerCase(); 
        return product.name.includes(newsearch) || product.keywords.includes(newsearch);
      })
    }

    filterproducts.forEach((product) => {
    
    productHTML += ` <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
           ${product.name};
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="${product.getStarUrl()}">
            <div class="product-rating-count link-primary">
             ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class = "js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
          
          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id = "${product.id}">
            Add to Cart
          </button>
        </div>`;

  });


  document.querySelector('.js-products-grid').innerHTML = productHTML


  function updateCartQuantity() {
    let totalQuantity = calculateCartQuantity(cart);

    document.querySelector('.js-cart-quantity').innerHTML = totalQuantity;
  }

  let alreadyrunning;
  document.querySelectorAll('.js-add-to-cart-button').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;

      addToCart(productId);
      updateCartQuantity();

      const adddMessage = document.querySelector(`.js-added-to-cart-${productId}`);

      adddMessage.classList.add('added-to-cart-visible');

      if (alreadyrunning) {
        clearTimeout(alreadyrunning);
      }

      alreadyrunning = setTimeout(() => {
        adddMessage.classList.remove('added-to-cart-visible');
      }, 2000);

    })
  })

  document.querySelector('.js-search-button').addEventListener('click',()=>{
  const search = document.querySelector('.js-search-bar').value;
  window.location.href = `amazon.html?search=${search}`;
  })

  document.querySelector('.js-search-bar').addEventListener('keydown',(event)=>{
    if(event.key == 'Enter'){
      const search = document.querySelector('.js-search-bar').value;
     window.location.href = `amazon.html?search=${search}`;
    };
  });
};