// src/app/(routes)/cart/page.tsx

import { Suspense } from "react";
import { getMyaddresses } from "@/actions/get-my-addresses";
import { UserAddress } from "@/types";
import CartClient from "./components/cart-client";

function CartSkeleton() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-9 w-64 animate-pulse rounded bg-amber-200" />
            <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12 space-y-6 lg:space-y-0">
                <div className="lg:col-span-7 space-y-4">
                    <div className="h-28 w-full animate-pulse rounded-xl bg-gray-200" />
                    <div className="h-28 w-full animate-pulse rounded-xl bg-gray-200" />
                </div>
                <div className="lg:col-span-5 h-80 animate-pulse rounded-lg bg-gray-200" />
            </div>
        </div>
    );
}

async function CartContent() {
    const addresses: UserAddress[] = await getMyaddresses();
    return <CartClient addresses={addresses} />;
}

export default function CartPage() {
    return (
        <Suspense fallback={<CartSkeleton />}>
            <CartContent />
        </Suspense>
    );
}