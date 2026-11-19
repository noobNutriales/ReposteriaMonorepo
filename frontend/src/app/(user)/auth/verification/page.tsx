"use client"

import VerificationForm from "../_components/verification-form";
import { Suspense } from "react";

export default function VerificationPage() {
    return (
        <Suspense
            fallback={
                <div className="px-4 py-16 text-sm text-neutral-500">
                    Cargando verificacion...
                </div>
            }
        >
            <VerificationForm />
        </Suspense>
    );
}
