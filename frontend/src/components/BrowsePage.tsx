import useProducts from "../hooks/useProducts";
import NavBar from "./NavBar";
import ClothingItemsContainer from "./ClothingItemsContainer";

export default function BrowsePage() {
    const { inventory } = useProducts();

    return (
        <div className="ThriftHappens">
            <header>
                <NavBar />
            </header>

            <main>
                <h1>Browse Our Selection</h1>
                <div className="MainAppBody">
                    <ClothingItemsContainer
                        inventory={inventory}
                        mode="public"
                    />
                </div>
            </main>
        </div>
    );
}