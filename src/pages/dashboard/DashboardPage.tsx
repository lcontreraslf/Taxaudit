import React, { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Clock, FolderKanban, Users, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/Card';

interface DashboardContextType {
    setPageTitle: (title: string) => void;
}

export const DashboardPage: React.FC = () => {
    const { setPageTitle } = useOutletContext<DashboardContextType>();

    useEffect(() => {
        setPageTitle('Dashboard');
    }, [setPageTitle]);

    const metrics = [
        {
            title: 'Horas Hoy',
            value: '6.5',
            unit: 'hrs',
            icon: Clock,
            change: '+12%',
            color: 'text-corporate-emerald'
        },
        {
            title: 'Horas Esta Semana',
            value: '32',
            unit: 'hrs',
            icon: TrendingUp,
            change: '+8%',
            color: 'text-blue-400'
        },
        {
            title: 'Proyectos Activos',
            value: '8',
            unit: '',
            icon: FolderKanban,
            change: '+2',
            color: 'text-green-400'
        },
        {
            title: 'Clientes Totales',
            value: '24',
            unit: '',
            icon: Users,
            change: '+3',
            color: 'text-purple-400'
        },
    ];

    return (
        <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <Card key={metric.title} className="p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-text-muted mb-1">{metric.title}</p>
                                    <div className="flex items-baseline gap-2">
                                        <h3 className={`text-3xl font-bold ${metric.color}`}>
                                            {metric.value}
                                        </h3>
                                        {metric.unit && (
                                            <span className="text-sm text-text-muted">{metric.unit}</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-green-400 mt-2">{metric.change} vs semana anterior</p>
                                </div>
                                <div className={`p-3 rounded-lg bg-border-subtle ${metric.color}`}>
                                    <Icon size={24} />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Welcome Message */}
            <Card className="p-8 text-center">
                <h2 className="text-2xl font-bold text-text-primary mb-2">
                    Bienvenido al Sistema de Gestión de Tiempos
                </h2>
                <p className="text-text-secondary">
                    Dashboard funcional en construcción. Los módulos completos estarán disponibles próximamente.
                </p>
            </Card>
        </div>
    );
};
