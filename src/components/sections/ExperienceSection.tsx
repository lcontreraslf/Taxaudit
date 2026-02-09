import React from 'react';
import { Award, Users, Briefcase } from 'lucide-react';
import { Container } from '../ui/Container';
import { useCompanyStats } from '../../hooks/useCompanyStats';

export const ExperienceSection: React.FC = () => {
    const { data: stats, isLoading } = useCompanyStats();

    const metrics = [
        {
            icon: Briefcase,
            value: stats?.yearsOfExperience || 0,
            suffix: '+',
            label: 'Años de experiencia',
        },
        {
            icon: Users,
            value: stats?.clientsServed || 0,
            suffix: '+',
            label: 'Clientes satisfechos',
        },
        {
            icon: Award,
            value: stats?.certifiedSpecialists || 0,
            suffix: '',
            label: 'Especialistas certificados',
        },
    ];

    return (
        <section id="experience" className="py-24 bg-[#111827]">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Experiencia que <span className="text-gradient">respalda</span>
                    </h2>
                    <p className="text-lg text-[#9CA3AF] max-w-2xl mx-auto">
                        Años de trayectoria protegiendo empresas chilenas ante el SII
                    </p>
                </div>

                {isLoading ? (
                    <div className="text-center text-[#9CA3AF]">Cargando estadísticas...</div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {metrics.map((metric, index) => {
                            const Icon = metric.icon;
                            return (
                                <div
                                    key={index}
                                    className="text-center p-8 bg-[#0B1C2D] border border-[#1F2937] rounded-xl hover:border-corporate-emerald/30 transition-all duration-300"
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-corporate-emerald/10 rounded-full mb-4">
                                        <Icon className="w-8 h-8 text-corporate-emerald" />
                                    </div>
                                    <div className="text-4xl sm:text-5xl font-bold text-corporate-emerald mb-2">
                                        {metric.value}{metric.suffix}
                                    </div>
                                    <div className="text-lg text-[#9CA3AF]">{metric.label}</div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </Container>
        </section>
    );
};
