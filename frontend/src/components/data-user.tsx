"use client";

import { MapPin, CheckCircle2 } from "lucide-react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export interface UserAddress {
    id: string;
    alias: string;
    street: string;
    details: string | null;
    isDefault: boolean;
    municipioId: string;
    userId: string;
    createdAt?: string | Date;
    municipio: {
        id: string;
        name: string;
        departamentoId: string;
    } | null;
}

interface DataUserProps {
    address: UserAddress[];
}

export default function DataUser({ address }: DataUserProps) {
    return (
        <Card className="w-full max-w-md flex-auto bg-[#FCFAF7] border-[#E8E0D5] rounded-3xl shadow-[0_2px_12px_rgba(44,39,35,0.04)]">
            <CardHeader className="border-b border-[#EFEAE0] pb-4">
                <CardTitle className="font-serif text-2xl text-[#241914]">
                    Mis Direcciones
                </CardTitle>
                <CardDescription className="text-[#6E6259]">
                    Direcciones guardadas para tus entregas
                </CardDescription>
            </CardHeader>

            <CardContent className="pt-5">
                {address.length === 0 ? (
                    <p className="text-sm text-[#6E6259] text-center py-8">
                        Aún no tienes direcciones guardadas.
                    </p>
                ) : (
                    <ScrollArea className="h-80 pr-3">
                        <div className="flex flex-col gap-3">
                            {address.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8E0D5]"
                                >
                                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFE7DA] text-[#C66E4E]">
                                        <MapPin className="size-4" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-serif text-base font-semibold text-[#241914] truncate">
                                                {item.alias}
                                            </p>
                                            {item.isDefault && (
                                                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#241914] bg-[#EFE0D6] border border-[#C66E4E]/30 px-2.5 py-0.5 rounded-full">
                                                    <CheckCircle2 className="size-3 text-[#C66E4E]" />
                                                    Principal
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-xs text-[#2C2723] mt-0.5">
                                            {item.street}
                                            {item.municipio?.name
                                                ? `, ${item.municipio.name}`
                                                : ""}
                                        </p>

                                        {item.details && (
                                            <p className="text-xs text-[#6E6259] mt-1">
                                                Ref: {item.details}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
}