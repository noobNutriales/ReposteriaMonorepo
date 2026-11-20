import { db } from "@/index";
import { billboards } from "@/lib/db/schema";
import BillboardClient from "./components/main-client";
import { desc } from "drizzle-orm";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

const BillboardsPage = async () => {

    const user = await getCurrentUser();

    if (!user) {
        redirect("/auth/register");
    }

    if (user.rol !== "ADMIN") {
        redirect("/auth/login")
    }


    const billboardsList = await db
        .select()
        .from(billboards)
        .orderBy(desc(billboards.createdAt));

    const formattedBillboards = billboardsList.map((item) => ({
        id: item.id,
        label: item.label,
        createdAt: format(item.createdAt, "dd 'de' MMMM 'de' yyyy", { locale: es }),
    }));


    return (
        <div className="flex-col w-full">
            <div className="flex-col-1 items-center justify-between w-full px-6 py-6">
                <BillboardClient data={formattedBillboards} />
            </div>
        </div>
    )
}

export default BillboardsPage;