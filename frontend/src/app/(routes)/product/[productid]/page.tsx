import getProduct from "@/actions/get-product";
import getProducts from "@/actions/get-products";
import { Container } from "@/components/ui/container";
import ProducList from "../_components/products-list";
import Gallery from "@/components/gallery";
import Info from "@/app/(routes)/product/_components/info";

interface ProductPageProps {
    params: Promise<{ productid: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { productid } = await params;

    const product = await getProduct(productid);

    if (!product) return null;

    const relatedProducts = await getProducts({
        categoryid: product?.category?.id,
    });

    const filteredRelated = relatedProducts.filter(
        (item) => item.id !== product.id
    );

    return (
        <div className="bg-[#FAF7F2] min-h-screen text-[#2C2723]">
            <Container>
                <div className="px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
                    <div className="bg-[#FCFAF7] border border-[#E8E0D5] rounded-3xl p-4 sm:p-8 lg:p-10 shadow-[0_2px_14px_rgba(44,39,35,0.04)]">
                        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10">
                            <div>
                                <Gallery images={product?.images || []} />
                            </div>
                            <div className="mt-8 sm:mt-10 lg:mt-0">
                                <Info data={product} />
                            </div>
                        </div>
                    </div>

                    <hr className="my-12 border-[#E8E0D5]" />

                    <ProducList
                        title="Productos Relacionados"
                        items={filteredRelated}
                    />
                </div>
            </Container>
        </div>
    );
}