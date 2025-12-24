class Cart {
    

    cartItems;
    #localStorageKey;

    constructor(localStorageKey) {
        this.#localStorageKey = localStorageKey;
        this.#loadFromStorage();
    }

    #loadFromStorage() {
        this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey))

        if (!this.cartItems) {
            this.cartItems = [{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 2,
                deliveryOptionsId: '1'
            }, {
                productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity: 1,
                deliveryOptionsId: '2'
            }];
        }
    };

    savetostorage() {
        localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    };

    addToCart(productId) {
        let matchingitem;

        this.cartItems.forEach((cartItem) => {
            if (cartItem.productId === productId) {
                matchingitem = cartItem;
            }
        });

        const productQuantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);

        let quantityQ = 0;
        if (productQuantitySelector) {
            quantityQ = Number(productQuantitySelector.value);
        }

        if (matchingitem) {
            matchingitem.quantity += quantityQ;
        } else {
            this.cartItems.push({
                productId: productId,
                quantity: 1,
                deliveryOptionsId: '1'
            });
        }
        this.savetostorage();
    };
    deleteFromCart(productId) {
        const newCart = [];
        this.cartItems.forEach((cartItem) => {
            if (cartItem.productId != productId) {
                newCart.push(cartItem);
            }
        })
        this.cartItems = newCart;
        this.savetostorage();
    };

    updateQuantity(productId, productNewQuantity) {
        this.cartItems.forEach((cart) => {
            if (cart.productId === productId) {
                cart.quantity = productNewQuantity;
            }
            this.savetostorage();
        })
    }

    updateDeliveryOption(productId, deliveryOptionId) {
        if (deliveryOptionId < 0 || deliveryOptionId > 3) return;

        let matchingitem;
        this.cartItems.forEach((cartItem) => {
            if (cartItem.productId === productId) {
                matchingitem = cartItem;
            }
        });

        if (!matchingitem) return;

        matchingitem.deliveryOptionsId = deliveryOptionId;

        this.savetostorage();
    }

}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart)
console.log(businessCart);