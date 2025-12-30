export let cart;

loadFromStorage();

export function loadFromStorage() {
    cart = JSON.parse(localStorage.getItem('cart')) || [{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionsId: '1'
    }, {
        productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionsId: '3'
    }];
}

function savetostorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
export function addToCart(productId) {
    let matchingitem;

    cart.forEach((cartItem) => {
        if (cartItem.productId === productId) {
            matchingitem = cartItem;
        }
    });

    const productQuantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
     
    let quantityQ = 1;
    if (productQuantitySelector) {
        quantityQ = Number(productQuantitySelector.value);
    }

    if (matchingitem) {
        matchingitem.quantity += quantityQ;
    }else if(!matchingitem && quantityQ>1){
        cart.push({
            productId: productId,
            quantity: quantityQ,
            deliveryOptionsId: '1'
        });
    }
     else {
        cart.push({
            productId: productId,
            quantity: 1,
            deliveryOptionsId: '1'
        });
    }
    savetostorage();
}

export function deleteFromCart(productId) {
    const newCart = [];
    cart.forEach((cartItem) => {
        if (cartItem.productId != productId) {
            newCart.push(cartItem);
        }
    })
    cart = newCart;
    savetostorage();
};


export function updateQuantity(productId, productNewQuantity) {
    cart.forEach((cart) => {
        if (cart.productId === productId) {
            cart.quantity = productNewQuantity;
        }
        savetostorage();
    })
};


export function updateDeliveryOption(productId, deliveryOptionId) {
    if (deliveryOptionId < 0 || deliveryOptionId > 3) return;

    let matchingitem;
    cart.forEach((cartItem) => {
        if (cartItem.productId === productId) {
            matchingitem = cartItem;
        }
    });

    if (!matchingitem) return;

    matchingitem.deliveryOptionsId = deliveryOptionId;

    savetostorage();
}


export function loadCart(fun) {
    const xhr = new XMLHttpRequest();

    xhr.addEventListener('load', () => {
        console.log(xhr.response);
        fun();
    });

    xhr.open('GET', 'https://supersimplebackend.dev/cart');
    xhr.send();
}

export async function loadCartFetch(){

    const response = await fetch(
        'https://supersimplebackend.dev/cart'
    )
    const text = await response.text();
    console.log(text);
    return text;
}

export function resetCart() {
    cart=[];
    savetostorage();
}