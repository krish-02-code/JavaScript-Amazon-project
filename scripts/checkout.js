import { renderOrderSummary } from './checkout/orderSumarry.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckOuHeader } from './checkout/checkoutHeader.js';
// import '../data/cart-class.js'          
// import '../data/backend-practice.js';   
import { loadProducts, loadProductsFetch } from '../data/products.js';
import { loadCart, loadCartFetch } from '../data/cart.js';


async function loadPage(){

    try{
        // throw'erro1';

    // await loadProductsFetch();
    // await loadCartFetch();
    await Promise.all([
    loadProductsFetch(),
    loadCartFetch()
    ])

    // const value = await new Promise((resolve,reject) => {
    //     // throw 'error2'
    //     // loadCart(() => {
    //     //     // reject('error3')
    //     //     resolve('value3');
    //     // });

    // })
    }catch(error){
    console.log('unexpcted error .Please try agian later 2');
    }

    renderCheckOuHeader();
    renderOrderSummary();
    renderPaymentSummary();
    return 'value2';
}


loadPage();








// Promise.all([
//     // new Promise((resolve) => {
//     //     console.log('start promise');
//     //     loadProducts(() => {
//     //         console.log('finished loading')
//     //         resolve('value1');
//     //     });
//     // }),
//     loadProductsFetch(),
//     new Promise((resolve) => {
//         loadCart(() => {
//             resolve();
//         });
//     })
// ]).then((values)=>{
//     console.log(values)
//     renderCheckOuHeader();
//     renderOrderSummary();
//     renderPaymentSummary();
// });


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

