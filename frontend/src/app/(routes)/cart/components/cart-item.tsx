// src/app/(routes)/cart/components/cart-item.tsx

"use client";

import Image from "next/image";
import { X } from "lucide-react";
import useCart, { CartItem as CartItemType } from "@/hooks/use-card"; // Importa el tipo CartItem
import Currency from "@/components/ui/currency";
import IconButton from "@/components/ui/icon-button";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";

interface CartItemProps {
    data: CartItemType;
}

const CartItem = ({ data }: CartItemProps) => {
    const cart = useCart();

    const onRemove = () => {
        cart.removeItem(data.cartItemId);
    };

    return (
        <li className="flex py-6 border-b border-gray-200">
            <div className="relative flex w-full gap-x-4 sm:gap-x-6">
                {/* Imagenes */}
                <div className="relative h-24 w-24 shrink-0 rounded-md overflow-hidden sm:h-48 sm:w-48">
                    <Image
                        fill
                        src={data.images[0]?.url || "/placeholder.png"}
                        alt={data.name || "Producto del carrito"}
                        sizes="(max-width: 640px) 96px, 192px"
                        className="object-cover object-center"
                    />
                </div>

                {/* Detalles del producto */}
                <div className="flex flex-1 flex-col justify-between pr-8">
                    <div className="space-y-1 grid w-full max-w-sm gap-6">
                        <p className="text-lg font-semibold text-black pr-6">
                            {data.name}
                        </p>

                        <div className="flex items-center text-sm text-gray-500 gap-x-2">
                            <span>{data.size?.name}</span>
                            <span className="border-l border-gray-200 pl-2">
                                {data.color?.name}
                            </span>
                        </div>

                        {/* Input conectado a Zustand para las exclusiones */}
                        <InputGroup>
                            <InputGroupTextarea
                                placeholder="Ejem: Sin gluten, Sin lactosa, etc..."
                                className="max-h-20 min-h-20 overflow-y-auto resize-none"
                                value={data.exclusions || ""}
                                onChange={(e) => cart.updateExclusions(data.cartItemId, e.target.value)}
                            />
                            <InputGroupAddon align="block-end">
                                <InputGroupText className="text-xs text-muted-foreground">
                                    Personalización de ingredientes
                                </InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                    </div>

                    <div className="pt-2">
                        <Currency value={data?.price} />
                    </div>
                </div>

                {/* Botón Eliminar */}
                <div className="absolute top-0 right-0 z-10">
                    <IconButton
                        className="border-gray-200"
                        onClick={onRemove}
                        icon={<X size={15} />}
                    />
                </div>
            </div>
        </li>
    );
};

export default CartItem;