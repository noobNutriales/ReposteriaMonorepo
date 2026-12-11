import { Product } from "@/types";
import qs from "query-string";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/catalog/products`;

interface Query {
    categoryid?: string;
    sizeid?: string;
}

const getProducts = async (query: Query): Promise<Product[]> => {
    const url = qs.stringifyUrl(
        {
            url: URL,
            query: {
                categoryid: query.categoryid,
                sizeid: query.sizeid,
            },
        },
        { skipNull: true, skipEmptyString: true }
    );

    const tags = ["products"];
    if (query.categoryid) {
        tags.push(`products-category-${query.categoryid}`);
    }

    try {
        const response = await fetch(url, {
            // next: {
            //     tags,
            //     revalidate: 3600,
            // },
        });

        if (!response.ok) return [];

        return response.json();
    } catch (error) {
        console.error("[GET_PRODUCTS_ERROR]", error);
        return [];
    }
};

export default getProducts;