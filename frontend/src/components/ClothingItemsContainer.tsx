import type { ClothingProduct } from "../data/data";
import type { ClothingItemContainerProps, CartItem } from "../types/appTypes";
import ClothingItemCard from "./ClothingItemCard";

// interface ClothingItemsContainerProps {
//   inventory: ClothingProduct[];
//   handleChangeQuantity: (productID: number, amount: number) => void;
//   handleAddToCart: (cartItem: CartItem) => void;
//   handleOnDelete: (id: number) => void;
//   handleOnEdit: (id: number) => void;
// }

export default function ClothingItemsContainer({
  inventory,
  mode,
  handleChangeQuantity,
  handleAddToCart,
  handleOnDelete,
  handleOnEdit,
}: ClothingItemsContainerProps) {
  return (
    <div className="ItemContainer">
      <h2>Clothing in stock</h2>
      <div className="ItemGrid">
        {inventory.map((product) => (
          <ClothingItemCard
            key={product.id}
            product={product}
            handleChangeQuantity={handleChangeQuantity}
            handleAddToCart={handleAddToCart}
            handleOnDelete={handleOnDelete}
            handleOnEdit={handleOnEdit}
          />
        ))}
      </div>
    </div>
  );
}
