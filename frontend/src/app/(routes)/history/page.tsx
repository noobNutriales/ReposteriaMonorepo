import { Suspense } from "react";
import { getMyOrders } from "@/actions/get-my-orders";
import { LazyOrdersHistory, OrdersHistorySkeleton } from "@/components/lazy-orders-history";
import { Container } from "@/components/ui/container";

async function OrdersHistoryContent() {
    const ordersHistory = await getMyOrders();
    return <LazyOrdersHistory orders={ordersHistory} />;
}

export default function History() {
    return (
        <div className="bg-[#FAF7F2] min-h-screen text-[#2C2723] py-8 sm:py-10">
            <Container>
                <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                    <div className="mb-8">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
                            Mi Cuenta
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl text-[#241914] mt-1">
                            Historial de Pedidos
                        </h1>
                    </div>

                    <Suspense fallback={<OrdersHistorySkeleton />}>
                        <OrdersHistoryContent />
                    </Suspense>
                </div>
            </Container>
        </div>
    );
}