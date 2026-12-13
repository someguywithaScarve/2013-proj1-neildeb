import type { ChangeEvent, SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";

export type CardMode = "public" | "admin" | "customer";

export interface CartItem {
    product: ClothingProduct;
    checkoutQuantity: number;
}

export interface ClothingItemCardProps {
  product: ClothingProduct;
  mode: CardMode;

  handleChangeQuantity?: (productID: number, amount: number) => void;
  handleAddToCart?: (cartItem: CartItem) => void;
  handleOnDelete?: (id: number) => void;
  handleOnEdit?: (id: number) => void;
}
export interface ClothingItemsContainerProps {
  inventory: ClothingProduct[];
  mode: CardMode;

  handleChangeQuantity?: (productID: number, amount: number) => void;
  handleAddToCart?: (cartItem: CartItem) => void;
  handleOnDelete?: (id: number) => void;
  handleOnEdit?: (id: number) => void;
}
export interface CheckoutCardProps {
  cartItem: CartItem;
  handleRemoveFromCart: (productID: number) => void;
}
export interface CheckoutContainerProps {
  cart: CartItem[];
  checkoutTotal: number;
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

