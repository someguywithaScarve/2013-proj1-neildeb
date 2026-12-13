import { useState } from "react";
import type { ClothingProduct } from "../data/data";
import type { CartItem } from "../types/appTypes";

export default function useCart(products: ClothingProduct[]) {
  //temp inventory affected by customer
  const [inventory, setInventory] = useState<ClothingProduct[]>(products);
  //customer's cart
  const [cart, setCart] = useState<CartItem[]>([]);
  //tracks products received with functions of useProducts
  const [previousProducts, setPreviousProducts] = useState(products);

  if (products !== previousProducts) {
      setPreviousProducts(products); 
      setInventory(products.map((product) => ({
        ...product,
        itemQuantity: 0,
        }))
      );
      setCart([]);
  }
  // local, to adjust selected quantity of product OUTSIDE from declared const
  function handleChangeQuantity(productID: number, amount: number) {
    setInventory((prevInventory) =>
      prevInventory.map((product) => {
        const newQuantity = product.itemQuantity + amount;

        return product.id === productID && newQuantity >= 0 && newQuantity <= product.quantity ?{
          ...product,
          itemQuantity: newQuantity 
        } : product;
      })
    );
  }
  // add to cart
  function handleAddToCart(cartItem: CartItem) {
      const product = inventory.find(
          (item) => item.id === cartItem.product.id,
        );
      if (!product) return;
      if (cartItem.checkoutQuantity <= 0 || cartItem.checkoutQuantity > product.quantity) return;
      
      setCart((prevCart) => {
        const existingItem = prevCart.find((item) =>
        item.product.id === cartItem.product.id
        );
        if (existingItem) {
          return prevCart.map((item) =>
            item.product.id === cartItem.product.id
              ? {
                  ...item,
                  checkoutQuantity:
                    item.checkoutQuantity + cartItem.checkoutQuantity,
                }
              : item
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
            itemQuantity: 0
          };
        })
      );
  }
  //remove from cart
  function handleRemoveFromCart(productID: number) {
    const cartItemToRemove = cart.find((item) => 
      item.product.id === productID);
    if (!cartItemToRemove) return;

    setCart((prevCart) =>
      prevCart.filter((item) => 
        item.product.id !== productID
      )
    );
    setInventory((prevInventory) =>
      prevInventory.map((product) => {
        if (product.id !== productID) return product;
        return {
          ...product,
          quantity: product.quantity + cartItemToRemove.checkoutQuantity,
          itemQuantity: 0,
        };
      }),
    );
  }
  //empty cart
  function handleEmptyCheckout() {
    setInventory(
      products.map((product) => ({
        ...product,
        itemQuantity: 0,
      }))
    );

    setCart([]);
  }
  //cart total cost
  const checkoutTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.checkoutQuantity,
    0
  );

  return {
    inventory,
    cart,
    checkoutTotal,
    handleChangeQuantity,
    handleAddToCart,
    handleRemoveFromCart,
    handleEmptyCheckout,
  }
 } 