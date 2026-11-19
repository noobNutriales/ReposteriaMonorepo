'use client';

import { Category } from "@/types";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface CategoryCardProps {
    data: Category;
}

const CategoryCard = ({ data }: CategoryCardProps) => {
    const router = useRouter();

    const handleClick = () => {
        router.push(`/categories/${data?.id}`);
    };

    const imageUrl = data.billboard?.imageUrl || "/placeholder.png";

    return (
        <div
            onClick={handleClick}
            className="group cursor-pointer border border-gray-200 hover:border-gray-300 p-1.5 sm:p-2 space-y-1.5 sm:space-y-2 rounded-xl w-full min-w-0 bg-white overflow-hidden transition"
        >
            {/* Imagen maximizada (aspect-square ocupa todo el ancho disponible con mínimo margen) */}
            <div className="aspect-square rounded-lg bg-gray-100 relative overflow-hidden w-full">
                <Image
                    src={imageUrl}
                    fill
                    sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 20vw"
                    alt={data.name || "Imagen de la categoría"}
                    className="object-cover group-hover:scale-105 transition duration-300"
                />
            </div>

            {/* Nombre compacto con puntos suspensivos (...) */}
            <div className="px-0.5 min-w-0">
                <p className="font-semibold text-[11px] sm:text-xs lg:text-sm text-center truncate text-neutral-800">
                    {data.name}
                </p>
            </div>
        </div>
    );
};

export default CategoryCard;