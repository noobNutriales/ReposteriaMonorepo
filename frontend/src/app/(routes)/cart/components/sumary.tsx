// src/app/(routes)/cart/components/sumary.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-hot-toast";

import useCart from "@/hooks/use-card";
import { UserAddress } from "@/types";
import { CheckoutOrderSchema, type CheckoutOrderType } from "@/schemas";
import Currency from "@/components/ui/currency";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SummaryProps {
    addresses: UserAddress[];
}

const Summary = ({ addresses }: SummaryProps) => {
    const router = useRouter();
    const items = useCart((state) => state.items);
    const removeAll = useCart((state) => state.removeAll);
    const [isPending, setIsPending] = useState(false);


    const defaultAddress =
        addresses.find((addr) => addr.isDefault)?.id ?? addresses[0]?.id ?? "";

    const form = useForm<CheckoutOrderType>({
        resolver: zodResolver(CheckoutOrderSchema),
        defaultValues: {
            addressId: defaultAddress,
            phone: "",
        },
    });

    // Mantiene actualizada la dirección por defecto si el usuario regresa tras crear una
    useEffect(() => {
        if (!form.getValues("addressId") && defaultAddress) {
            form.setValue("addressId", defaultAddress);
        }
    }, [defaultAddress, form]);

    // Cada item en useCart representa 1 unidad individual con sus propias exclusiones
    const totalPrice = items.reduce((total, item) => {
        return total + Number(item.price);
    }, 0);

    const watchedAddressId = form.watch("addressId");
    const selectedAddress = addresses.find((addr) => addr.id === watchedAddressId);

    const onCheckout = async (values: CheckoutOrderType) => {
        if (items.length === 0) return;

        setIsPending(true);
        const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

        // Mapeo exacto desde CartItem[] hacia CheckoutItemPayload[]
        const formattedItems = items.map((item) => ({
            productId: item.id,
            quantity: 1,
            exclusions: item.exclusions?.trim() || undefined,
        }));

        try {
            const res = await axios.post(
                `${baseUrl}/api/v1/orders`,
                {
                    addressId: values.addressId,
                    phone: values.phone,
                    items: formattedItems,
                },
                { withCredentials: true }
            );

            toast.success(res.data?.success || "¡Pedido registrado correctamente! Revisa tu correo");
            removeAll();
            router.push("/configuracion");
            router.refresh();
        } catch (err: any) {
            const errorMsg =
                err.response?.data?.error ||
                "No se pudo procesar el pedido. Verifica tu sesión.";
            toast.error(errorMsg);
        } finally {
            setIsPending(false);
        }
    };

    return (
        <div className="bg-[#F6F2EA] rounded-lg px-4 py-6 sm:p-6 lg:col-span-5 lg:p-8">
            <h2 className="text-lg font-medium text-amber-900">Datos de entrega y resumen</h2>

            <form onSubmit={form.handleSubmit(onCheckout)} className="mt-6 space-y-5">
                <FieldGroup>
                    <Controller
                        name="addressId"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className="text-amber-800" htmlFor="checkout-address">
                                    Dirección de entrega
                                </FieldLabel>

                                {addresses.length === 0 ? (
                                    <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md p-3">
                                        No tienes direcciones guardadas.{" "}
                                        <Link
                                            href="/configuracion"
                                            className="font-semibold underline"
                                        >
                                            Agrega una dirección aquí
                                        </Link>{" "}
                                        para continuar.
                                    </div>
                                ) : (
                                    <Select
                                        disabled={isPending}
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >

                                        <SelectTrigger id="checkout-address">
                                            <SelectValue placeholder="Selecciona una dirección">
                                                {selectedAddress
                                                    ? `${selectedAddress.alias} — ${selectedAddress.street}${selectedAddress.municipio?.name
                                                        ? ` (${selectedAddress.municipio.name})`
                                                        : ""
                                                    }`
                                                    : undefined}
                                            </SelectValue>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {addresses.map((addr) => (
                                                <SelectItem key={addr.id} value={addr.id}>
                                                    {addr.alias} — {addr.street}
                                                    {addr.municipio?.name
                                                        ? ` (${addr.municipio.name})`
                                                        : ""}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}

                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="phone"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className="text-amber-800" htmlFor="checkout-phone">
                                    Teléfono de contacto
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="checkout-phone"
                                    type="tel"
                                    placeholder="5544-3322"
                                    disabled={isPending || addresses.length === 0}
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />
                </FieldGroup>

                <Button
                    variant="link"
                    className="text-amber-900"
                    render={<Link href="/configuracion">Agregar una dirección nueva</Link>}
                />

                <div className="space-y-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                        <div className="text-base font-medium text-amber-900">
                            Total del pedido ({items.length}{" "}
                            {items.length === 1 ? "artículo" : "artículos"})
                        </div>
                        <Currency value={totalPrice.toString()} />
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={items.length === 0 || addresses.length === 0 || isPending}
                    className="bg-amber-900 w-full mt-4 cursor-pointer"
                >
                    {isPending ? "Procesando pedido..." : "Confirmar pedido"}
                </Button>
            </form>
        </div>
    );
};

export default Summary;