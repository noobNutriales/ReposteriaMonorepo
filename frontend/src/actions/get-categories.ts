import { Category } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/catalog/categories`;

const getCategories = async (): Promise<Category[]> => {
    try {
        const response = await fetch(URL, {
            // next: {
            //     // Etiqueta para invalidar la caché al instante desde el Admin
            //     tags: ["categories"],
            //     // Respaldo: se refresca automáticamente cada 1 hora (3600 segundos)
            //     revalidate: 3600,
            // },
        });

        if (!response.ok) return [];

        return response.json();
    } catch (error) {
        console.error("[GET_CATEGORIES_ERROR]", error);
        return [];
    }
};

export default getCategories;