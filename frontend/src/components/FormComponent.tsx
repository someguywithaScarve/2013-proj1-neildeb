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
const size: ClothingSize[] = ["XS", "S", "M", "L", "XL", "XXL"];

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
        <label htmlFor="category">Category: </label>
        <input
          type="text"
          name="fit"
          id="fit"
          value={clothesArticle.fit}
          onChange={handleOnChange}
        />
        <br />

        <label htmlFor="name">Name: </label>

        <label htmlFor="name">Name: </label>

        <label htmlFor="name">Name: </label>

        <label htmlFor="name">Name: </label>

        <label htmlFor="name">Name: </label>

        <label htmlFor="name">Name: </label>
      </form>
    </div>
  );
}
