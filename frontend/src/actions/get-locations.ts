import { DepartamentoWithMunicipios } from "@/types";

const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");
const URL = `${baseUrl}/api/v1/addresses/locations`;

const getLocations = async (): Promise<DepartamentoWithMunicipios[]> => {
    try {
        const response = await fetch(URL, {
            // Se guarda de forma indefinida en el Data Cache del servidor
            cache: "force-cache",
            next: {
                tags: ["locations"],
            },
        });

        if (!response.ok) return [];

        return response.json();
    } catch (error) {
        console.error("[GET_LOCATIONS_ERROR]", error);
        return [];
    }
};

export default getLocations;