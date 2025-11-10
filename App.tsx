
import React, { useState } from 'react';
import { SectionId } from './types';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.Home);

  const handleNavigate = (sectionId: SectionId) => {
    setActiveSection(sectionId);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="flex-grow p-6 md:p-10 lg:p-12 overflow-x-hidden">
        <MainContent activeSection={activeSection} />
      </main>
    </div>
  );
};

export default App;
