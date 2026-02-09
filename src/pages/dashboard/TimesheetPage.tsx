import React, { useState } from 'react';
import { TimesheetStats } from '../../components/sections/TimesheetStats';
import { TimesheetList } from '../../components/sections/TimesheetList';
import { TimesheetForm } from '../../components/sections/TimesheetForm';
import { Button } from '../../components/ui/Button';
import { Plus } from 'lucide-react';

export const TimesheetPage: React.FC = () => {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Registro de Tiempo</h1>
                    <p className="text-sm sm:text-base text-text-secondary mt-1">
                        Registra y gestiona tus horas de trabajo profesional
                    </p>
                </div>
                <Button
                    variant="primary"
                    onClick={() => setShowForm(true)}
                >
                    <Plus size={20} />
                    Nueva Entrada
                </Button>
            </div>

            {/* Statistics */}
            <TimesheetStats />

            {/* Timesheet List */}
            <TimesheetList />

            {/* Form Modal */}
            {showForm && (
                <TimesheetForm onClose={() => setShowForm(false)} />
            )}
        </div>
    );
};
