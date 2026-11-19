"use client";

import ButtonX from "./button-x";
import { ShoppingBag, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useCart from "@/hooks/use-card";
import { DropdownMenuAvatar } from "@/components/avatar";

const NavActions = () => {
    const [mounted, setMounted] = useState(false);
    const cart = useCart();
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const loggedInStatus = localStorage.getItem("isLoggedIn") === "true";
        setIsLoggedIn(loggedInStatus);
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="flex items-center gap-x-2 shrink-0">
            {isLoggedIn ? (
                <DropdownMenuAvatar />
            ) : (
                <>
                    {/* En móvil (< sm) ocultamos Register para no saturar; en escritorio salen ambos */}
                    <ButtonX
                        onClick={() => router.push("/auth/register")}
                        className="hidden sm:flex items-center rounded-full bg-green-600 px-3 py-1.5 text-xs sm:text-sm"
                    >
                        Register
                    </ButtonX>

                    <ButtonX
                        onClick={() => router.push("/auth/login")}
                        className="flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-xs sm:text-sm"
                    >
                        <LogIn className="size-4 sm:hidden" />
                        <span>Login</span>
                    </ButtonX>
                </>
            )}

            <ButtonX
                className="flex items-center rounded-full bg-black px-3 sm:px-4 py-1.5 sm:py-2"
                onClick={() => router.push("/cart")}
            >
                <ShoppingBag size={18} color="white" />
                <span className="ml-1.5 text-xs sm:text-sm font-medium text-white">
                    {cart.items.length}
                </span>
            </ButtonX>
        </div>
    );
};

export default NavActions;