import { addToCart, cart, loadFromStorage, deleteFromCart,updateDeliveryOption } from "../../data/cart.js";
import { deliveryOptions } from "../../data/deliveryOption.js";

describe('test suite : addToCart', () => {
    beforeEach(() => {
        spyOn(localStorage, 'setItem');
    })

    it('Adds an exixting product into the cart', () => {
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: `e43638ce-6aa0-4b85-b27f-e1d07eb678c6`,
                quantity: 1,
                deliveryOptionsId: '1'
            }]);
        });

        loadFromStorage();
        const productId = `e43638ce-6aa0-4b85-b27f-e1d07eb678c6`;
        addToCart(productId);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(2);


        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 1,
            deliveryOptionsId: '1'
        }]));


    });


    it('Add the new product to the cart', () => {
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });

        loadFromStorage();
        const productId = `e43638ce-6aa0-4b85-b27f-e1d07eb678c6`;
        addToCart(productId);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 1,
            deliveryOptionsId: '1'
        }]))

        expect(cart[0].productId).toEqual(productId);
        expect(cart[0].quantity).toEqual(1);

    })
})

describe('test suite : removeFromCart()', () => {
    beforeEach(() => {
        spyOn(localStorage, 'setItem');
    })

    it('remove the productId that is in the cart', () => {
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 1,
                deliveryOptionsId: '1'
            }])
        })

        loadFromStorage();

        deleteFromCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(0);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([]));
    })

    it('does nothing if product is not int the cart', () => {
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 1,
                deliveryOptionsId: '1'
            }])
        })

        loadFromStorage();
        deleteFromCart('does-not-exits');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart[0].quantity).toEqual(1);
         expect(localStorage.setItem).toHaveBeenCalledTimes(1);
          expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionsId: '1'
    }]));
    })
})

describe('test suite : updateDeliveryOption ',()=>{
    beforeEach(()=>{
        spyOn(localStorage,'setItem');
    })
    it('updates the delivery option',()=>{
       spyOn(localStorage,'getItem').and.callFake(()=>{
        return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionsId: '1'
      }]);
       });
       loadFromStorage();
       updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6','3');
       expect(cart.length).toEqual(1);
       expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
       expect(cart[0].quantity).toEqual(1);
       expect(cart[0].deliveryOptionsId).toEqual('3');
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify([{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 1,
      deliveryOptionsId: '3'
    }]));
    })

     it('does noting if product does not exist',()=>{
        spyOn(localStorage,'getItem').and.callFake(()=>{
            return JSON.stringify([{
                productId :  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                 quantity: 1,
                 deliveryOptionsId: '1'
            }])
        })

        updateDeliveryOption('does-not-exists','3');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    })

    it('does noting if delivery option does not exist',()=>{
        spyOn(localStorage,'getItem').and.callFake(()=>{
            return JSON.stringify([{
                productId :  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                 quantity: 1,
                 deliveryOptionsId: '1'
            }])
        })

        updateDeliveryOption('e43638ce-6aa0-4b85-b27f-e1d07eb678c6','7');
        expect(cart.length).toEqual(1);
        expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(localStorage.setItem).toHaveBeenCalledTimes(0);
    })
})