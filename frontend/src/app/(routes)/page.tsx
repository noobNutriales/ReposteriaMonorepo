import { SectionWrapper } from "@/components/section-wrapper";
import { Container } from "@/components/ui/container";
import NoResult from "@/components/no-result";
import ProductCard from "@/components/ui/product-card";
import getLandingData from "@/actions/get-landing-data";
import CategoryCard from "@/components/ui/card-categories";
import Heading from "@/components/heading";
import { Separator } from "@/components/ui/separator";

export default async function Sections() {
    const { sections, products, categories } = await getLandingData({
        isFeatured: true,
    });

    return (
        <div className="flex flex-col w-full">
            {sections.map((section: any) => (
                <SectionWrapper
                    key={section.key}
                    title={section.title}
                    subtitle={section.subtitle}
                >
                    <Container>
                        <div className="grid grid-cols-12 w-full gap-2 sm:gap-4 items-stretch">

                            {/* Izquierda: Productos */}
                            <div className="col-span-8 w-full pr-1 sm:pr-2">
                                <div className="bg-white pb-8">
                                    <h2 className="text-base sm:text-xl font-bold mb-3 sm:mb-4">
                                        Productos
                                    </h2>
                                    {products.length === 0 ? (
                                        <NoResult />
                                    ) : (
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
                                            {products.map((item) => (
                                                <ProductCard key={item.id} data={item} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Separador central solo en escritorio */}
                            <div className="hidden lg:flex lg:col-span-1 justify-center">
                                <Separator orientation="vertical" className="h-full" />
                            </div>

                            {/* Derecha (Lateral): Categorías */}
                            <div className="col-span-4 lg:col-span-3 w-full border-l lg:border-l-0 pl-2 sm:pl-3 lg:pl-0">
                                <div className="mb-3 sm:mb-4">
                                    <h3 className="text-base sm:text-xl font-bold lg:hidden">
                                        Categorías
                                    </h3>
                                    <div className="hidden lg:block">
                                        <Heading
                                            className="static"
                                            Title="Categorías Destacadas"
                                            Text="Destacado"
                                        />
                                    </div>
                                </div>

                                <div className="bg-white pb-8">
                                    {categories.length === 0 ? (
                                        <NoResult />
                                    ) : (
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-4">
                                            {categories.map((item) => (
                                                <CategoryCard key={item.id} data={item} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </Container>
                </SectionWrapper>
            ))}
        </div>
    );
}