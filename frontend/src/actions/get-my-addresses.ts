import { cookies } from "next/headers";

export async function getMyaddresses() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return [];

    try {
        const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");

        const response = await fetch(`${baseUrl}/api/v1/addresses`, {
            method: "GET",
            headers: {
                Cookie: `auth_token=${token}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            console.error(`Error ${response.status} al obtener las direcciones`);
            return [];
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error de conexión al obtener las direcciones:", error);
        return [];
    }
}