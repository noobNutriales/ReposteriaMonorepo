"use client";

import dynamic from "next/dynamic";
import { UserOrderHistory } from "@/types";

export function OrdersHistorySkeleton() {
    return (
        <div className="w-full rounded-3xl border border-[#E8E0D5] bg-[#FCFAF7] p-6 space-y-4">
            <div className="h-6 w-48 animate-pulse rounded-lg bg-[#EFE7DA]" />
            <div className="h-4 w-72 animate-pulse rounded-lg bg-[#EFE7DA]" />
            <div className="space-y-3 pt-2">
                <div className="h-16 w-full animate-pulse rounded-2xl bg-[#EFE7DA]" />
                <div className="h-16 w-full animate-pulse rounded-2xl bg-[#EFE7DA]" />
            </div>
        </div>
    );
}

const OrdersHistory = dynamic(() => import("@/components/history-orders"), {
    ssr: false,
    loading: () => <OrdersHistorySkeleton />,
});

export function LazyOrdersHistory({ orders }: { orders: UserOrderHistory[] }) {
    return <OrdersHistory orders={orders} />;
}