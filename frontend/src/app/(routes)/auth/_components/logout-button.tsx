"use client";

import { Button } from "@/components/ui/button";
import { LogOutIcon } from "lucide-react";

export function LogoutButton() {

    const handleLogout = async () => {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const clientOrigin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3001";
        try {
            await fetch(`${apiUrl}/api/v1/auth/logout`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ clientOrigin }),
                credentials: "include",
            });
        } catch (error) {
            console.error("Error al cerrar sesión en el servidor", error);
        } finally {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/";
        }
    };
    return (
        <Button onClick={handleLogout} variant="ghost" className="w-full justify-start">
            <LogOutIcon className="h-4 w-4" />
            Cerrar Sesión
        </Button>
    );
}