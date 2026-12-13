import useInventory from "../hooks/useInventory";
import NavBar from "./NavBar";
import ClothingItemsContainer from "./ClothingItemsContainer";
import FormComponent from "./FormComponent";

export default function AdminPage() {
    const {
        inventory,
        clothesArticle,
        responseMessage,
        handleOnChange,
        handleOnSubmit,
        handleOnDelete,
        handleOnEdit
    } = useInventory();

    return (
        <div className="ThriftHappens">
            <header>
                <NavBar />
            </header>

            <main>
                <h1>Inventory Management</h1>
                <div className="MainAppBody">
                    <ClothingItemsContainer
                        inventory={inventory}
                        mode="admin"
                        handleOnDelete={handleOnDelete}
                        handleOnEdit={handleOnEdit}
                    />
                    <FormComponent
                        clothesArticle={clothesArticle}
                        responseMessage={responseMessage}
                        handleOnChange={handleOnChange}
                        handleOnSubmit={handleOnSubmit}
                    />
                </div>
            </main>
        </div >
    );
}