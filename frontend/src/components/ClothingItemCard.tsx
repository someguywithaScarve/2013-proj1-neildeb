import type { ClothingProduct } from "../data/data";
import type { CartItem } from "../types/CartItem";
import type { CardMode } from "../types/authTypes";
import type { ClothingItemCardProps} from "../types/appTypes"

// interface ClothingItemCardProps {
//   product: ClothingProduct;
//   handleChangeQuantity: (productID: number, amount: number) => void;
//   handleAddToCart: (cartItem: CartItem) => void;
//   handleOnDelete: (id: number) => void;
//   handleOnEdit: (id: number) => void;
// }

export default function ClothingItemCard({  
  product,
  handleChangeQuantity,
  handleAddToCart,
  handleOnDelete,
  handleOnEdit,
}: ClothingItemCardProps) {
  return (
    <div className="ItemCard">
      <img src={product.image} alt={product.name} className="ItemImg" />

      <h2>{product.name}</h2>
      <p>Fit: {product.fit}</p>
      <p>
        <i>Category: {product.category}</i>
      </p>
      <p>Color: {product.color}</p>
      <p>Description: {product.description}</p>
      <p>Size: {product.size}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Stock Remaining: {product.quantity}</p>
      {product.quantity === 0 ? (
        <p>Out of Stock</p>
      ) : (
        <>
          <div>
            <button
              type="button"
              onClick={() => handleChangeQuantity(product.id, -1)}
            >
              -
            </button>
            <span>{product.itemQuantity}</span>
            <button
              type="button"
              onClick={() => handleChangeQuantity(product.id, 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              handleAddToCart({
                product,
                checkoutQuantity: product.itemQuantity,
              })
            }
          >
            Add To Checkout
          </button>
        </>
      )}

      <div>
        <button type="button" onClick={() => handleOnEdit(product.id)}>
          Edit
        </button>
        <button type="button" onClick={() => handleOnDelete(product.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
