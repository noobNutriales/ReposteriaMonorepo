"use client";

import { NewPasswordForm } from "@/app/(routes)/auth/_components/new-password-form";
import { Suspense } from "react";

const NewPasswordPage = () => {
    return (
        <Suspense
            fallback={
                <div className="px-4 py-16 text-sm text-neutral-500">
                    Cargando carrito...
                </div>
            }
        >
            <NewPasswordForm />
        </Suspense>
    )
}

export default NewPasswordPage;