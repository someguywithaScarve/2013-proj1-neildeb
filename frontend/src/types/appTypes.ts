import type { ChangeEvent, SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";
import type { CartItem } from "./CartItem";

export interface ClothingItemCardProps {
  product: ClothingProduct;
  handleChangeQuantity: (productID: number, amount: number) => void;
  handleAddToCart: (cartItem: CartItem) => void;
  handleOnDelete: (id: number) => void;
  handleOnEdit: (id: number) => void;
}
export interface ClothingItemsContainerProps {
  inventory: ClothingProduct[];
  handleChangeQuantity: (productID: number, amount: number) => void;
  handleAddToCart: (cartItem: CartItem) => void;
  handleOnDelete: (id: number) => void;
  handleOnEdit: (id: number) => void;
}
export interface CheckoutCardProps {
  cartItem: CartItem;
  handleRemoveFromCart: (productID: number) => void;
}
export interface CheckoutContainerProps {
  cart: CartItem[];
  handleRemoveFromCart: (productID: number) => void;
  handleEmptyCheckout: () => void;
}

export interface FormComponentProps {
  clothesArticle: ClothingProduct;
  responseMessage: string;
  handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  handleOnChange: (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
}

export interface CartItem {
    product: ClothingProduct;
    checkoutQuantity: number;
}