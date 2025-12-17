export const cart = [];

export function addToCart(productId){
  let matchingitem;
        cart.forEach((cartItem) => {
            if (cartItem.productId === productId) {
                matchingitem = cartItem;
            }
        });

        if (matchingitem) {
            matchingitem.quantity++;
        } else {
            cart.push({
                productId: productId,
                quantity: 1
            });
        }
}