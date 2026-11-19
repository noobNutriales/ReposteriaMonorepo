"use client"

import { Product } from "@/types";
import { ShoppingCart } from "lucide-react";
import Button from "@/components/ui/buttonF";
import Currency from "@/components/ui/currency";
import useCart from "@/hooks/use-card";


interface InfoProps {
    data: Product;
}

const Info = ({ data }: InfoProps) => {

    const cart = useCart();

    const addToCart = () => {
        cart.addItem(data);
    }
    return (
        <div>
            <h1 className="text-3xl font-bold text-neutral-900">{data.name}</h1>

            <div className="mt-3 flex items-end justify-between">
                <div className="text-2xl font-semibold text-gray-900">
                    <Currency value={data.price} />
                </div>
            </div>

            <hr className="my-4" />

            <div className="flex flex-col gap-y-6">
                {/* Tamaños */}
                <div className="flex items-center gap-x-4">
                    <h3 className="font-semibold text-black">Tamaño:</h3>
                    <div>
                        {data.size?.name}
                    </div>
                </div>

                {/* Descripcion */}
                <article className="flex items-start gap-x-4 w-full">
                    <h3 className="font-semibold text-black shrink-0">Descripción:</h3>
                    <div className="max-h-28 overflow-y-auto w-full pr-2">
                        <p className="text-left text-xs text-gray-600 wrap-break-word">
                            {data.description}
                        </p>
                    </div>
                </article>
            </div>

            {/* Botón de Acción */}
            <div className="mt-10 flex items-center gap-x-3">
                <Button
                    onClick={addToCart}
                    className="flex items-center gap-x-2 rounded-full px-6 py-3">
                    Agregar al carrito
                    <ShoppingCart size={20} />
                </Button>
            </div>
        </div>
    );
};

export default Info;