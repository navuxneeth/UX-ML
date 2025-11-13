
import React from 'react';
import type { Feature } from './types';

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const FlowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const TextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

const AccessibilityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.5 21l-3-3m0 0l3-3m-3 3h6m3-12l3 3m0 0l-3 3m3-3h-6" transform="translate(-1.5, 0) scale(1.1)"/>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v1"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 17v1"/>
    </svg>
);

export const FEATURES: Feature[] = [
  { id: 'persona', name: 'Persona Generator', description: 'Create detailed user personas from a simple description.', icon: <UserIcon /> },
  { id: 'user-flow', name: 'User Flow Generator', description: 'Map out user journeys for any task or application.', icon: <FlowIcon /> },
  { id: 'copywriter', name: 'UI Copywriter', description: 'Generate engaging and effective microcopy for your UI components.', icon: <TextIcon /> },
  { id: 'accessibility', name: 'Accessibility Checker', description: 'Analyze HTML snippets for accessibility issues and get suggestions.', icon: <AccessibilityIcon /> },
];

export const TONES = ['Friendly', 'Professional', 'Playful', 'Formal', 'Empathetic', 'Direct'];
