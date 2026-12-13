// node packages
import { useState, type ChangeEvent, type SubmitEvent} from "react";
import axios from "axios";

//src imports
import type { ClothingProduct } from "../data/data";
import getAuthHeaders from "../utils/getAuthHeaders";
import useProducts from "./useProducts";

export default function useInventory() {
    const { inventory, getProductsFromDB } = useProducts();
    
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

    function handleOnChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const numericFields = ["id", "price", "quantity", "itemQuantity"];

    setClothesArticle((prevArticle) => ({
      ...prevArticle,
      [name]: numericFields.includes(name) ? Number(value) : value,
    }));
  }

    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
      e.preventDefault();

      //condition that, if the newest article has the id -1, uses POST route to create new article (data entry)
      //else matches id to relevant article to PATCH
      try {
        if (clothesArticle.id !== -1) {
          const response = await axios.patch(
              `http://localhost:3000/data/${clothesArticle.id}`,
              clothesArticle, 
              getAuthHeaders()
            );
            setResponseMessage(response.data.message);
        } else {
          const newArticle = {
            ...clothesArticle,
            id: parseInt((Math.random() * 100000 + 50). toFixed(0)),
          };

          const response = await axios.post(
              "http://localhost:3000/data", 
              newArticle, 
              getAuthHeaders()
            );
            setResponseMessage(response.data.message);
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
        console.log(error);
        setResponseMessage("Product could not be saved");
      }
  }

  async function handleOnDelete(id: number) {
    try {
      const response = await axios.delete(
        `http://localhost:3000/data/${id}`, 
        getAuthHeaders()
      );
      setResponseMessage(response.data.message);

      await getProductsFromDB();

    } catch (error) {
      console.log(error);
      setResponseMessage("Product cannot be deleted");
    }
  }

  function handleOnEdit(id: number) {
    const productToEdit = inventory.find(
      (product) => product.id === id);

    if (!productToEdit) {
      setResponseMessage(`Product with ID ${id} cannot be found`);
      return;
    }
    setClothesArticle({ ...productToEdit });
    setResponseMessage("");
  }

  return { 
    inventory, 
    clothesArticle, 
    responseMessage, 
    getProductsFromDB, 
    handleOnChange,
    handleOnSubmit, 
    handleOnDelete, 
    handleOnEdit
  }
}