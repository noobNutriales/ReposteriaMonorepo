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

    const currentDepto = data.find((d) => d.id === selectedDeptoId);
    const availableMunicipios = currentDepto?.municipios ?? [];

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

    const controlClass =
        "bg-[#FAF7F2] border-[#E8E0D5] text-[#2C2723] placeholder:text-[#9A8A7C] focus-visible:border-[#C66E4E] focus-visible:ring-[#C66E4E]/30 rounded-xl";

    return (
        <Card className="w-full max-w-md flex-auto bg-[#FCFAF7] border-[#E8E0D5] rounded-3xl shadow-[0_2px_12px_rgba(44,39,35,0.04)]">
            <CardHeader className="border-b border-[#EFEAE0] pb-4">
                <CardTitle className="font-serif text-2xl text-[#241914]">
                    Direcciones
                </CardTitle>
                <CardDescription className="text-[#6E6259]">
                    Agrega un punto de entrega para tus pedidos
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-5">
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full">
                    <FieldGroup>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Controller
                                name="alias"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="address-alias"
                                            className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                        >
                                            Alias (Ej. Casa, Oficina)
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-alias"
                                            placeholder="Casa"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                            className={controlClass}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            <Field>
                                <FieldLabel
                                    htmlFor="depto-select"
                                    className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                >
                                    Departamento
                                </FieldLabel>
                                <Select
                                    disabled={isPending}
                                    value={selectedDeptoId}
                                    onValueChange={handleDepartmentChange}
                                >
                                    <SelectTrigger
                                        id="depto-select"
                                        aria-invalid={Boolean(
                                            form.formState.errors.municipioId && !selectedDeptoId
                                        )}
                                        className={controlClass}
                                    >
                                        <SelectValue placeholder="Selecciona un departamento">
                                            {currentDepto?.name}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#FCFAF7] border-[#E8E0D5] text-[#2C2723]">
                                        <SelectGroup>
                                            <SelectLabel className="text-[#8C7A6B]">
                                                Departamentos
                                            </SelectLabel>
                                            {data.map((depto) => (
                                                <SelectItem key={depto.id} value={depto.id}>
                                                    {depto.name}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </Field>

                            <Controller
                                name="municipioId"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="municipio-select"
                                            className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                        >
                                            Municipio
                                        </FieldLabel>
                                        <Select
                                            disabled={isPending || !selectedDeptoId}
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger
                                                id="municipio-select"
                                                aria-invalid={fieldState.invalid}
                                                className={controlClass}
                                            >
                                                <SelectValue
                                                    placeholder={
                                                        selectedDeptoId
                                                            ? "Selecciona un municipio"
                                                            : "Primero elige un departamento"
                                                    }
                                                >
                                                    {
                                                        availableMunicipios.find(
                                                            (m) => m.id === field.value
                                                        )?.name
                                                    }
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#FCFAF7] border-[#E8E0D5] text-[#2C2723]">
                                                <SelectGroup>
                                                    <SelectLabel className="text-[#8C7A6B]">
                                                        Municipios
                                                    </SelectLabel>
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

                            <Controller
                                name="street"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel
                                            htmlFor="address-street"
                                            className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                        >
                                            Dirección exacta
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-street"
                                            placeholder="12 Calle 4-55 Zona 10"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                            className={controlClass}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="details"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field
                                        data-invalid={fieldState.invalid}
                                        className="md:col-span-2"
                                    >
                                        <FieldLabel
                                            htmlFor="address-details"
                                            className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                        >
                                            Referencias adicionales (Opcional)
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="address-details"
                                            placeholder="Portón negro frente al parque, tocar timbre 2"
                                            disabled={isPending}
                                            aria-invalid={fieldState.invalid}
                                            className={controlClass}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                        </div>

                        <Controller
                            name="isDefault"
                            control={form.control}
                            render={({ field }) => (
                                <div className="flex items-center space-x-2.5 pt-2">
                                    <Checkbox
                                        id="is-default"
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                        disabled={isPending}
                                        className="border-[#C66E4E]/60 data-[state=checked]:bg-[#C66E4E] data-[state=checked]:border-[#C66E4E]"
                                    />
                                    <label
                                        htmlFor="is-default"
                                        className="text-sm font-medium leading-none text-[#2C2723] cursor-pointer"
                                    >
                                        Establecer como dirección predeterminada
                                    </label>
                                </div>
                            )}
                        />
                    </FieldGroup>

                    {serverError && <Formerrors message={serverError} />}
                    {successMessage && <FormSuccess message={successMessage} />}

                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full rounded-full bg-[#241914] hover:bg-[#C66E4E] text-[#FAF7F2] font-medium transition-colors cursor-pointer"
                    >
                        {isPending ? "Guardando..." : "Guardar dirección"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default DataUserForm;