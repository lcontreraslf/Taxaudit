import React, { useState } from 'react';
import { useTimesheetStore } from '../../store/timesheetStore';
import { useAuthStore } from '../../store/authStore';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { TimesheetForm } from './TimesheetForm';
import { Edit2, Trash2, Send, CheckCircle, XCircle, Filter } from 'lucide-react';
import type { TimesheetStatus, ServiceType } from '../../types';

// Service type labels
const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
    auditoria: 'Auditoría',
    impuestos: 'Impuestos',
    contabilidad: 'Contabilidad',
    asesoria: 'Asesoría',
    consultoria: 'Consultoría',
    otros: 'Otros',
};

// Status labels and colors
const STATUS_CONFIG: Record<TimesheetStatus, { label: string; color: string }> = {
    borrador: { label: 'Borrador', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
    enviado: { label: 'Enviado', color: 'bg-corporate-emerald/20 text-corporate-emerald-light border-corporate-emerald/30' },
    aprobado: { label: 'Aprobado', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
};

// Mock clients for display
const MOCK_CLIENTS: Record<string, string> = {
    'client-1': 'Empresa ABC S.A.',
    'client-2': 'Comercial XYZ Ltda.',
    'client-3': 'Inversiones DEF SpA',
};

const MOCK_PROJECTS: Record<string, string> = {
    'project-1': 'Declaración IVA Mensual',
    'project-2': 'Auditoría Anual 2025',
    'project-3': 'Planificación Tributaria',
    'project-4': 'Contabilidad General',
};

export const TimesheetList: React.FC = () => {
    const { user } = useAuthStore();
    const {
        getFilteredEntries,
        deleteEntry,
        submitEntry,
        approveEntry,
        rejectEntry,
        filters,
        setFilters,
        clearFilters,
    } = useTimesheetStore();

    const [editingId, setEditingId] = useState<string | null>(null);
    const [showFilters, setShowFilters] = useState(false);

    const entries = getFilteredEntries();
    const isAdmin = user?.role === 'admin';

    const handleDelete = (id: string) => {
        if (window.confirm('¿Está seguro de eliminar esta entrada?')) {
            const success = deleteEntry(id);
            if (!success) {
                alert('Solo se pueden eliminar entradas en borrador');
            }
        }
    };

    const handleSubmit = (id: string) => {
        const success = submitEntry(id);
        if (!success) {
            alert('Solo se pueden enviar entradas en borrador');
        }
    };

    const handleApprove = (id: string) => {
        const success = approveEntry(id, user?.id || '1');
        if (!success) {
            alert('Solo se pueden aprobar entradas enviadas');
        }
    };

    const handleReject = (id: string) => {
        const success = rejectEntry(id);
        if (!success) {
            alert('Solo se pueden rechazar entradas enviadas');
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <div className="space-y-6">
            {/* Filters */}
            <Card hover={false}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
                        <Filter size={20} />
                        Filtros
                    </h3>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        {showFilters ? 'Ocultar' : 'Mostrar'}
                    </Button>
                </div>

                {showFilters && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-modal-text-primary mb-1.5">
                                Desde
                            </label>
                            <input
                                type="date"
                                value={filters.dateFrom || ''}
                                onChange={(e) => setFilters({ dateFrom: e.target.value })}
                                className="w-full px-4 py-2 bg-corporate-darker dark:bg-corporate-darker bg-light-bg-secondary border border-border-subtle dark:border-border-subtle border-light-border rounded-lg text-modal-text-primary dark:text-modal-text-primary text-light-text-primary placeholder-modal-text-secondary dark:placeholder-modal-text-secondary placeholder-light-text-muted focus:outline-none focus:ring-2 focus:ring-corporate-emerald [&::-webkit-calendar-picker-indicator]:rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-modal-text-primary mb-1.5">
                                Hasta
                            </label>
                            <input
                                type="date"
                                value={filters.dateTo || ''}
                                onChange={(e) => setFilters({ dateTo: e.target.value })}
                                className="w-full px-4 py-2 bg-corporate-darker dark:bg-corporate-darker bg-light-bg-secondary border border-border-subtle dark:border-border-subtle border-light-border rounded-lg text-modal-text-primary dark:text-modal-text-primary text-light-text-primary placeholder-modal-text-secondary dark:placeholder-modal-text-secondary placeholder-light-text-muted focus:outline-none focus:ring-2 focus:ring-corporate-emerald [&::-webkit-calendar-picker-indicator]:rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-modal-text-primary mb-1.5">
                                Estado
                            </label>
                            <select
                                value={filters.status || ''}
                                onChange={(e) => setFilters({ status: e.target.value as TimesheetStatus || undefined })}
                                className="w-full px-4 py-2 bg-corporate-darker border border-border-subtle rounded-lg text-modal-text-primary focus:outline-none focus:ring-2 focus:ring-corporate-emerald"
                            >
                                <option value="">Todos</option>
                                <option value="borrador">Borrador</option>
                                <option value="enviado">Enviado</option>
                                <option value="aprobado">Aprobado</option>
                            </select>
                        </div>
                        <div className="md:col-span-3 flex gap-2">
                            <Button variant="secondary" size="sm" onClick={clearFilters}>
                                Limpiar Filtros
                            </Button>
                        </div>
                    </div>
                )}
            </Card>

            {/* Entries List */}
            {entries.length === 0 ? (
                <Card hover={false}>
                    <div className="text-center py-12">
                        <p className="text-text-muted text-lg">No hay registros que coincidan con los filtros</p>
                    </div>
                </Card>
            ) : (
                <div className="space-y-4">
                    {/* Desktop Table */}
                    <div className="hidden md:block">
                        <Card hover={false}>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-border-subtle">
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Fecha</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Cliente</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Proyecto</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Servicio</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Actividad</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Horas</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Facturable</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Estado</th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-text-secondary">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {entries.map((entry) => (
                                            <tr key={entry.id} className="border-b border-border-subtle hover:bg-border-subtle/30 transition-colors">
                                                <td className="py-3 px-4 text-sm text-text-primary">{formatDate(entry.date)}</td>
                                                <td className="py-3 px-4 text-sm text-text-primary">{MOCK_CLIENTS[entry.clientId]}</td>
                                                <td className="py-3 px-4 text-sm text-text-primary">{MOCK_PROJECTS[entry.projectId]}</td>
                                                <td className="py-3 px-4 text-sm text-text-secondary">{SERVICE_TYPE_LABELS[entry.serviceType]}</td>
                                                <td className="py-3 px-4 text-sm text-text-primary max-w-xs truncate">{entry.activity}</td>
                                                <td className="py-3 px-4 text-sm text-text-primary font-medium">{entry.duration.toFixed(2)}h</td>
                                                <td className="py-3 px-4">
                                                    {entry.billable ? (
                                                        <span className="text-corporate-emerald text-sm">✓ Sí</span>
                                                    ) : (
                                                        <span className="text-text-muted text-sm">✗ No</span>
                                                    )}
                                                </td>
                                                <td className="py-3 px-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_CONFIG[entry.status].color}`}>
                                                        {STATUS_CONFIG[entry.status].label}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4">
                                                    <div className="flex items-center gap-2">
                                                        {entry.status === 'borrador' && (
                                                            <>
                                                                <button
                                                                    onClick={() => setEditingId(entry.id)}
                                                                    className="text-corporate-emerald hover:text-corporate-emerald-light transition-colors"
                                                                    title="Editar"
                                                                >
                                                                    <Edit2 size={16} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleDelete(entry.id)}
                                                                    className="text-red-500 hover:text-red-400 transition-colors"
                                                                    title="Eliminar"
                                                                >
                                                                    <Trash2 size={16} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleSubmit(entry.id)}
                                                                    className="text-blue-500 hover:text-blue-400 transition-colors"
                                                                    title="Enviar"
                                                                >
                                                                    <Send size={16} />
                                                                </button>
                                                            </>
                                                        )}
                                                        {entry.status === 'enviado' && isAdmin && (
                                                            <>
                                                                <button
                                                                    onClick={() => handleApprove(entry.id)}
                                                                    className="text-green-500 hover:text-green-400 transition-colors"
                                                                    title="Aprobar"
                                                                >
                                                                    <CheckCircle size={16} />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleReject(entry.id)}
                                                                    className="text-red-500 hover:text-red-400 transition-colors"
                                                                    title="Rechazar"
                                                                >
                                                                    <XCircle size={16} />
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </div>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-4">
                        {entries.map((entry) => (
                            <Card key={entry.id} hover={false}>
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <p className="text-sm text-text-secondary">{formatDate(entry.date)}</p>
                                            <h4 className="text-lg font-semibold text-text-primary mt-1">{entry.activity}</h4>
                                        </div>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_CONFIG[entry.status].color}`}>
                                            {STATUS_CONFIG[entry.status].label}
                                        </span>
                                    </div>

                                    <div className="space-y-1 text-sm">
                                        <p className="text-text-secondary">
                                            <span className="font-medium">Cliente:</span> {MOCK_CLIENTS[entry.clientId]}
                                        </p>
                                        <p className="text-text-secondary">
                                            <span className="font-medium">Proyecto:</span> {MOCK_PROJECTS[entry.projectId]}
                                        </p>
                                        <p className="text-text-secondary">
                                            <span className="font-medium">Servicio:</span> {SERVICE_TYPE_LABELS[entry.serviceType]}
                                        </p>
                                        <p className="text-text-primary font-medium">
                                            <span className="text-text-secondary font-normal">Duración:</span> {entry.duration.toFixed(2)}h
                                        </p>
                                        <p className="text-text-secondary">
                                            <span className="font-medium">Facturable:</span> {entry.billable ? '✓ Sí' : '✗ No'}
                                        </p>
                                    </div>

                                    {(entry.status === 'borrador' || (entry.status === 'enviado' && isAdmin)) && (
                                        <div className="flex gap-2 pt-2 border-t border-border-subtle">
                                            {entry.status === 'borrador' && (
                                                <>
                                                    <Button variant="ghost" size="sm" onClick={() => setEditingId(entry.id)}>
                                                        <Edit2 size={16} /> Editar
                                                    </Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDelete(entry.id)}>
                                                        <Trash2 size={16} /> Eliminar
                                                    </Button>
                                                    <Button variant="primary" size="sm" onClick={() => handleSubmit(entry.id)}>
                                                        <Send size={16} /> Enviar
                                                    </Button>
                                                </>
                                            )}
                                            {entry.status === 'enviado' && isAdmin && (
                                                <>
                                                    <Button variant="primary" size="sm" onClick={() => handleApprove(entry.id)}>
                                                        <CheckCircle size={16} /> Aprobar
                                                    </Button>
                                                    <Button variant="danger" size="sm" onClick={() => handleReject(entry.id)}>
                                                        <XCircle size={16} /> Rechazar
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Edit Form Modal */}
            {editingId && (
                <TimesheetForm
                    editEntryId={editingId}
                    onClose={() => setEditingId(null)}
                />
            )}
        </div>
    );
};
