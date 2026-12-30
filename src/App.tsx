/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {IntroOverlay} from './components/IntroOverlay';
import {LeadFormSection} from './components/LeadFormSection';
import {PortfolioSection} from './components/PortfolioSection';
import {ProcessSection} from './components/ProcessSection';
import {ProjectPreviewModal} from './components/ProjectPreviewModal';
import {ServicesSection} from './components/ServicesSection';
import type {PortfolioProject, ServiceId} from './data/studio';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('websites');
  const [prefillProject, setPrefillProject] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<PortfolioProject | null>(null);

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    setPrefillProject(null);
    scrollToContact();
  };

  const handleOrderSimilar = (serviceId: ServiceId, projectTitle: string) => {
    setSelectedService(serviceId);
    setPrefillProject(projectTitle);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F3F1F5] text-[#292438] flex flex-col">
      <IntroOverlay />
      <Header onDiscussClick={scrollToContact} />

      <main className="flex-1">
        <Hero onDiscussClick={scrollToContact} />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection
          onOpenPreview={setActivePreview}
          onOrderSimilar={handleOrderSimilar}
        />
        <ProcessSection />
        <LeadFormSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          prefillProject={prefillProject}
        />
      </main>

      <Footer />

      <ProjectPreviewModal
        project={activePreview}
        onClose={() => setActivePreview(null)}
        onOrderSimilar={handleOrderSimilar}
      />
    </div>
  );
}
