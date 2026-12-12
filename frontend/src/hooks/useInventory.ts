// node packages
import { useState, useEffect, type ChangeEvent, type SubmitEvent} from "react";
import axios from "axios";

//src imports
import  useProducts  from "./useProducts";
import getAuthHeaders from "../utils/getAuthHeaders";
import type { ClothingProduct } from "../data/data";

const { products, getProductsFromDB } = useProducts();

export default function useInventory() {
    const {inventory, getProductsFromDB } = useProducts();
    const [responseMessage, setResponseMessage] = useState<string>("");
    const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "hoodie",
        size: "M",
        color: "",
        description: "",
        price: 0,
        quantity: 0,
        itemQuantity: 0,
    });

    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(clothesArticle);
    //condition if the newest article has the id 0, using POST route to create new article (data entry)
    try {
      if (clothesArticle.id !== -1) {
        await axios
          .patch(
            `http://localhost:3000/data/${clothesArticle.id}`,
            clothesArticle, getAuthHeaders()
          )
          .then((response) => setResponseMessage(response.data.message));
      } else {
        await axios
          .post("http://localhost:3000/data", clothesArticle, getAuthHeaders())
          .then((response) => setResponseMessage(response.data.message));
      }
      await getProductsFromDB();
      setClothesArticle({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "hoodie",
        size: "M",
        color: "",
        description: "",
        price: 0,
        quantity: 0,
        itemQuantity: 0,
      });
    } catch (error) {
      console.log("POST ERROR");
      console.log(error);
    }
    return;
  }

  async function handleOnDelete(id: number) {
    const productIsInCart = cart.some((cartItem) => cartItem.product.id === id);
    if (productIsInCart) {
      setResponseMessage(`Product exists in your cart. Remove before deleting`);
      return;
    }
    try {
      await axios
        .delete(`http://localhost:3000/data/${id}`, getAuthHeaders())
        .then((response) => setResponseMessage(response.data.message))
        .then(() => getProductsFromDB());
    } catch (error) {
      console.log(error);
      setResponseMessage("Product cannot be deleted");
    }
  }

  function handleOnEdit(id: number) {
    const productIsInCart = cart.some((cartItem) => cartItem.product.id === id);
    if (productIsInCart) {
      setResponseMessage(`Product exists in your cart. Remove before editing`);
      return;
    }
    const productToEdit = inventory.find((product) => product.id === id);
    if (!productToEdit) {
      setResponseMessage(`Product with ID ${id} cannot be found`);
      return;
    }
    setClothesArticle({ ...productToEdit });
    setResponseMessage("");
  }

  return { inventory, clothesArticle, responseMessage, getProductsFromDB, handleOnSubmit, handleOnDelete, handleOnEdit}
}