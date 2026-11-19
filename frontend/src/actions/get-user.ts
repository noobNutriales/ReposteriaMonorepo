import { cookies } from "next/headers";

async function getUserProfile() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return null;
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(`${apiUrl}/api/v1/auth/users`, {
            method: "GET",
            headers: {
                // Reenviamos el token mediante la cookie al backend
                Cookie: `auth_token=${token}`,
            },
            cache: "no-store", // Evita caché para tener datos frescos
        });

        if (!response.ok) {
            console.error("La API devolvió un error. No se pudo obtener el perfil.");
            return null;
        }

        const data = await response.json();

        return data.user; // Retorna el objeto del usuario (name, email, etc.)
    } catch (error) {
        console.error("Error al obtener el perfil:", error);
        return null;
    }
}

export { getUserProfile };