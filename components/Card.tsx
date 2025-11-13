
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-base-200 p-6 rounded-lg border border-base-300 shadow-md ${className}`}>
      {children}
    </div>
  );
};
