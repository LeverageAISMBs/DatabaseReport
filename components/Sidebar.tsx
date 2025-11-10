
import React from 'react';
import { SectionId } from '../types';
import { NAV_LINKS } from '../constants';

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate }) => {
  return (
    <nav className="w-full md:w-64 flex-shrink-0 bg-stone-50 border-b md:border-b-0 md:border-r border-stone-200">
      <div className="p-4 md:sticky md:top-0 md:h-screen md:overflow-y-auto">
        <h2 className="text-xl font-bold text-cyan-800 mb-6 px-2">Database Report 2025</h2>
        <ul className="space-y-2">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`transition-all duration-200 ease-in-out block py-2.5 px-4 rounded-md ${
                  activeSection === link.id
                    ? 'bg-emerald-50 text-emerald-700 font-semibold border-r-4 border-emerald-600'
                    : 'text-gray-600 font-medium hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;
