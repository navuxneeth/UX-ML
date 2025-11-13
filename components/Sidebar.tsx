
import React from 'react';
import type { Feature } from '../types';
import { FEATURES } from '../constants';

interface SidebarProps {
  activeFeature: Feature;
  setActiveFeature: (feature: Feature) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeFeature, setActiveFeature }) => {
  return (
    <aside className="w-16 sm:w-64 bg-base-200 p-2 sm:p-4 flex flex-col space-y-2">
       <div className="flex items-center space-x-2 p-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
        </svg>
        <h1 className="text-xl font-bold text-white hidden sm:block">UX AI Toolkit</h1>
      </div>
      {FEATURES.map((feature) => (
        <button
          key={feature.id}
          onClick={() => setActiveFeature(feature)}
          className={`flex items-center space-x-3 p-3 rounded-lg w-full text-left transition-colors duration-200 ${
            activeFeature.id === feature.id
              ? 'bg-brand-primary text-white shadow-lg'
              : 'text-content-200 hover:bg-base-300 hover:text-white'
          }`}
        >
          {feature.icon}
          <span className="hidden sm:inline font-medium">{feature.name}</span>
        </button>
      ))}
    </aside>
  );
};
