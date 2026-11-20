import { db } from "@/index";
import { categories, billboards as billboardsTable } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import CategoryForm from "./components/category-form";

interface CategoryPageProps {
    params: Promise<{
        categoryid: string;
    }>;
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
    const { categoryid } = await params;

    // 1. Consulta la categoría solo si no es la ruta de creación
    const categoryPromise =
        categoryid !== "new"
            ? db
                .select()
                .from(categories)
                .where(eq(categories.id, categoryid))
                .then((res) => res[0] || null)
            : Promise.resolve(null);

    const billboardsPromise = db
        .select()
        .from(billboardsTable)

    const [category, billboards] = await Promise.all([
        categoryPromise,
        billboardsPromise,
    ]);

    return (
        <div className="flex-col w-full">
            <div className="flex-1 space-y-4 p-8 pt-6">
                <CategoryForm initialData={category} billboards={billboards} />
            </div>
        </div>
    );
};

export default CategoryPage;