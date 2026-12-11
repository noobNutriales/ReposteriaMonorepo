import { Suspense } from "react";
import { getUserProfile } from "@/actions/get-user";
import getLocations from "@/actions/get-locations";
import { getMyaddresses } from "@/actions/get-my-addresses";
import { SettingsForm } from "@/components/settings";
import DataUserForm from "@/components/data-user-form";
import DataUser from "@/components/data-user";
import { Container } from "@/components/ui/container";

function CardSkeleton() {
    return (
        <div className="w-full max-w-md flex-auto rounded-3xl border border-[#E8E0D5] bg-[#FCFAF7] p-6 space-y-4">
            <div className="h-6 w-40 animate-pulse rounded-lg bg-[#EFE7DA]" />
            <div className="h-4 w-56 animate-pulse rounded-lg bg-[#EFE7DA]" />
            <div className="space-y-3 pt-2">
                <div className="h-10 w-full animate-pulse rounded-xl bg-[#EFE7DA]" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-[#EFE7DA]" />
                <div className="h-10 w-32 animate-pulse rounded-full bg-[#EFE7DA]" />
            </div>
        </div>
    );
}

async function SettingsSection() {
    const user = await getUserProfile();
    return <SettingsForm user={user} />;
}

async function AddressFormSection() {
    const locations = await getLocations();
    return <DataUserForm data={locations} />;
}

async function AddressListSection() {
    const address = await getMyaddresses();
    return <DataUser address={address} />;
}

export default function Configuracion() {
    return (
        <div className="bg-[#FAF7F2] min-h-screen text-[#2C2723] py-8 sm:py-10">
            <Container>
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C7A6B]">
                            Mi Cuenta
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl text-[#241914] mt-1">
                            Configuración de Perfil y Entregas
                        </h1>
                    </div>

                    <div className="flex flex-col lg:flex-row items-stretch gap-5">
                        <Suspense fallback={<CardSkeleton />}>
                            <SettingsSection />
                        </Suspense>

                        <Suspense fallback={<CardSkeleton />}>
                            <AddressFormSection />
                        </Suspense>

                        <Suspense fallback={<CardSkeleton />}>
                            <AddressListSection />
                        </Suspense>
                    </div>
                </div>
            </Container>
        </div>
    );
}