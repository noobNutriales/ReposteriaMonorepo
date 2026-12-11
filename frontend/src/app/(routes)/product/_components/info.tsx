"use client";

import { Product } from "@/types";
import { Plus } from "lucide-react";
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
    };

    return (
        <div className="flex flex-col justify-between">
            <div>
                {data.category?.name && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A8A7C] block mb-1.5">
                        {data.category.name}
                    </span>
                )}

                <h1 className="font-serif text-3xl sm:text-4xl text-[#241914] leading-tight">
                    {data.name}
                </h1>

                <div className="mt-3 flex items-end justify-between">
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#C66E4E]">
                        <Currency value={data.price} />
                    </div>
                </div>

                <hr className="my-5 border-[#E8E0D5]" />

                <div className="flex flex-col gap-y-5">
                    {/* Tamaño */}
                    {data.size?.name && (
                        <div className="flex items-center gap-x-3">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
                                Tamaño:
                            </span>
                            <span className="inline-flex items-center rounded-full bg-[#EFE7DA] border border-[#E8E0D5] px-3.5 py-1 text-xs font-medium text-[#241914]">
                                {data.size.name}
                            </span>
                        </div>
                    )}

                    {/* Descripción */}
                    <article className="space-y-1.5 w-full">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6259]">
                            Descripción y Notas de Cata
                        </h3>
                        <div className="max-h-36 overflow-y-auto w-full pr-2">
                            <p className="text-left text-sm leading-relaxed text-[#2C2723]/85 wrap-break-word">
                                {data.description}
                            </p>
                        </div>
                    </article>
                </div>
            </div>

            {/* Botón de Acción */}
            <div className="mt-8 pt-4 border-t border-[#EFEAE0] flex items-center gap-x-3">
                <Button
                    onClick={addToCart}
                    className="w-full sm:w-auto bg-[#241914] hover:bg-[#C66E4E] text-[#FAF7F2] flex items-center justify-center gap-x-2 rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                    <Plus size={16} />
                    <span>Agregar al pedido</span>
                </Button>
            </div>
        </div>
    );
};

export default Info;