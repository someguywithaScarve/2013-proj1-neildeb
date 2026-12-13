import CheckoutCard from "./CheckoutCard";
import type { CheckoutContainerProps } from "../types/appTypes";

export default function CheckoutContainer({
  cart,
  checkoutTotal,
  handleRemoveFromCart,
  handleEmptyCheckout,
}: CheckoutContainerProps) {
  return (
    <section className="CheckoutContainer">
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Cart is empty!</p>
      ) : (
        <>
          {cart.map((item) => (
            <CheckoutCard
              key={item.product.id}
              cartItem={item}
              handleRemoveFromCart={handleRemoveFromCart}
            />
          ))}
          <h3>Total :${checkoutTotal.toFixed(2)}</h3>
          <button type="button" onClick={handleEmptyCheckout}>
            Empty checkout
          </button>
        </>
      )}
    </section>
  );
}
