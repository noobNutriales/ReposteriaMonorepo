import { Suspense } from "react";
import { getUserProfile } from "@/actions/get-user";
import getLocations from "@/actions/get-locations";
import { getMyaddresses } from "@/actions/get-my-addresses";
import { SettingsForm } from "@/components/settings";
import DataUserForm from "@/components/data-user-form";
import DataUser from "@/components/data-user";

function CardSkeleton() {
    return (
        <div className="w-full max-w-md flex-auto rounded-xl border bg-white p-6 space-y-4">
            <div className="h-6 w-40 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-56 animate-pulse rounded bg-gray-200" />
            <div className="space-y-3 pt-2">
                <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
                <div className="h-10 w-32 animate-pulse rounded bg-gray-200" />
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
        <div className="flex flex-col lg:flex-row items-stretch gap-4 p-4">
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
    );
}