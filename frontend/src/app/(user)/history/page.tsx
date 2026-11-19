import { getMyOrders } from "@/actions/get-my-orders";
import OrdersHistory from "../../../components/history-orders"
import { Suspense } from "react";


export default async function History() {
    const ordersHistory = await getMyOrders();
    return (
        <div>
            <Suspense
                fallback={
                    <div className="px-4 py-16 text-sm text-neutral-500">
                        Cargando carrito...
                    </div>
                }
            >
                <OrdersHistory orders={ordersHistory} />
            </Suspense>
        </div>
    )
}
