import { SectionWrapper } from "@/components/section-wrapper";
import { Container } from "@/components/ui/container";
import NoResult from "@/components/no-result";
import ProductCard from "@/components/ui/product-card";
import getLandingData from "@/actions/get-landing-data";
import { Separator } from "@/components/ui/separator";
import {ArrowRight, Sparkles} from "lucide-react"
import Image from 'next/image'
import Link from "next/link";

export default async function Sections() {
    const { sections, products, categories } = await getLandingData({
        isFeatured: true,
    });

    return (
        <div className="flex flex-col w-full">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center p-10">
                
                {/* <!-- Left Editorial Copy --> */}
                <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-800/40 border border-amber-900/10 text-xs font-semibold uppercase tracking-widest text-orange-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse"></span>
                        Horneado artesanal cada mañana
                    </div>

                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-900 leading-[1.12] tracking-tight">
                        El arte de la alta repostería, <span className="italic font-normal text-amber-600">hojaldre a hojaldre.</span>
                    </h1>

                    <p className="text-base sm:text-lg text-amber-800/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                        Fusionamos técnicas clásicas francesas con ingredientes orgánicos de temporada. Descubre éclairs sedosos, croissants de fermentación lenta de 48 horas y pasteles diseñados para celebrar tus momentos inolvidables.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                        <a href="/#productos" className="w-full sm:w-auto px-8 py-4 rounded-full bg-amber-900 hover:bg-amber-600/40 text-lime-50 font-medium text-sm tracking-wide transition-all duration-300 shadow-soft flex items-center justify-center gap-2 group">
                            <span>Explorar Menú</span>
                            <ArrowRight className="h-4 w-4"/>
                        </a>
                        <a href="#personalizados" className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-amber-200/50 text-amber-900 border border-amber-900/20 font-medium text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2">
                            <Sparkles className="h-4 w-4"/>
                            <span>Cotizar Pastel</span>
                        </a>
                    </div>
                </div>
                
                {/* <!-- Right Editorial Image Composition --> */}
                <div className="lg:col-span-6 relative">
                    <div className="relative mx-auto max-w-lg lg:max-w-none">
                    {/* Main Hero Image */}
                    <div className="rounded-[2rem] overflow-hidden shadow-soft aspect-4/5 sm:aspect-4/4 lg:aspect-4/5 relative group">
                        <Image
                        src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85"
                        alt="Croissants artesanales recién horneados"
                        width={1200}
                        height={1500}
                        priority
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 from-amber-950/40 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Floating Secondary Card */}
                    <div className="hidden sm:flex items-center gap-4 bg-cream-50/95 backdrop-blur-md p-4 rounded-2xl shadow-soft border border-espresso-900/10 absolute -bottom-6 -left-6 max-w-xs">
                        <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=300&q=80"
                            alt="Tarta de pistacho y frambuesa"
                            width={128}
                            height={128}
                            className="w-full h-full object-cover"
                        />
                        </div>
                        <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-caramel-600">
                            Edición de Temporada
                        </span>
                        <h3 className="font-serif font-bold text-espresso-900 text-sm">
                            Tarta Pistacho &amp; Frambuesa
                        </h3>
                        <p className="text-xs text-espresso-800/70 mt-0.5">
                            Crema diplomática y praliné tostado
                        </p>
                        </div>
                    </div>
                    </div>
                    </div>
                    </div> 

                   <section id="productos" className="w-full scroll-mt-32">
  <Separator orientation="horizontal" className="w-full" />
  <div className="w-full pr-1 sm:pr-2 pt-10">
    <div className="bg-[#F8F4EC]/70 pb-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
          Vitrina del Día
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mt-2">
          Nuestras Creaciones de Autor
        </h2>
        <p className="text-amber-800/75 mt-4 text-sm sm:text-base">
          Seleccionamos mantequilla DOP de Normandía, vainilla de Madagascar y chocolate de origen único para cada pieza.
        </p>
      </div>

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
</section>
            </Container>
        </div>
    );
}