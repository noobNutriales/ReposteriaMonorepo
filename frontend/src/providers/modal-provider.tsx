"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import usePreviewModal from "@/hooks/use-prewiew-modal";

const PreviewModal = dynamic(
    () => import("@/app/(routes)/product/_components/prewiev-modal"),
    {
        ssr: false,
        loading: () => (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                <div className="grid w-full max-w-4xl grid-cols-1 gap-6 rounded-xl bg-white p-6 sm:grid-cols-12">
                    <div className="aspect-square animate-pulse rounded-lg bg-gray-200 sm:col-span-5" />
                    <div className="space-y-4 sm:col-span-7">
                        <div className="h-7 w-2/3 animate-pulse rounded bg-gray-200" />
                        <div className="h-5 w-1/3 animate-pulse rounded bg-gray-200" />
                        <div className="h-24 w-full animate-pulse rounded bg-gray-200" />
                        <div className="h-10 w-40 animate-pulse rounded bg-gray-200" />
                    </div>
                </div>
            </div>
        ),
    }
);

const ModalProvider = () => {
    const [isMounted, setIsMounted] = useState(false);
    const isOpen = usePreviewModal((state) => state.isOpen);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted || !isOpen) return null;

    return <PreviewModal />;
};

export default ModalProvider;