import { Sections } from "@/types";
import qs from "query-string";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/sections`;

interface Query {
    isActive?: boolean;
}

const getSections = async (query: Query = {}): Promise<Sections[]> => {
    const url = qs.stringifyUrl(
        {
            url: URL,
            query: {
                isActive: query.isActive,
            },
        },
        { skipNull: true, skipEmptyString: true }
    );

    try {
        const response = await fetch(url, {
            // next: {
            //     tags: ["sections"],
            //     revalidate: 3600,
            // },
        });

        if (!response.ok) return [];

        return response.json();
    } catch (error) {
        console.error("[GET_SECTIONS_ERROR]", error);
        return [];
    }
};

export default getSections;