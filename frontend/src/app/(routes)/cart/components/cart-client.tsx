// src/app/(routes)/cart/components/cart-client.tsx
"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import useCart from "@/hooks/use-card";
import { UserAddress } from "@/types";
import CartItem from "./cart-item";
import Summary from "./sumary";
import { ScrollArea } from "@/components/ui/scroll-area";

interface CartClientProps {
    addresses: UserAddress[];
}

export default function CartClient({ addresses }: CartClientProps) {
    const [mounted, setMounted] = useState(false);
    const cart = useCart();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="bg-[#FAF7F2] ">
            <Container>
                <div className="px-4 py-10 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold text-amber-900">Carrito de Compras</h1>

                    <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12">
                        <div className="lg:col-span-7">
                            {cart.items.length === 0 ? (
                                <p className="text-amber-800">
                                    No hay productos en el carrito
                                </p>
                            ) : (
                                <ScrollArea className="h-130 pr-4">
                                    <ul>
                                        {cart.items.map((item) => (
                                            <CartItem key={item.cartItemId} data={item} />
                                        ))}
                                    </ul>
                                </ScrollArea>
                            )}
                        </div>


                        <Summary addresses={addresses} />
                    </div>
                </div>
            </Container>
        </div>
    );
}