// frontend/src/components/ui/product-card.tsx
'use client'

import { Product } from "@/types";
import Image from "next/image";
import IconButtons from "@/components/ui/icon-button";
import { Expand, ShoppingCart } from "lucide-react";
import Currency from "./currency";
import { useRouter } from "next/navigation";
import usePreviewModal from "@/hooks/use-prewiew-modal";
import useCart from "@/hooks/use-card";

interface ProductCardProps {
    data: Product;
}

const ProductCard = ({ data }: ProductCardProps) => {
    const router = useRouter();
    const previewModal = usePreviewModal();
    const cart = useCart();

    const handleClick = () => {
        router.push(`/product/${data?.id}`);
    };

    const onPreview = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        previewModal.onOpen(data);
    };

    const addToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        cart.addItem(data);
    };

    return (
        <div
            onClick={handleClick}
            className=" group cursor-pointer border border-amber-300 hover:border-orange-300 p-2 sm:p-3 space-y-2 sm:space-y-3 rounded-xl w-full min-w-0 bg-white flex flex-col justify-between"
        >
            {/* Imagen más amplia en móvil por el padding compacto (p-2) */}
            <div className="aspect-square rounded-lg sm:rounded-xl bg-amber-300 relative overflow-hidden w-full">
                <Image
                    src={data.images?.[0]?.url || "/placeholder.png"}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    alt={data.name || "Imagen del producto"}
                    className="object-cover rounded-md group-hover:scale-105 transition duration-300"
                />

                {/* IconButtons ocultos/inhabilitados en móvil (< 640px), visibles al hacer hover en escritorio */}
                <div className="hidden sm:block opacity-0 group-hover:opacity-100 absolute transition w-full px-6 bottom-5">
                    <div className="flex gap-x-4 justify-center">
                        <IconButtons
                            className="border-amber-800"
                            onClick={onPreview}
                            icon={<Expand size={20} className="text-gray-600" />}
                        />
                        <IconButtons
                            className="border-amber-800"
                            onClick={addToCart}
                            icon={<ShoppingCart size={20} className="text-gray-600" />}
                        />
                    </div>
                </div>
            </div>

            {/* Descripción compacta con puntos suspensivos (...) */}
            <div className="min-w-0">
                <p className="font-semibold text-xs sm:text-base lg:text-lg truncate text-amber-800">
                    {data.name}
                </p>
                <p className="text-[11px] sm:text-sm text-amber-600 truncate">
                    {data.category?.name}
                </p>
            </div>

            {/* Precio ajustado */}
            <div className="text-xs sm:text-base">
                <Currency value={data.price} />
            </div>
        </div>
    );
};

export default ProductCard;