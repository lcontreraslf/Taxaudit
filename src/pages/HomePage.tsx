import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { WhyUsSection } from '../components/sections/WhyUsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { FinalCTASection } from '../components/sections/FinalCTASection';

export const HomePage: React.FC = () => {
    return (
        <main>
            <HeroSection />
            <ServicesSection />
            <WhyUsSection />
            <ExperienceSection />
            <FinalCTASection />
        </main>
    );
};
