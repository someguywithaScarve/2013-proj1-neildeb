//import of data types for clothing in data file
import type { FormComponentProps } from "./ThriftHappensApp.tsx";
import type { Fit, ClothingCategory, ClothingSize } from "../data/data";

const fit: Fit[] = ["men", "women", "kids"];
const clothingCategory: ClothingCategory[] = [
  "t-shirt",
  "shirt",
  "hoodie",
  "pants",
  "shorts",
];
const clothingSize: ClothingSize[] = ["XS", "S", "M", "L", "XL", "XXL"];

export default function FormComponent({
  clothesArticle,
  responseMessage,
  handleOnSubmit,
  handleOnChange,
}: FormComponentProps) {
  return (
    <div className="FormContainer">
      <h2>{clothesArticle.id === -1 ? "Add new item" : "Edit item"}</h2>
      <form action="" onSubmit={handleOnSubmit}>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          id="name"
          value={clothesArticle.name}
          onChange={handleOnChange}
          required
        />
        <br />
        <label htmlFor="image"> Image: </label>
        <input
          type="text"
          name="image"
          id="image"
          value={clothesArticle.image}
          onChange={handleOnChange}
          required
        />
        <br />
        <label htmlFor="category">Fit + Category: </label>
        <select
          name="fit"
          id="fit"
          value={clothesArticle.fit}
          onChange={handleOnChange}
        >
          {fit.map((fit) => (
            <option key={fit} value={fit}>
              {fit}
            </option>
          ))}
        </select>
        <select
          name="category"
          id="category"
          value={clothesArticle.category}
          onChange={handleOnChange}
        >
          {clothingCategory.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <br />
        <label htmlFor="color">Color: </label>
        <input
          type="text"
          name="color"
          id="color"
          value={clothesArticle.color}
          onChange={handleOnChange}
          placeholder="Enter color"
          required
        />
        <br />
        <label htmlFor="description">Description: </label>
        <textarea
          name="description"
          id="description"
          value={clothesArticle.description}
          onChange={handleOnChange}
          placeholder="Enter text"
          required
        ></textarea>
        <br />
        <label htmlFor="size">Size: </label>
        <select
          name="size"
          id="size"
          value={clothesArticle.size}
          onChange={handleOnChange}
        >
          {clothingSize.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <br />
        <label htmlFor="price">Price: </label>
        <input
          type="number"
          name="price"
          id="price"
          value={clothesArticle.price}
          onChange={handleOnChange}
          min="0"
          step="0.01"
          placeholder="0.00"
          required
        />
        <label htmlFor="quantity">Quantity: </label>
        <input
          type="number"
          name="quantity"
          id="quantity"
          value={clothesArticle.quantity}
          onChange={handleOnChange}
          min={0}
          required
        />

        <button type="submit">
          {clothesArticle.id === -1 ? "Add" : "Submit edit"}
        </button>
      </form>
      <p>{responseMessage}</p>
    </div>
  );
}
