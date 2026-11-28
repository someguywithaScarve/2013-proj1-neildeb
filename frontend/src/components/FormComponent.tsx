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
  handleOnSubmit,
  handleOnChange,
}: FormComponentProps) {
  return (
    <div>
      <form action="" onSubmit={handleOnSubmit}>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          id="name"
          value={clothesArticle.name}
          onChange={handleOnChange}
        />
        <br />
        <label htmlFor="name"> Image: </label>
        <input
          type="text"
          name="image"
          id="image"
          value={clothesArticle.image}
          onChange={handleOnChange}
        />
        <br />
        <label htmlFor="name">Fit: </label>
        <input
          type="text"
          name="fit"
          id="fit"
          value={clothesArticle.fit}
          onChange={handleOnChange}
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
        />
        <br />
        <label htmlFor="description">Description: </label>
        <textarea
          name="description"
          id="description"
          value={clothesArticle.description}
          onChange={handleOnChange}
          placeholder="Enter text"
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
          step="0.5"
        />
        <label htmlFor="quantity">Quantity: </label>
        <input
          type="number"
          name="quantity"
          id="quantity"
          value={clothesArticle.quantity}
          onChange={handleOnChange}
          min={0}
        />
        <button name="submit">Submit</button>
      </form>
    </div>
  );
}
