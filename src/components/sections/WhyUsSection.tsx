import React from 'react';
import { Award, Eye, Lock, HeadphonesIcon } from 'lucide-react';
import { Container } from '../ui/Container';

export const WhyUsSection: React.FC = () => {
    const reasons = [
        {
            icon: Award,
            title: 'Especialización en normativa chilena',
            description: 'Conocimiento profundo de la legislación tributaria y las prácticas del SII.',
        },
        {
            icon: Eye,
            title: 'Enfoque preventivo',
            description: 'Identificamos y corregimos problemas antes de que se conviertan en sanciones.',
        },
        {
            icon: Lock,
            title: 'Confidencialidad absoluta',
            description: 'Protección total de la información sensible de su empresa.',
        },
        {
            icon: HeadphonesIcon,
            title: 'Soporte especializado',
            description: 'Equipo de profesionales certificados disponibles para asesoría continua.',
        },
    ];

    return (
        <section id="why-us" className="py-24 bg-[#0B1C2D]">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        ¿Por qué <span className="text-gradient">elegirnos?</span>
                    </h2>
                    <p className="text-lg text-[#9CA3AF] max-w-2xl mx-auto">
                        Nos diferenciamos por nuestra experiencia, profesionalismo y compromiso con el éxito de nuestros clientes
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {reasons.map((reason, index) => {
                        const Icon = reason.icon;
                        return (
                            <div
                                key={index}
                                className="flex gap-6 p-6 bg-[#111827]/50 border border-[#1F2937] rounded-xl hover:border-corporate-emerald/30 transition-all duration-300"
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 bg-corporate-emerald/10 rounded-lg flex items-center justify-center">
                                        <Icon className="w-8 h-8 text-corporate-emerald" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {reason.title}
                                    </h3>
                                    <p className="text-[#9CA3AF] leading-relaxed">
                                        {reason.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
};
