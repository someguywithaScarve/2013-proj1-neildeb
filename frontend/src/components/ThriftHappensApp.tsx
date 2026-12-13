// import { useState } from "react";
// // data types
// import type { ClothingProduct } from "../data/data";

// components
import ClothingItemsContainer from "./ClothingItemsContainer";
import CheckoutContainer from "./CheckoutContainer";
import NavBar from "./NavBar";
import FormComponent from "./FormComponent";

// export interface FormComponentProps {
//   clothesArticle: ClothingProduct;
//   responseMessage: string;
//   handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
//   handleOnChange: (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
//   ) => void;
// }

export default function ThriftHappensApp() {
  // const [cart, setCart] = useState<CartItem[]>([]);
  // const [responseMessage, setResponseMessage] = useState<string>("");
  // const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
  //   id: -1,
  //   name: "",
  //   image: "",
  //   fit: "men",
  //   category: "hoodie",
  //   size: "M",
  //   color: "",
  //   description: "",
  //   price: 0,
  //   quantity: 0,
  //   itemQuantity: 0,
  // });

  //method to pull store data from MongoDB, which takes data from previous data.json file
  // async function getProductsFromDB() {
  //   try {
  //     const { data } = await axios.get("http://localhost:3000/data");
  //     console.log("GET request successful. Data from API:");
  //     console.log(data);

  //     setInventory(
  //       data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
  //     );
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // useEffect(() => {
  //   async function getProductsFromDB() {
  //     try {
  //       const { data } = await axios.get("http://localhost:3000/data");
  //       setInventory(
  //         data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
  //       );
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   }
  //   getProductsFromDB();
  // }, []);

  // function handleChangeQuantity(productID: number, amount: number) {
  //   setInventory((prevInventory) =>
  //     prevInventory.map((product) => {
  //       const newQuantity = product.itemQuantity + amount;
  //       return product.id === productID &&
  //         newQuantity >= 0 &&
  //         newQuantity <= product.quantity
  //         ? { ...product, itemQuantity: newQuantity }
  //         : product;
  //     }),
  //   );
  // }

  // function handleAddToCart(cartItem: CartItem) {
  //   if (cartItem.checkoutQuantity <= 0) return;
  //   setCart((prevCart) => {
  //     const existingItem = prevCart.find(
  //       (item) => item.product.id === cartItem.product.id,
  //     );
  //     if (existingItem) {
  //       return prevCart.map((item) =>
  //         item.product.id === cartItem.product.id
  //           ? {
  //               ...item,
  //               checkoutQuantity:
  //                 item.checkoutQuantity + cartItem.checkoutQuantity,
  //             }
  //           : item,
  //       );
  //     }
  //     return [...prevCart, cartItem];
  //   });
  //   setInventory((prevInventory) =>
  //     prevInventory.map((product) => {
  //       if (product.id !== cartItem.product.id) return product;
  //       return {
  //         ...product,
  //         quantity: product.quantity - cartItem.checkoutQuantity,
  //         itemQuantity: 0,
  //       };
  //     }),
  //   );
  // }

  // function handleRemoveFromCart(productID: number) {
  //   const cartItemToRemove = cart.find((item) => item.product.id === productID);
  //   if (!cartItemToRemove) return;
  //   setCart((prevCart) =>
  //     prevCart.filter((item) => item.product.id !== productID),
  //   );
  //   setInventory((prevInventory) =>
  //     prevInventory.map((product) => {
  //       if (product.id !== productID) return product;
  //       return {
  //         ...product,
  //         quantity: product.quantity + cartItemToRemove.checkoutQuantity,
  //       };
  //     }),
  //   );
  // }

  // function handleEmptyCheckout() {
  //   setInventory((prevInventory) =>
  //     prevInventory.map((product) => {
  //       const cartItem = cart.find((item) => item.product.id === product.id);
  //       if (!cartItem) return { ...product, itemQuantity: 0 };
  //       return {
  //         ...product,
  //         quantity: product.quantity + cartItem.checkoutQuantity,
  //         itemQuantity: 0,
  //       };
  //     }),
  //   );
  //   setCart([]);
  // }

  // function handleOnChange(
  //   e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  // ) {
  //   const { name, value } = e.target;
  //   const numericFields = ["id", "price", "quantity", "itemQuantity"];

  //   setClothesArticle((prevArticle) => ({
  //     ...prevArticle,
  //     [name]: numericFields.includes(name) ? Number(value) : value,
  //   }));
  // }

  // async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
  //   e.preventDefault();
  //   console.log(clothesArticle);
  //   //condition if the newest article has the id 0, using POST route to create new article (data entry)
  //   try {
  //     if (clothesArticle.id !== -1) {
  //       await axios
  //         .patch(
  //           `http://localhost:3000/data/${clothesArticle.id}`,
  //           clothesArticle, getAuthHeaders()
  //         )
  //         .then((response) => setResponseMessage(response.data.message));
  //     } else {
  //       await axios
  //         .post("http://localhost:3000/data", clothesArticle, getAuthHeaders())
  //         .then((response) => setResponseMessage(response.data.message));
  //     }
  //     await getProductsFromDB();
  //     setClothesArticle({
  //       id: -1,
  //       name: "",
  //       image: "",
  //       fit: "men",
  //       category: "hoodie",
  //       size: "M",
  //       color: "",
  //       description: "",
  //       price: 0,
  //       quantity: 0,
  //       itemQuantity: 0,
  //     });
  //   } catch (error) {
  //     console.log("POST ERROR");
  //     console.log(error);
  //   }
  //   return;
  // }

  // async function handleOnDelete(id: number) {
  //   const productIsInCart = cart.some((cartItem) => cartItem.product.id === id);
  //   if (productIsInCart) {
  //     setResponseMessage(`Product exists in your cart. Remove before deleting`);
  //     return;
  //   }
  //   try {
  //     await axios
  //       .delete(`http://localhost:3000/data/${id}`, getAuthHeaders())
  //       .then((response) => setResponseMessage(response.data.message))
  //       .then(() => getProductsFromDB());
  //   } catch (error) {
  //     console.log(error);
  //     setResponseMessage("Product cannot be deleted");
  //   }
  // }

  // function handleOnEdit(id: number) {
  //   const productIsInCart = cart.some((cartItem) => cartItem.product.id === id);
  //   if (productIsInCart) {
  //     setResponseMessage(`Product exists in your cart. Remove before editing`);
  //     return;
  //   }
  //   const productToEdit = inventory.find((product) => product.id === id);
  //   if (!productToEdit) {
  //     setResponseMessage(`Product with ID ${id} cannot be found`);
  //     return;
  //   }
  //   setClothesArticle({ ...productToEdit });
  //   setResponseMessage("");
  // }

  //troubleshooting method to check if inventory is being read
  // console.log("Inventory state:");
  // console.log(inventory);

  //read code to run the necessary functions for the site to display/work
  return (
    <div className="ThriftHappens">
      <header>
        <NavBar cart={cart} />
      </header>
      <main>
        <ClothingItemsContainer
          inventory={inventory}
          handleChangeQuantity={handleChangeQuantity}
          handleAddToCart={handleAddToCart}
          handleOnDelete={handleOnDelete}
          handleOnEdit={handleOnEdit}
        />
        <CheckoutContainer
          cart={cart}
          handleRemoveFromCart={handleRemoveFromCart}
          handleEmptyCheckout={handleEmptyCheckout}
        />
        <FormComponent
          clothesArticle={clothesArticle}
          responseMessage={responseMessage}
          handleOnSubmit={handleOnSubmit}
          handleOnChange={handleOnChange}
        />
      </main>
    </div>
  );
}
