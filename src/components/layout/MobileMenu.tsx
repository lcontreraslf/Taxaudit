import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';

export const MobileMenu: React.FC = () => {
    const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            closeMobileMenu();
        }
    };

    const navItems = [
        { label: 'Inicio', id: 'hero' },
        { label: 'Servicios', id: 'services' },
        { label: 'Nosotros', id: 'why-us' },
        { label: 'Experiencia', id: 'experience' },
        { label: 'Contacto', id: 'contact' },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={closeMobileMenu}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#111827] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-[#1F2937]">
                        <h2 className="text-xl font-bold text-corporate-emerald">Menú</h2>
                        <button
                            onClick={closeMobileMenu}
                            className="text-white hover:text-corporate-emerald transition-colors"
                            aria-label="Close menu"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-6 py-8">
                        <ul className="space-y-4">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className="block w-full text-left text-lg text-white hover:text-corporate-emerald transition-colors py-3 border-b border-[#1F2937] hover:border-corporate-emerald/30"
                                    >
                                        {item.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="p-6 border-t border-[#1F2937] space-y-3">
                        <Button
                            variant="secondary"
                            className="w-full"
                            onClick={() => { navigate('/dashboard'); closeMobileMenu(); }}
                        >
                            Iniciar sesión
                        </Button>
                        <Button
                            className="w-full"
                            onClick={() => { navigate('/dashboard'); closeMobileMenu(); }}
                        >
                            Registrarse
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
};
