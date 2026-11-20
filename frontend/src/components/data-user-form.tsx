"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import { AddresSchema, type AddresSchematype } from "@/schemas/index";
import { DepartamentoWithMunicipios } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Formerrors } from "@/components/form-error";
import { FormSuccess } from "@/components/form-succes";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface DataFormProps {
    data: DepartamentoWithMunicipios[];
}

const DataUserForm = ({ data }: DataFormProps) => {
    const [serverError, setServerError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);
    const [selectedDeptoId, setSelectedDeptoId] = useState<string>("");
    const router = useRouter();

    const form = useForm<AddresSchematype>({
        resolver: zodResolver(AddresSchema),
        defaultValues: {
            alias: "",
            street: "",
            details: "",
            municipioId: "",
            isDefault: true,
        },
    });

    // 2. Derivamos los municipios según el departamento seleccionado
    const currentDepto = data.find((d) => d.id === selectedDeptoId);
    const availableMunicipios = currentDepto?.municipios ?? [];

    // 3. Manejador cuando cambia el departamento
    const handleDepartmentChange = (deptoId: string | null) => {
        setSelectedDeptoId(deptoId ?? "");
        form.setValue("municipioId", "", { shouldValidate: false });
    };

    const onSubmit = async (values: AddresSchematype) => {
        setServerError(null);
        setSuccessMessage(null);
        setIsPending(true);

        const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

        try {
            const res = await axios.post(`${baseUrl}/api/v1/addresses`, values, {
                withCredentials: true,
            });


            const responseData = res.data;

            if (responseData?.error) {
                setServerError(responseData.error);
                return;
            }

            setSuccessMessage(responseData?.message || "Dirección guardada correctamente");
            form.reset();
            setSelectedDeptoId("");
        } catch (err: any) {
            const errorMsg =
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Error de conexión con el servidor";
            setServerError(errorMsg);
        } finally {
            setIsPending(false);
            router.refresh();
        }
    };

    return (
        <Card className="w-full max-w-md flex-auto ">
            <CardHeader>
                <CardTitle>Direcciones</CardTitle>
                <CardDescription>Agregar Direcciones</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                    <FieldGroup>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Alias de la dirección */}
                            <Controller
                                name="alias"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="address-alias">Alias (Ej. Casa, Oficina)</FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-alias"
                                            placeholder="Casa"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            {/* Selector 1: Departamento (Estado local) */}
                            <Field>
                                <FieldLabel htmlFor="depto-select">Departamento</FieldLabel>
                                <Select
                                    disabled={isPending}
                                    value={selectedDeptoId}
                                    onValueChange={handleDepartmentChange}
                                >
                                    <SelectTrigger
                                        id="depto-select"
                                        aria-invalid={Boolean(form.formState.errors.municipioId && !selectedDeptoId)}
                                    >
                                        <SelectValue placeholder="Selecciona un departamento">
                                            {currentDepto?.name}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Departamentos</SelectLabel>
                                            {data.map((depto) => (
                                                <SelectItem key={depto.id} value={depto.id}>
                                                    {depto.name}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </Field>

                            {/* Selector 2: Municipio (Dependiente del Departamento) */}
                            <Controller
                                name="municipioId"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="municipio-select">Municipio</FieldLabel>
                                        <Select
                                            // Se deshabilita hasta que elijan un departamento
                                            disabled={isPending || !selectedDeptoId}
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger id="municipio-select" aria-invalid={fieldState.invalid}>
                                                <SelectValue placeholder={selectedDeptoId ? "Selecciona un municipio" : "Primero elige un departamento"}>
                                                    {availableMunicipios.find((m) => m.id === field.value)?.name}
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Municipios</SelectLabel>
                                                    {availableMunicipios.map((muni) => (
                                                        <SelectItem key={muni.id} value={muni.id}>
                                                            {muni.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            {/* Dirección exacta (calle, zona, número de casa) */}
                            <Controller
                                name="street"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="address-street">Dirección exacta</FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-street"
                                            placeholder="12 Calle 4-55 Zona 10"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            {/* Indicaciones / Referencias adicionales */}
                            <Controller
                                name="details"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid} className="md:col-span-2">
                                        <FieldLabel htmlFor="address-details">
                                            Referencias adicionales (Opcional)
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-details"
                                            placeholder="Portón negro frente al parque, tocar timbre 2"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                        </div>

                        {/* Checkbox para dirección predeterminada */}
                        <Controller
                            name="isDefault"
                            control={form.control}
                            render={({ field }) => (
                                <div className="flex items-center space-x-2 pt-2">
                                    <Checkbox
                                        id="is-default"
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                        disabled={isPending}
                                    />
                                    <label
                                        htmlFor="is-default"
                                        className="text-sm font-medium leading-none cursor-pointer"
                                    >
                                        Establecer como dirección predeterminada
                                    </label>
                                </div>
                            )}
                        />
                    </FieldGroup>

                    {serverError && <Formerrors message={serverError} />}
                    {successMessage && <FormSuccess message={successMessage} />}
                    <Button type="submit" disabled={isPending}>
                        {isPending ? "Guardando..." : "Guardar dirección"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default DataUserForm;