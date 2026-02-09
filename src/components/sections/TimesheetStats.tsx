import React from 'react';
import { useTimesheetStore } from '../../store/timesheetStore';
import { Card } from '../ui/Card';
import { Clock, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';

export const TimesheetStats: React.FC = () => {
    const { getTotalHours, getBillableHours, getNonBillableHours, getFilteredEntries } = useTimesheetStore();

    const totalHours = getTotalHours();
    const billableHours = getBillableHours();
    const nonBillableHours = getNonBillableHours();
    const utilizationRate = totalHours > 0 ? (billableHours / totalHours) * 100 : 0;

    const entries = getFilteredEntries();
    const pendingApprovals = entries.filter((e) => e.status === 'enviado').length;

    const stats = [
        {
            label: 'Total Horas',
            value: totalHours.toFixed(2),
            icon: Clock,
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/10',
        },
        {
            label: 'Horas Facturables',
            value: billableHours.toFixed(2),
            icon: DollarSign,
            color: 'text-corporate-emerald',
            bgColor: 'bg-corporate-emerald/10',
        },
        {
            label: 'Tasa de Utilización',
            value: `${utilizationRate.toFixed(1)}%`,
            icon: TrendingUp,
            color: utilizationRate >= 70 ? 'text-green-400' : 'text-corporate-emerald-light',
            bgColor: utilizationRate >= 70 ? 'bg-green-500/10' : 'bg-corporate-emerald/10',
        },
        {
            label: 'Pendientes Aprobación',
            value: pendingApprovals.toString(),
            icon: AlertCircle,
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/10',
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <Card key={index} hover={false}>
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm text-text-secondary mb-1">{stat.label}</p>
                                    <p className="text-2xl sm:text-3xl font-bold text-text-primary">{stat.value}</p>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                            <stat.icon className={stat.color} size={24} />
                        </div>
                    </div>
                </Card>
            ))}

            {/* Billable vs Non-Billable Breakdown */}
            {totalHours > 0 && (
                <Card hover={false} className="sm:col-span-2 lg:col-span-4">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Desglose de Horas</h3>
                    <div className="space-y-3">
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-text-secondary">Facturables</span>
                                <span className="text-sm font-medium text-corporate-emerald">
                                    {billableHours.toFixed(2)}h ({((billableHours / totalHours) * 100).toFixed(1)}%)
                                </span>
                            </div>
                            <div className="w-full bg-border-subtle rounded-full h-2">
                                <div
                                    className="bg-corporate-emerald rounded-full h-2 transition-all duration-300"
                                    style={{ width: `${(billableHours / totalHours) * 100}%` }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm text-text-secondary">No Facturables</span>
                                <span className="text-sm font-medium text-text-muted">
                                    {nonBillableHours.toFixed(2)}h ({((nonBillableHours / totalHours) * 100).toFixed(1)}%)
                                </span>
                            </div>
                            <div className="w-full bg-border-subtle rounded-full h-2">
                                <div
                                    className="bg-gray-500 rounded-full h-2 transition-all duration-300"
                                    style={{ width: `${(nonBillableHours / totalHours) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};
