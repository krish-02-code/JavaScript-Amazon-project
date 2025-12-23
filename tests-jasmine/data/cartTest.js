import { addToCart,cart,loadFromStorage } from "../../data/cart.js";
import { deliveryOptions } from "../../data/deliveryOption.js";

describe('test suite : addToCart',()=>{
   it('Adds an exixting product into the cart',()=>{
   spyOn(localStorage,'setItem') ;                  

    spyOn(localStorage,'getItem').and.callFake(()=>{
        return JSON.stringify([{
            productId :`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`,
            quantity : 1,
            deliveryOptions : '1'
        }]);
    });
        loadFromStorage();
        const productId =`e43638ce-6aa0-4b85-b27f-e1d07eb678c6`;
        addToCart(productId);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(2);
   });
    

   it('Add the new product to the cart',()=>{
    spyOn(localStorage,'setItem') ;    

    spyOn(localStorage,'getItem').and.callFake(()=>{
        return JSON.stringify([]) ;   
    });

    loadFromStorage();
    const productId = `e43638ce-6aa0-4b85-b27f-e1d07eb678c6`;
    addToCart(productId);
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual(productId);
    expect(cart[0].quantity).toEqual(1);
   })
})