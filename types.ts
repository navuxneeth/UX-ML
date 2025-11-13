// Fix: Import React to make its types available and resolve the JSX namespace error.
import type React from 'react';

export interface Feature {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

export interface Persona {
  name: string;
  age: number;
  occupation: string;
  bio: string;
  goals: string[];
  frustrations: string[];
  imageUrl: string;
}

export interface UserFlowStep {
  step: number;
  title: string;
  description: string;
}

export interface CopywritingResult {
  suggestions: string[];
}

export interface AccessibilityIssue {
  issueTitle: string;
  explanation: string;
  violates: string;
  suggestedCode: string;
}

export interface AccessibilityResult {
  issues: AccessibilityIssue[];
}
