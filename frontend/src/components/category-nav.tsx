"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LayoutGrid, ShoppingBag } from "lucide-react";
 
import { Category, UserAddress } from "@/types";
import { Button } from "@/components/ui/button";
import ButtonX from "./button-x";
import useCart from "@/hooks/use-card";

const CategorySheet = dynamic(() => import("./category-sheet"), {
    ssr: false,
    loading: () => null,
});

interface CategoryNavProps {
    address: UserAddress[]
}

export function CategoryNav({ address }: CategoryNavProps) {
    const [open, setOpen] = useState(false);
    const cart = useCart();

    return (
        <>
        <ButtonX
                className="relative flex items-center gap-2 bg-amber-950 hover:bg-amber-600 text-lime-50 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                type="button"
                onClick={() => setOpen(true)}
            >
                <ShoppingBag size={18} color="white" />
                <span className="bg-amber-700 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center transition-transform">
                    {cart.items.length}
                </span>
            </ButtonX>
            {open && (
                <CategorySheet
                    open={open}
                    onOpenChange={setOpen}
                    addresses={address}
                />
            )} 
        </>
    );
}