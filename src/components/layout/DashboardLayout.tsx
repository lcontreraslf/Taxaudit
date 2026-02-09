import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { DashboardHeader } from './DashboardHeader';
import { useUIStore } from '../../store/uiStore';

export const DashboardLayout: React.FC = () => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [pageTitle, setPageTitle] = useState('Dashboard');
    const isSidebarCollapsed = useUIStore((state) => state.isSidebarCollapsed);

    return (
        <div className="min-h-screen bg-corporate-dark dark:bg-corporate-dark bg-light-bg transition-colors duration-200">
            {/* Sidebar */}
            <Sidebar
                isMobileOpen={isMobileSidebarOpen}
                onMobileClose={() => setIsMobileSidebarOpen(false)}
            />

            {/* Main Content - Adjusts margin based on sidebar state */}
            <div className={`transition-all duration-300 ml-0 ${isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
                <DashboardHeader
                    onMenuClick={() => setIsMobileSidebarOpen(true)}
                    title={pageTitle}
                />

                {/* Page Content */}
                <main className="p-3 sm:p-4 lg:p-6">
                    <div className="bg-corporate-darker border border-border-light rounded-xl p-4 sm:p-6">
                        <Outlet context={{ setPageTitle }} />
                    </div>
                </main>
            </div>
        </div>
    );
};
