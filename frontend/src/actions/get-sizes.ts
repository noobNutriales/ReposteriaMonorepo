import { Size } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/catalog/sizes`

const getSizes = async (): Promise<Size[]> => {
    const response = await fetch(URL, {
        // next: {
        //     // Etiqueta para invalidar la caché al instante desde el Admin
        //     tags: ["sizes"],
        //     // Respaldo: se refresca automáticamente cada 1 hora (3600 segundos)
        //     revalidate: 3600,
        // },
    });
    if (!response.ok) return [];
    return response.json();
}

export default getSizes    