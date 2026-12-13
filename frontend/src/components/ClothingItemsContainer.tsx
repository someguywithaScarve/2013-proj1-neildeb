import type { ClothingItemsContainerProps } from "../types/appTypes";
import ClothingItemCard from "./ClothingItemCard";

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
          // lack of itemQuantity default is due to process already handled in useCart hook 
          // with a temp inventory adjusting what numbers are pulled from useInventory hook
            key={product.id}
            product={product}
            mode={mode}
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
