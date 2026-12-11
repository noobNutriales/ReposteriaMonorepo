import { DepartamentoWithMunicipios } from "@/types";
import { cookies } from "next/headers";

const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");
const URL = `${baseUrl}/api/v1/addresses/locations`;

const getLocations = async (): Promise<DepartamentoWithMunicipios[]> => {
     const cookieStore = await cookies();
        const token = cookieStore.get("auth_token")?.value;
    
        if (!token) return [];
    
    try {
        const response = await fetch(URL, {
            headers: {
                Cookie: `auth_token=${token}`,
            },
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