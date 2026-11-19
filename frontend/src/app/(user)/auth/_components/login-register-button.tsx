"use client"
import ButtonX from "@/components/button-x";
import { useRouter } from "next/navigation";

export default function loginRegisterButton() {
    const router = useRouter();
    return (
        <div className="ml-auto flex items-center gap-x-4">

            <ButtonX
                onClick={() => router.push("/auth/register")}
                className="flex items-center rounded-full bg-green-500 px-4 py-2"
            >
                Register
            </ButtonX>

            <ButtonX
                onClick={() => router.push("/auth/login")}
                className="flex items-center rounded-full bg-blue-500 hover:bg-blue-600 px-4 py-2"
            >
                Login
            </ButtonX>
        </div>
    )
}
