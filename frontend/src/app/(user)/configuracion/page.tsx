import { getUserProfile } from "@/actions/get-user";
import { SettingsForm } from "@/components/settings";
import DataUserForm from "@/components/data-user-form";
import getLocations from "@/actions/get-locations";
import { getMyaddresses } from "@/actions/get-my-addresses";
import DataUser from "@/components/data-user";
import { Suspense } from "react";

export default async function Configuracion() {
    const [user, locations, address] = await Promise.all([
        getUserProfile(),
        getLocations(),
        getMyaddresses(),
    ]);

    return (
        <div className="flex flex-col lg:flex-row items-stretch gap-4 p-4">
            <Suspense
                fallback={
                    <div className="px-4 py-16 text-sm text-neutral-500">
                        Cargando carrito...
                    </div>
                }
            >
                <SettingsForm user={user} />
                <DataUserForm data={locations} />
                <DataUser address={address} />
            </Suspense>
        </div>
    );
}