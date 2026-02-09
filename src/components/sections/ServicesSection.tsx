import React from 'react';
import { FileCheck, Shield, TrendingUp, Users } from 'lucide-react';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';

export const ServicesSection: React.FC = () => {
    const services = [
        {
            icon: FileCheck,
            title: 'Auditoría Tributaria',
            description: 'Revisión exhaustiva de su situación tributaria para identificar riesgos y oportunidades de optimización fiscal.',
        },
        {
            icon: Shield,
            title: 'Cumplimiento ante el SII',
            description: 'Aseguramos el cumplimiento de todas las obligaciones tributarias y normativas vigentes en Chile.',
        },
        {
            icon: TrendingUp,
            title: 'Planificación Tributaria',
            description: 'Estrategias legales para optimizar su carga tributaria y maximizar la eficiencia fiscal de su empresa.',
        },
        {
            icon: Users,
            title: 'Defensa en Fiscalizaciones',
            description: 'Representación especializada ante el SII en procesos de fiscalización y reclamos tributarios.',
        },
    ];

    return (
        <section id="services" className="py-24 bg-[#111827]">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Servicios <span className="text-gradient">Especializados</span>
                    </h2>
                    <p className="text-lg text-[#9CA3AF] max-w-2xl mx-auto">
                        Soluciones integrales en auditoría y cumplimiento tributario para empresas en Chile
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Card key={index}>
                                <div className="flex flex-col h-full">
                                    <div className="w-14 h-14 bg-corporate-emerald/10 rounded-lg flex items-center justify-center mb-4">
                                        <Icon className="w-7 h-7 text-corporate-emerald" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-[#9CA3AF] leading-relaxed flex-1">
                                        {service.description}
                                    </p>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
};
