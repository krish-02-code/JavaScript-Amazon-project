import { renderOrderSummary } from './checkout/orderSumarry.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckOuHeader } from './checkout/checkoutHeader.js';
// import '../data/cart-class.js' 
// import '../data/backend-practice.js';
import { loadProducts } from '../data/products.js';
loadProducts(()=>{
renderCheckOuHeader();
renderOrderSummary();
renderPaymentSummary();
});

