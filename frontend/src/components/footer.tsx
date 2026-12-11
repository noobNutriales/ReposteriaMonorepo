"use client";

import { useState } from "react";
import { Croissant, MapPin, Clock, Phone,  } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

export const Footer = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleNewsletter = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer
            id="ubicacion"
            className="bg-[#241914] text-[#FAF7F2]/80 pt-16 pb-10 border-t border-[#FAF7F2]/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F2]/10">
                    {/* Marca y Redes */}
                    <div className="lg:col-span-4 space-y-4">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-full bg-[#C66E4E] text-[#FAF7F2] flex items-center justify-center shrink-0">
                                <Croissant className="w-5 h-5" />
                            </div>
                            <span className="font-serif text-2xl font-bold text-[#FAF7F2]">
                                Éclair &amp; Migas
                            </span>
                        </div>

                        <p className="text-sm text-[#FAF7F2]/70 leading-relaxed max-w-sm">
                            Repostería artesanal contemporánea. Horneando recuerdos dulces con ingredientes nobles y respeto por el oficio.
                        </p>

                        <div className="flex items-center gap-3 pt-2">
                            <span
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full bg-[#FAF7F2]/5 hover:bg-[#C66E4E] flex items-center justify-center text-[#FAF7F2] transition-colors cursor-pointer"
                            >
                                <FaInstagram className="w-4 h-4" />
                            </span>
                            <span
                                aria-label="Facebook"
                                className="w-10 h-10 rounded-full bg-[#FAF7F2]/5 hover:bg-[#C66E4E] flex items-center justify-center text-[#FAF7F2] transition-colors cursor-pointer"
                            >
                                <FaFacebook className="w-4 h-4" />
                            </span>
                            <span
                                aria-label="Ubicación"
                                className="w-10 h-10 rounded-full bg-[#FAF7F2]/5 hover:bg-[#C66E4E] flex items-center justify-center text-[#FAF7F2] transition-colors cursor-pointer"
                            >
                                <MapPin className="w-4 h-4" />
                            </span>
                        </div>
                    </div>

                    {/* Ubicación y Horarios */}
                    <div className="lg:col-span-4 space-y-4">
                        <h4 className="font-serif text-lg font-bold text-[#FAF7F2]">
                            Visítanos
                        </h4>
                        <ul className="space-y-3 text-sm text-[#FAF7F2]/75">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-[#C66E4E] shrink-0 mt-1" />
                                <span>
                                    4a Avenida 12-45, Zona 10, Paseo de los Robles, Local 4
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-4 h-4 text-[#C66E4E] shrink-0 mt-1" />
                                <div>
                                    <p>Martes a Sábado: 7:30 AM – 7:30 PM</p>
                                    <p>Domingos: 8:00 AM – 4:00 PM (Lunes cerrado)</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-[#C66E4E] shrink-0" />
                                <span>+502 2368-9410</span>
                            </li>
                        </ul>
                    </div>

                    {/* Boletín */}
                    <div className="lg:col-span-4 space-y-4">
                        <h4 className="font-serif text-lg font-bold text-[#FAF7F2]">
                            Club de la Miga
                        </h4>
                        <p className="text-sm text-[#FAF7F2]/75">
                            Suscríbete para recibir aviso de nuestras ediciones limitadas de fin de semana y un 10% en tu primer pedido online.
                        </p>
                        <form onSubmit={handleNewsletter} className="flex gap-2">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@correo.com"
                                className="w-full px-4 py-3 rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/15 text-sm text-[#FAF7F2] placeholder-[#FAF7F2]/40 focus:outline-none focus:border-[#C66E4E]"
                            />
                            <button
                                type="submit"
                                className="px-5 py-3 rounded-full bg-[#C66E4E] hover:bg-[#b55e3f] text-[#FAF7F2] text-sm font-semibold transition-colors shrink-0 cursor-pointer"
                            >
                                Unirme
                            </button>
                        </form>
                        {subscribed && (
                            <p className="text-xs text-[#EFE0D6]">
                                ¡Gracias por unirte al Club de la Miga!
                            </p>
                        )}
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FAF7F2]/50 gap-4">
                    <p>&copy; 2026 Éclair &amp; Migas Atelier Sucré. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <span className="hover:text-[#FAF7F2] transition-colors cursor-pointer">
                            Alérgenos
                        </span>
                        <span className="hover:text-[#FAF7F2] transition-colors cursor-pointer">
                            Política de Privacidad
                        </span>
                        <span className="hover:text-[#FAF7F2] transition-colors cursor-pointer">
                            Términos de Entrega
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};