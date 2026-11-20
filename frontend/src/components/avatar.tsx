"use client"

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LogoutButton } from "@/app/(routes)/auth/_components/logout-button"
import Link from "next/link";
import { UserIcon, HistoryIcon } from "lucide-react";


export function DropdownMenuAvatar() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="rounded-full"><Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                <AvatarFallback>LR</AvatarFallback>
            </Avatar></Button>} />
            <DropdownMenuContent align="end">
                <DropdownMenuItem>
                    <LogoutButton />
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Link href="/configuracion">
                        <Button variant="ghost">
                            <UserIcon className="h-4 w-4" />
                            Configuración
                        </Button>
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Link href="/history">
                        <Button variant="ghost">
                            <HistoryIcon className="h-4 w-4" />
                            Historial
                        </Button>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
