import { useState, useEffect } from "react"; 
import type { ClothingProduct } from "../data/data";
import axios from "axios";

export default function useProducts() {
    const [inventory, setInventory] = useState<ClothingProduct[]>([]);
    //method to pull store data from MongoDB, which takes data from previous data.json file
    async function getProductsFromDB() {
        try {
        const { data } = await axios.get("http://localhost:3000/data");
        setInventory(
            data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
        );
        } catch (error) {
        console.log(error);
        }
    }

    // useEffect(() => {
    //   void getProductsFromDB();
    // }, []);

    useEffect(() => {
        async function getProductsFromDB() {
        try {
            const { data } = await axios.get("http://localhost:3000/data");
            setInventory(
            data.sort((a: ClothingProduct, b: ClothingProduct) => b.id - a.id),
            );
        } catch (error) {
            console.log(error);
        }
        }
        getProductsFromDB();
    }, []);

    return { inventory, getProductsFromDB }
}