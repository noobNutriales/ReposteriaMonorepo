// src/app/(routes)/products/[productid]/page.tsx
import getProduct from "@/actions/get-product";
import getProducts from "@/actions/get-products";
import { Container } from "@/components/ui/container";
import ProducList from "../_components/products-list";
import Gallery from "@/components/gallery";
import Info from "@/app/(routes)/product/_components/info";


interface ProductPageProps {
    params: Promise<{ productid: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {

    const { productid } = await params;

    const product = await getProduct(productid);

    if (!product) return null;

    const relatedProducts = await getProducts({
        categoryid: product?.category?.id,
    });

    return (
        <div className="bg-[#FAF7F2]">
            <Container>
                <div className="px-4 py-10 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8">
                        <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
                            <Gallery images={product?.images || []} />
                        </div>
                        <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
                            <div className="lg:col-span-4">
                                <Info data={product} />
                            </div>
                        </div>
                    </div>
                    <hr className="my-10" />
                    <ProducList title="Productos Relacionados" items={relatedProducts} />
                </div>
            </Container>
        </div>
    );
}