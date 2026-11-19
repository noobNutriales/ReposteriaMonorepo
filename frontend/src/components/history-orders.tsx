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
        <Card className="w-full flex-auto">
            <CardHeader>
                <CardTitle>Historial de Pedidos</CardTitle>
                <CardDescription>
                    Consulta el estado y detalle de tus compras anteriores
                </CardDescription>
            </CardHeader>

            <CardContent>
                {orders.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">
                        Aún no has realizado ningún pedido.
                    </p>
                ) : (
                    <ScrollArea className="h-105 pr-3">
                        <Accordion className="w-full space-y-2">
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

                                return (
                                    <AccordionItem
                                        key={order.id}
                                        value={order.id}
                                        className="border rounded-lg px-4"
                                    >
                                        <AccordionTrigger className="hover:no-underline py-3">
                                            <div className="flex flex-1 items-center justify-between gap-2 pr-2 text-left">
                                                <div className="flex items-center gap-3">
                                                    <Package className="size-4 text-primary shrink-0" />
                                                    <div>
                                                        <p className="text-sm font-medium">
                                                            {formattedDate}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {order.orderItems.length}{" "}
                                                            {order.orderItems.length === 1
                                                                ? "producto"
                                                                : "productos"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Badge variant={order.estadoPedido?.esFinal ? "secondary" : "default"}>
                                                        {order.estadoPedido?.nombre ?? "PENDIENTE"}
                                                    </Badge>
                                                    <span className="text-sm font-semibold min-w-16 text-right">
                                                        Q{total.toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                        </AccordionTrigger>

                                        <AccordionContent className="pt-2 pb-4 border-t space-y-4">
                                            {/* Productos del pedido */}
                                            <div className="space-y-2">
                                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                                    Detalle de productos
                                                </p>
                                                {order.orderItems.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="text-sm flex flex-col gap-1 bg-muted/40 p-2.5 rounded-md"
                                                    >
                                                        <div className="flex justify-between font-medium">
                                                            <span>
                                                                {item.quantity}x{" "}
                                                                {item.product?.name ?? "Producto"}
                                                            </span>
                                                            <span>
                                                                Q{(Number(item.price) * item.quantity).toFixed(2)}
                                                            </span>
                                                        </div>

                                                        {item.exclusiones.length > 0 && (
                                                            <div className="flex items-start gap-1.5 text-xs text-amber-600 dark:text-amber-400">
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
                                            <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t">
                                                <div className="flex items-center gap-1.5">
                                                    <MapPin className="size-3.5 shrink-0" />
                                                    <span>
                                                        <strong className="text-foreground">
                                                            {order.addressAlias}:
                                                        </strong>{" "}
                                                        {order.addressStreet}, {order.municipioName}
                                                        {order.addressDetails
                                                            ? ` (${order.addressDetails})`
                                                            : ""}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Phone className="size-3.5 shrink-0" />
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