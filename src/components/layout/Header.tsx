import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
    const { isMobileMenuOpen, isHeaderSolid, toggleMobileMenu, setHeaderSolid } = useUIStore();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setHeaderSolid(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [setHeaderSolid]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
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
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isHeaderSolid ? 'bg-[#0B1C2D] shadow-lg' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold text-corporate-emerald">TaxAudit</h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="text-white hover:text-corporate-emerald transition-colors duration-200 font-medium"
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                            Iniciar sesión
                        </Button>
                        <Button size="sm" onClick={() => navigate('/dashboard')}>
                            Registrarse
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className="md:hidden text-white hover:text-corporate-emerald transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>
        </header>
    );
};
