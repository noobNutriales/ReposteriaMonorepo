"use client";

import { Package, MapPin, Phone, AlertCircle } from "lucide-react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserOrderHistory } from "@/types";

interface OrdersHistoryProps {
    orders: UserOrderHistory[];
}

export default function OrdersHistory({ orders }: OrdersHistoryProps) {
    return (
        <Card className="w-full flex-auto bg-[#FCFAF7] border-[#E8E0D5] rounded-3xl shadow-[0_2px_12px_rgba(44,39,35,0.04)]">
            <CardHeader className="border-b border-[#EFEAE0] pb-4">
                <CardTitle className="font-serif text-2xl text-[#241914]">
                    Tus Órdenes
                </CardTitle>
                <CardDescription className="text-[#6E6259]">
                    Consulta el estado y detalle de tus compras anteriores
                </CardDescription>
            </CardHeader>

            <CardContent className="pt-5">
                {orders.length === 0 ? (
                    <p className="text-sm text-[#6E6259] text-center py-10">
                        Aún no has realizado ningún pedido.
                    </p>
                ) : (
                    <ScrollArea className="h-105 pr-3">
                        <Accordion className="w-full space-y-3">
                            {orders.map((order) => {
                                const total = order.orderItems.reduce(
                                    (acc, item) => acc + Number(item.price) * item.quantity,
                                    0
                                );

                                const formattedDate = new Date(order.createdAt).toLocaleDateString(
                                    "es-GT",
                                    {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                    }
                                );

                                const isFinal = Boolean(order.estadoPedido?.esFinal);

                                return (
                                    <AccordionItem
                                        key={order.id}
                                        value={order.id}
                                        className="border border-[#E8E0D5] bg-[#FAF7F2] rounded-2xl px-4 overflow-hidden"
                                    >
                                        <AccordionTrigger className="hover:no-underline py-3.5 cursor-pointer">
                                            <div className="flex flex-1 items-center justify-between gap-2 pr-2 text-left">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFE7DA] text-[#C66E4E]">
                                                        <Package className="size-4" />
                                                    </div>
                                                    <div>
                                                        <p className="font-serif text-base font-semibold text-[#241914] capitalize">
                                                            {formattedDate}
                                                        </p>
                                                        <p className="text-xs text-[#6E6259]">
                                                            {order.orderItems.length}{" "}
                                                            {order.orderItems.length === 1
                                                                ? "producto"
                                                                : "productos"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2.5">
                                                    <Badge
                                                        className={
                                                            isFinal
                                                                ? "rounded-full bg-[#EFE7DA] text-[#2C2723] border border-[#E8E0D5] hover:bg-[#EFE7DA] text-[11px] font-semibold"
                                                                : "rounded-full bg-[#EFE0D6] text-[#241914] border border-[#C66E4E]/35 hover:bg-[#EFE0D6] text-[11px] font-semibold"
                                                        }
                                                    >
                                                        {order.estadoPedido?.nombre ?? "PENDIENTE"}
                                                    </Badge>
                                                    <span className="font-serif text-base font-semibold text-[#241914] min-w-16 text-right">
                                                        Q{total.toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        </AccordionTrigger>

                                        <AccordionContent className="pt-3 pb-4 border-t border-[#E8E0D5] space-y-4">
                                            {/* Productos del pedido */}
                                            <div className="space-y-2">
                                                <p className="text-[11px] font-semibold text-[#8C7A6B] uppercase tracking-[0.14em]">
                                                    Detalle de productos
                                                </p>
                                                {order.orderItems.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="text-sm flex flex-col gap-1 bg-[#FCFAF7] border border-[#EFEAE0] p-3 rounded-xl"
                                                    >
                                                        <div className="flex justify-between font-medium text-[#241914]">
                                                            <span>
                                                                <span className="text-[#C66E4E] font-semibold">
                                                                    {item.quantity}x
                                                                </span>{" "}
                                                                {item.product?.name ?? "Producto"}
                                                            </span>
                                                            <span className="font-serif font-semibold">
                                                                Q{(Number(item.price) * item.quantity).toFixed(2)}
                                                            </span>
                                                        </div>

                                                        {item.exclusiones.length > 0 && (
                                                            <div className="flex items-start gap-1.5 text-xs text-[#C66E4E] mt-0.5">
                                                                <AlertCircle className="size-3.5 mt-0.5 shrink-0" />
                                                                <span>
                                                                    {item.exclusiones
                                                                        .map((e) => e.reason)
                                                                        .join(", ")}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Snapshot de entrega */}
                                            <div className="text-xs text-[#6E6259] space-y-1.5 pt-3 border-t border-[#E8E0D5]">
                                                <div className="flex items-start gap-2">
                                                    <MapPin className="size-3.5 shrink-0 text-[#C66E4E] mt-0.5" />
                                                    <span>
                                                        <strong className="text-[#241914]">
                                                            {order.addressAlias}:
                                                        </strong>{" "}
                                                        {order.addressStreet}, {order.municipioName}
                                                        {order.addressDetails
                                                            ? ` (${order.addressDetails})`
                                                            : ""}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Phone className="size-3.5 shrink-0 text-[#C66E4E]" />
                                                    <span>Tel: {order.phone}</span>
                                                </div>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                );
                            })}
                        </Accordion>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
}