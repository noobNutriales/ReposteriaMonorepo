import { Suspense } from "react";
import getProducts from "@/actions/get-products";
import getSizes from "@/actions/get-sizes";
import getCategory from "@/actions/get-category";
import { Container } from "@/components/ui/container";
import Billboard from "@/components/billboard";
import Filter from "./components/filtrer";
import NoResult from "@/components/no-result";
import ProductCard from "@/components/ui/product-card";
import MobilFilter from "./components/mobil-filtrer";

interface CategoryPageProps {
    params: Promise<{ categoryid: string }>;
    searchParams: Promise<{ sizeid?: string }>;
}

function ProductsGridSkeleton() {
    return (
        <div className="mt-6 lg:col-span-4 lg:mt-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square animate-pulse rounded-xl bg-gray-200" />
            ))}
        </div>
    );
}

async function CategoryProductsList({
    categoryid,
    sizeid,
}: {
    categoryid: string;
    sizeid?: string;
}) {
    const products = await getProducts({
        categoryid,
        sizeid,
    });

    return (
        <div className="mt-6 lg:col-span-4 lg:mt-0">
            {products.length === 0 && <NoResult />}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
                {products.map((item) => (
                    <ProductCard key={item.id} data={item} />
                ))}
            </div>
        </div>
    );
}

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
    const { categoryid } = await params;
    const { sizeid } = await searchParams;

    const [sizes, categories] = await Promise.all([
        getSizes(),
        getCategory(categoryid),
    ]);

    if (!categories) {
        return null;
    }

    return (
        <Container>
            <div className="bg-white">
                <Billboard data={categories.billboard} />
                <div className="px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="lg:grid lg:grid-cols-5 lg:gap-x-8">
                        <MobilFilter sizes={sizes} />
                        <div className="hidden lg:block">
                            <Filter
                                valuekey="sizeid"
                                name="Sizes"
                                data={sizes}
                            />
                        </div>

                        <Suspense fallback={<ProductsGridSkeleton />}>
                            <CategoryProductsList categoryid={categoryid} sizeid={sizeid} />
                        </Suspense>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default CategoryPage;