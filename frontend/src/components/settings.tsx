"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Formerrors } from "@/components/form-error";
import { FormSuccess } from "@/components/form-succes";
import { SettingsSchema, type SettingsSchemaType } from "@/schemas";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

interface SettingsFormProps {
    user: {
        name?: string | null;
        email?: string | null;
        emailVerified?: boolean | null;
    };
}

export function SettingsForm({ user }: SettingsFormProps) {
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);

    const form = useForm<SettingsSchemaType>({
        resolver: zodResolver(SettingsSchema),
        defaultValues: {
            name: user?.name ?? "",
            email: user?.email ?? "",
            password: "",
            newPassword: "",
        },
    });

    const onSubmit = async (values: SettingsSchemaType) => {
        setServerError(null);
        setSuccessMessage(null);
        setIsPending(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const clientOrigin =
            typeof window !== "undefined" ? window.location.origin : "http://localhost:3001";
        try {
            const response = await fetch(`${apiUrl}/api/v1/auth/settings-user`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "X-Client-Origin": clientOrigin,
                },
                body: JSON.stringify(values),
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                setServerError(data.error || "Ocurrió un error en Registro");
                return;
            }

            setSuccessMessage(data.message);
        } catch {
            setServerError("Error de conexión con el servidor");
        } finally {
            setIsPending(false);
            router.refresh();
        }
    };

    const inputClass =
        "bg-[#FAF7F2] border-[#E8E0D5] text-[#2C2723] placeholder:text-[#9A8A7C] focus-visible:border-[#C66E4E] focus-visible:ring-[#C66E4E]/30 rounded-xl";

    return (
        <Card className="w-full max-w-md flex-auto bg-[#FCFAF7] border-[#E8E0D5] rounded-3xl shadow-[0_2px_12px_rgba(44,39,35,0.04)]">
            <CardHeader className="border-b border-[#EFEAE0] pb-4">
                <CardTitle className="font-serif text-2xl text-[#241914]">
                    Configuración
                </CardTitle>
                <CardDescription className="text-[#6E6259]">
                    Actualiza tus datos personales y contraseña
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-5">
                <form
                    id="form-rhf-settings"
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                >
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="form-rhf-register-name"
                                        className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                    >
                                        Nombre
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-register-name"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="John Doe"
                                        type="text"
                                        autoComplete="off"
                                        className={inputClass}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="form-rhf-register-email"
                                        className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                    >
                                        Email
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-register-email"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="JoDoe@example.com"
                                        type="email"
                                        autoComplete="off"
                                        className={inputClass}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="form-rhf-register-password"
                                        className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                    >
                                        Password
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-register-password"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="********"
                                        type="password"
                                        autoComplete="off"
                                        className={inputClass}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="newPassword"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel
                                        htmlFor="form-rhf-register-newPassword"
                                        className="text-[#2C2723] text-xs font-semibold uppercase tracking-wider"
                                    >
                                        Nueva Password
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-register-newPassword"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="********"
                                        type="password"
                                        autoComplete="off"
                                        className={inputClass}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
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
                        {isPending ? "Actualizando..." : "Actualizar Configuración"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}