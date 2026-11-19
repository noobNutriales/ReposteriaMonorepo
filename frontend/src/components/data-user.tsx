"use client";

import { MapPin, CheckCircle2 } from "lucide-react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";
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

export default function DataUse({ address }: DataUserProps) {
    return (
        <Card className="w-full max-w-md  flex-auto">
            <CardHeader>
                <CardTitle>Mis Direcciones</CardTitle>
                <CardDescription>
                    Direcciones guardadas para tus entregas
                </CardDescription>
            </CardHeader>

            <CardContent>
                {address.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">
                        Aún no tienes direcciones guardadas.
                    </p>
                ) : (
                    <ScrollArea className="h-80 pr-3">
                        <div className="flex flex-col gap-3">
                            {address.map((item) => (
                                <Item key={item.id} variant="outline">
                                    <ItemMedia>
                                        <MapPin className="size-5 text-primary" />
                                    </ItemMedia>

                                    <ItemContent>
                                        <ItemTitle>{item.alias}</ItemTitle>
                                        <ItemDescription>
                                            {item.street}
                                            {item.municipio?.name
                                                ? `, ${item.municipio.name}`
                                                : ""}
                                        </ItemDescription>
                                        {item.details && (
                                            <p className="text-xs text-muted-foreground mt-1">
                                                Ref: {item.details}
                                            </p>
                                        )}
                                    </ItemContent>

                                    {item.isDefault && (
                                        <ItemActions>
                                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                                                <CheckCircle2 className="size-3.5" />
                                                Principal
                                            </span>
                                        </ItemActions>
                                    )}
                                </Item>
                            ))}
                        </div>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
}