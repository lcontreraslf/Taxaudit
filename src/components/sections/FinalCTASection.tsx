import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export const FinalCTASection: React.FC = () => {
    return (
        <section id="contact" className="py-24 bg-[#0B1C2D] bg-pattern">
            <Container>
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        ¿Listo para proteger su empresa?
                    </h2>
                    <p className="text-xl text-[#9CA3AF] mb-12 leading-relaxed">
                        Solicite un diagnóstico tributario gratuito y descubra cómo podemos ayudarle
                        a cumplir con el SII sin sorpresas
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Button size="lg">
                            Solicitar diagnóstico gratuito
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <Button variant="secondary" size="lg">
                            Agendar reunión
                        </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                        <div className="flex items-center justify-center gap-3 p-4 bg-[#111827]/50 border border-[#1F2937] rounded-lg">
                            <Mail className="w-5 h-5 text-corporate-emerald" />
                            <span className="text-[#9CA3AF]">contacto@taxaudit.cl</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 p-4 bg-[#111827]/50 border border-[#1F2937] rounded-lg">
                            <Phone className="w-5 h-5 text-corporate-emerald" />
                            <span className="text-[#9CA3AF]">+56 2 1234 5678</span>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};
