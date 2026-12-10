"use client"

import { useEffect, useState } from "react";

function formatCurrency(value: number) {
    return new Intl.NumberFormat("es-GT", {
        style: "currency",
        currency: "GTQ",
    }).format(value);
}

interface CurrencyProps {
    value: number | string;
}

const Currency = ({ value }: CurrencyProps) => {

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="font-semibold text-amber-800">
            {formatCurrency(Number(value))}
        </div>
    )
};

export default Currency;
