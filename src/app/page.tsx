import { ProductList } from "@/schema/ProductSchema";
import ProductView from "@/view/ProductView";
import axios from "axios";

async function getProducts() {
    try {
        const rawData = await axios.get("https://dummyjson.com/products?limit=200");
        const validData = ProductList.parse(rawData.data);
        return validData;
    } catch (error) {
        return null;
    }
}

export default async function Home() {
    const res = await getProducts();

    return (
        <div className="w-screen h-screen px-6 py-6 overflow-y-auto">
            <ProductView data={res} />
        </div>
    );
}
