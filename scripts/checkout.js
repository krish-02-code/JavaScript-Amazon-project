import { renderOrderSummary } from './checkout/orderSumarry.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckOuHeader } from './checkout/checkoutHeader.js';
// import '../data/cart-class.js' 
// import '../data/backend-practice.js';
import { loadProducts,loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';

Promise.all([
    // new Promise((resolve) => {
    //     console.log('start promise');
    //     loadProducts(() => {
    //         console.log('finished loading')
    //         resolve('value1');
    //     });
    // }),
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })
]).then((values)=>{
    console.log(values)
    renderCheckOuHeader();
    renderOrderSummary();
    renderPaymentSummary();
});


// new Promise((resolve) => {
//     console.log('start promise');
//     loadProducts(() => {
//         console.log('finished loading')
//         resolve('value1');
//     });

// }).then((value) => {
//     console.log(value);
//     return new Promise((resolve) => {
//         loadCart(() => {
//             resolve();
//         });
//     });

// }).then(() => {
//     renderCheckOuHeader();
//     renderOrderSummary();
//     renderPaymentSummary();
// });


// loadProducts(() => {
//     loadCart(() => {
//         renderCheckOuHeader();
//         renderOrderSummary();
//         renderPaymentSummary();
//     });
// });

