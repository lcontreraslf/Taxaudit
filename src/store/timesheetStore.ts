import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TimeEntry, TimesheetStatus, ServiceType } from '../types';

interface TimesheetFilters {
    dateFrom?: string;
    dateTo?: string;
    clientId?: string;
    projectId?: string;
    status?: TimesheetStatus;
    billable?: boolean;
    serviceType?: ServiceType;
}

interface TimesheetState {
    entries: TimeEntry[];
    filters: TimesheetFilters;

    // Actions
    addEntry: (entry: Omit<TimeEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
    updateEntry: (id: string, updates: Partial<TimeEntry>) => boolean;
    deleteEntry: (id: string) => boolean;
    submitEntry: (id: string) => boolean;
    approveEntry: (id: string, approverId: string) => boolean;
    rejectEntry: (id: string) => boolean;

    // Filters
    setFilters: (filters: Partial<TimesheetFilters>) => void;
    clearFilters: () => void;

    // Getters
    getFilteredEntries: () => TimeEntry[];
    getEntryById: (id: string) => TimeEntry | undefined;
    getTotalHours: () => number;
    getBillableHours: () => number;
    getNonBillableHours: () => number;
}

// Mock data for development
const MOCK_ENTRIES: TimeEntry[] = [
    {
        id: '1',
        userId: '1',
        clientId: 'client-1',
        projectId: 'project-1',
        date: '2026-02-07',
        serviceType: 'impuestos',
        activity: 'Preparación declaración IVA',
        description: 'Revisión de facturas y preparación de declaración mensual de IVA para enero 2026',
        startTime: '09:00',
        endTime: '11:30',
        duration: 2.5,
        billable: true,
        status: 'aprobado',
        approvedBy: '1',
        approvedAt: '2026-02-07T12:00:00Z',
        notes: 'Cliente requiere copia certificada',
        createdAt: '2026-02-07T09:00:00Z',
        updatedAt: '2026-02-07T12:00:00Z',
    },
    {
        id: '2',
        userId: '1',
        clientId: 'client-2',
        projectId: 'project-2',
        date: '2026-02-06',
        serviceType: 'auditoria',
        activity: 'Revisión de estados financieros',
        description: 'Auditoría de balance general y estado de resultados Q4 2025',
        startTime: '14:00',
        endTime: '17:00',
        duration: 3.0,
        billable: true,
        status: 'enviado',
        notes: 'Pendiente aprobación del socio',
        createdAt: '2026-02-06T14:00:00Z',
        updatedAt: '2026-02-06T17:00:00Z',
    },
    {
        id: '3',
        userId: '1',
        clientId: 'client-1',
        projectId: 'project-3',
        date: '2026-02-05',
        serviceType: 'asesoria',
        activity: 'Reunión con cliente',
        description: 'Asesoría sobre planificación tributaria para el año fiscal 2026',
        startTime: '10:00',
        endTime: '11:00',
        duration: 1.0,
        billable: true,
        status: 'borrador',
        createdAt: '2026-02-05T10:00:00Z',
        updatedAt: '2026-02-05T11:00:00Z',
    },
    {
        id: '4',
        userId: '1',
        clientId: 'client-3',
        projectId: 'project-4',
        date: '2026-02-04',
        serviceType: 'contabilidad',
        activity: 'Conciliación bancaria',
        description: 'Conciliación de cuentas bancarias y registro de movimientos enero 2026',
        startTime: '09:00',
        endTime: '12:00',
        duration: 3.0,
        billable: false,
        status: 'borrador',
        notes: 'Trabajo interno de capacitación',
        createdAt: '2026-02-04T09:00:00Z',
        updatedAt: '2026-02-04T12:00:00Z',
    },
];

export const useTimesheetStore = create<TimesheetState>()(
    persist(
        (set, get) => ({
            entries: MOCK_ENTRIES,
            filters: {},

            addEntry: (entry) => {
                const newEntry: TimeEntry = {
                    ...entry,
                    id: `entry-${Date.now()}`,
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                set((state) => ({
                    entries: [...state.entries, newEntry],
                }));
            },

            updateEntry: (id, updates) => {
                const entry = get().entries.find((e) => e.id === id);

                // Only allow updates to draft entries
                if (!entry || entry.status !== 'borrador') {
                    return false;
                }

                set((state) => ({
                    entries: state.entries.map((e) =>
                        e.id === id
                            ? { ...e, ...updates, updatedAt: new Date().toISOString() }
                            : e
                    ),
                }));
                return true;
            },

            deleteEntry: (id) => {
                const entry = get().entries.find((e) => e.id === id);

                // Only allow deletion of draft entries
                if (!entry || entry.status !== 'borrador') {
                    return false;
                }

                set((state) => ({
                    entries: state.entries.filter((e) => e.id !== id),
                }));
                return true;
            },

            submitEntry: (id) => {
                const entry = get().entries.find((e) => e.id === id);

                // Only allow submission of draft entries
                if (!entry || entry.status !== 'borrador') {
                    return false;
                }

                set((state) => ({
                    entries: state.entries.map((e) =>
                        e.id === id
                            ? { ...e, status: 'enviado', updatedAt: new Date().toISOString() }
                            : e
                    ),
                }));
                return true;
            },

            approveEntry: (id, approverId) => {
                const entry = get().entries.find((e) => e.id === id);

                // Only allow approval of submitted entries
                if (!entry || entry.status !== 'enviado') {
                    return false;
                }

                set((state) => ({
                    entries: state.entries.map((e) =>
                        e.id === id
                            ? {
                                ...e,
                                status: 'aprobado',
                                approvedBy: approverId,
                                approvedAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString(),
                            }
                            : e
                    ),
                }));
                return true;
            },

            rejectEntry: (id) => {
                const entry = get().entries.find((e) => e.id === id);

                // Only allow rejection of submitted entries
                if (!entry || entry.status !== 'enviado') {
                    return false;
                }

                set((state) => ({
                    entries: state.entries.map((e) =>
                        e.id === id
                            ? { ...e, status: 'borrador', updatedAt: new Date().toISOString() }
                            : e
                    ),
                }));
                return true;
            },

            setFilters: (filters) => {
                set((state) => ({
                    filters: { ...state.filters, ...filters },
                }));
            },

            clearFilters: () => {
                set({ filters: {} });
            },

            getFilteredEntries: () => {
                const { entries, filters } = get();

                return entries.filter((entry) => {
                    if (filters.dateFrom && entry.date < filters.dateFrom) return false;
                    if (filters.dateTo && entry.date > filters.dateTo) return false;
                    if (filters.clientId && entry.clientId !== filters.clientId) return false;
                    if (filters.projectId && entry.projectId !== filters.projectId) return false;
                    if (filters.status && entry.status !== filters.status) return false;
                    if (filters.billable !== undefined && entry.billable !== filters.billable) return false;
                    if (filters.serviceType && entry.serviceType !== filters.serviceType) return false;
                    return true;
                });
            },

            getEntryById: (id) => {
                return get().entries.find((e) => e.id === id);
            },

            getTotalHours: () => {
                const filtered = get().getFilteredEntries();
                return filtered.reduce((sum, entry) => sum + entry.duration, 0);
            },

            getBillableHours: () => {
                const filtered = get().getFilteredEntries();
                return filtered
                    .filter((e) => e.billable)
                    .reduce((sum, entry) => sum + entry.duration, 0);
            },

            getNonBillableHours: () => {
                const filtered = get().getFilteredEntries();
                return filtered
                    .filter((e) => !e.billable)
                    .reduce((sum, entry) => sum + entry.duration, 0);
            },
        }),
        {
            name: 'timesheet-storage',
        }
    )
);
