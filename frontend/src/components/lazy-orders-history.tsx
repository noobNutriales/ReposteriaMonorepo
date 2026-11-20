"use client";

import dynamic from "next/dynamic";
import { UserOrderHistory } from "@/types";

const OrdersHistory = dynamic(() => import("@/components/history-orders"), {
    ssr: false,
    loading: () => (
        <div className="w-full rounded-xl border bg-white p-6 space-y-4">
            <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-72 animate-pulse rounded bg-gray-200" />
            <div className="space-y-3 pt-2">
                <div className="h-16 w-full animate-pulse rounded-lg bg-gray-200" />
                <div className="h-16 w-full animate-pulse rounded-lg bg-gray-200" />
            </div>
        </div>
    ),
});

export function LazyOrdersHistory({ orders }: { orders: UserOrderHistory[] }) {
    return <OrdersHistory orders={orders} />;
}