//hooks
import useProducts from "../hooks/useProducts";
import useCart from "../hooks/useCart";
//components
import NavBar from "./NavBar";
import ClothingItemsContainer from "./ClothingItemsContainer";
import CheckoutContainer from "./CheckoutContainer";

export default function CustomerPage() {
    //retrieval
    const { inventory: products } = useProducts();
    const {
        inventory,
        cart,
        checkoutTotal,
        handleChangeQuantity,
        handleAddToCart,
        handleRemoveFromCart,
        handleEmptyCheckout
    } = useCart(products);

    return (
        <div className="ThriftHappens">
            <header>
                <NavBar cart={cart} />
            </header>

            <main>
                <h1>Welcome To Thrift Happens!</h1>
                <div className="MainAppBody">
                    <ClothingItemsContainer
                        inventory={inventory}
                        mode="customer"
                        handleChangeQuantity={handleChangeQuantity}
                        handleAddToCart={handleAddToCart}
                    />
                    <CheckoutContainer
                        cart={cart}
                        checkoutTotal={checkoutTotal}
                        handleRemoveFromCart={handleRemoveFromCart}
                        handleEmptyCheckout={handleEmptyCheckout}
                    />
                </div>
            </main>
        </div>
    );
}