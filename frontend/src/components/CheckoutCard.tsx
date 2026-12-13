import type { CheckoutCardProps } from "../types/appTypes";

export default function CheckoutCard({
  cartItem,
  handleRemoveFromCart,
}: CheckoutCardProps) {
  return (
    <article className="CheckoutCard">
      <img
        src={cartItem.product.image}
        alt={cartItem.product.name}
        className="CheckoutItemImg"
      />
      <div className="CheckoutItemDetails">
        <h3>{cartItem.product.name}</h3>
        <p>Price: ${cartItem.product.price.toFixed(2)}</p>
        <p>Quantity: {cartItem.checkoutQuantity}</p>
        <p>
          Item Subtotal: $
          {(cartItem.product.price * cartItem.checkoutQuantity).toFixed(2)}
        </p>
        <button type="button" onClick={() => handleRemoveFromCart(cartItem.product.id)}>
          Remove
        </button>
      </div>
    </article >
  );
}
