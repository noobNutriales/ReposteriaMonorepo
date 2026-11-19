"use client";

import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export const Social = () => {
    return (
        <div className="flex items-center gap-3 w-full">
            <Button
                type="button"
                variant="outline"
                className="flex-1"
            >
                <FcGoogle className="size-5" />
            </Button>
            <Button
                type="button"
                variant="outline"
                className="flex-1"
            >
                <FaGithub className="size-5" />
            </Button>
        </div>
    );
};