import { Suspense } from "react";
import { getMyOrders } from "@/actions/get-my-orders";
import { LazyOrdersHistory } from "@/components/lazy-orders-history";

async function OrdersHistoryContent() {
    const ordersHistory = await getMyOrders();
    return <LazyOrdersHistory orders={ordersHistory} />;
}

export default function History() {
    return (
        <Suspense
            fallback={
                <div className="w-full rounded-xl border bg-white p-6 space-y-4">
                    <div className="h-6 w-48 animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-72 animate-pulse rounded bg-gray-200" />
                    <div className="space-y-3 pt-2">
                        <div className="h-16 w-full animate-pulse rounded-lg bg-gray-200" />
                        <div className="h-16 w-full animate-pulse rounded-lg bg-gray-200" />
                    </div>
                </div>
            }
        >
            <OrdersHistoryContent />
        </Suspense>
    );
}