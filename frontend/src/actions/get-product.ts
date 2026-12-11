// src/actions/get-product.ts

import { Product } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/catalog/products`

const getProduct = async (id: string): Promise<Product | null> => {
    try {
        const response = await fetch(`${URL}/${id}`, {
            // next: {
            //     tags: ["products", `product-${id}`],
            //     revalidate: 3600,
            // },
        });
        if (!response.ok) {
            console.log("sin respuesta")
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("[GET_PRODUCT_ERROR]", error);
        return null;
    }
};

export default getProduct;