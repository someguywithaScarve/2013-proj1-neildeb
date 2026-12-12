import { useState } from "react";
import type { ClothingProduct } from "../data/data";
import type { ItemQuantity, CheckoutItem } from "../types/authTypes"

export default function useCart(products: ClothingProduct[]) {
    function createQuantities() {
        return products.map(product => ({
            id: product.id, userQuantity: 0,
            remainQuantity: product.quantity
        }));
    }
    const [itemsQuantity, setItemsQuantity] = useState<ItemsQuantity[]>(() => createQuantities());
    const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
    const [previousProducts, setPreviousProducts] = useState(products);
    if (products !== previousProducts) {
        setPreviousProducts(products);
        setItemsQuantity(createQuantities());
    }

    function handleAddToCart(cartItem: CartItem) {
        if (cartItem.checkoutQuantity <= 0) return;
        setCart((prevCart) => {
          const existingItem = prevCart.find(
            (item) => item.product.id === cartItem.product.id,
          );
          if (existingItem) {
            return prevCart.map((item) =>
              item.product.id === cartItem.product.id
                ? {
                    ...item,
                    checkoutQuantity:
                      item.checkoutQuantity + cartItem.checkoutQuantity,
                  }
                : item,
            );
          }
          return [...prevCart, cartItem];
        });
        setInventory((prevInventory) =>
          prevInventory.map((product) => {
            if (product.id !== cartItem.product.id) return product;
            return {
              ...product,
              quantity: product.quantity - cartItem.checkoutQuantity,
              itemQuantity: 0,
            };
          }),
        );
      }
    
      function handleRemoveFromCart(productID: number) {
        const cartItemToRemove = cart.find((item) => item.product.id === productID);
        if (!cartItemToRemove) return;
        setCart((prevCart) =>
          prevCart.filter((item) => item.product.id !== productID),
        );
        setInventory((prevInventory) =>
          prevInventory.map((product) => {
            if (product.id !== productID) return product;
            return {
              ...product,
              quantity: product.quantity + cartItemToRemove.checkoutQuantity,
            };
          }),
        );
      }
    
      function handleEmptyCheckout() {
        setItemsQuantity(createQuantities());
        setCheckoutItems([]);
      }

      return {
        itemsQuantity,
        checkoutItems,
        checkoutTotal,
        handleAddToCart,
        handleRemoveFromCart,
        handleEmptyCheckout,

      }
 } 