import { Category } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/catalog/categories/`;

const getCategory = async (id: string): Promise<Category | null> => {
    try {
        const response = await fetch(`${URL}${id}`, {
            // next: {
            //     tags: ["categories", `category-${id}`],
            //     revalidate: 3600,
            // },
        });

        if (!response.ok) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error("[GET_CATEGORY_ERROR]", error);
        return null;
    }
};

export default getCategory;