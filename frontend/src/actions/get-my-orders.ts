import { cookies } from "next/headers";
import { UserOrderHistory } from "@/types"; // Ajusta la ruta donde guardaste la interfaz

export async function getMyOrders(): Promise<UserOrderHistory[]> {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return [];

    try {

        const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000").replace(/\/$/, "");

        const response = await fetch(`${baseUrl}/api/v1/orders/my-orders`, {
            method: "GET",
            headers: {
                Cookie: `auth_token=${token}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            console.error(`Error ${response.status} al obtener el historial de órdenes`);
            return [];
        }

        const data = await response.json();

        return data.ordersHistory ?? [];
    } catch (error) {
        console.error("Error de conexión al obtener el historial de órdenes:", error);
        return [];
    }
}