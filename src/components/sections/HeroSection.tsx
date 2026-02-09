import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export const HeroSection: React.FC = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative min-h-screen flex items-center bg-pattern pt-20">
            <div className="absolute inset-0 bg-gradient-dark opacity-95" />

            <Container className="relative z-10 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Content */}
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-corporate-emerald/10 border border-corporate-emerald/30 rounded-full">
                            <Shield className="w-4 h-4 text-corporate-emerald" />
                            <span className="text-sm text-corporate-emerald font-medium">Expertos en normativa chilena</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            Auditoría Tributaria{' '}
                            <span className="text-gradient">de Excelencia</span>
                        </h1>

                        <p className="text-lg md:text-xl text-[#9CA3AF] leading-relaxed">
                            Protegemos su empresa ante el SII con estrategias preventivas y defensa especializada.
                            Cumplimiento tributario sin sorpresas.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" onClick={() => scrollToSection('contact')}>
                                Solicitar diagnóstico gratuito
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="secondary" size="lg" onClick={() => scrollToSection('services')}>
                                Ver servicios
                            </Button>
                        </div>

                        {/* Trust Signals */}
                        <div className="flex flex-wrap gap-8 pt-4">
                            <div>
                                <div className="text-3xl font-bold text-corporate-emerald">15+</div>
                                <div className="text-sm text-[#9CA3AF]">Años de experiencia</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-corporate-emerald">250+</div>
                                <div className="text-sm text-[#9CA3AF]">Clientes atendidos</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-corporate-emerald">100%</div>
                                <div className="text-sm text-[#9CA3AF]">Confidencialidad</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Visual Element */}
                    <div className="hidden lg:block">
                        <div className="relative">
                            <div className="absolute inset-0 bg-corporate-emerald/20 blur-3xl rounded-full" />
                            <div className="relative bg-[#111827] border border-corporate-emerald/30 rounded-2xl p-8 shadow-2xl">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-corporate-emerald/20 rounded-lg flex items-center justify-center">
                                            <Shield className="w-6 h-6 text-corporate-emerald" />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-white">Auditoría Preventiva</div>
                                            <div className="text-sm text-[#9CA3AF]">Evite sanciones del SII</div>
                                        </div>
                                    </div>
                                    <div className="h-px bg-[#1F2937]" />
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-[#9CA3AF]">Cumplimiento tributario</span>
                                            <span className="text-corporate-emerald font-semibold">✓</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-[#9CA3AF]">Defensa ante fiscalizaciones</span>
                                            <span className="text-corporate-emerald font-semibold">✓</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-[#9CA3AF]">Planificación estratégica</span>
                                            <span className="text-corporate-emerald font-semibold">✓</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};
