import qs from "query-string";
import { LandingData } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/landing`;

interface Query {
    categoryid?: string;
    sizeid?: string;
    isFeatured?: boolean;
}

const getLandingData = async (query: Query = {}): Promise<LandingData> => {
    const url = qs.stringifyUrl(
        {
            url: URL,
            query: {
                categoryid: query.categoryid,
                sizeid: query.sizeid,
                isFeatured: query.isFeatured,
            },
        },
        { skipNull: true, skipEmptyString: true }
    );

    try {
        const response = await fetch(url, {
            next: {
                // Cualquier cambio en secciones, categorías o productos invalidará la landing
                tags: ["landing", "sections", "categories", "products"],
                revalidate: 3600,
            },
        });

        if (!response.ok) {
            console.error(`Error al obtener la landing: ${response.statusText}`);
            return { sections: [], categories: [], products: [] };
        }

        const result = await response.json();

        return result.data || { sections: [], categories: [], products: [] };
    } catch (error) {
        console.error("Fallo de red al conectar con la API:", error);
        return { sections: [], categories: [], products: [] };
    }
};

export default getLandingData;