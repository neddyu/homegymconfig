import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
}

export function Card({ children, className = '', onClick, selected }: CardProps) {
  const baseStyles = 'bg-white rounded-2xl shadow-sm border border-soft-gray p-6 transition-all';
  const interactiveStyles = onClick ? 'cursor-pointer hover:shadow-md hover:border-blue-600' : '';
  const selectedStyles = selected ? 'border-blue-600 border-2 shadow-md' : '';

  return (
    <div
      className={`${baseStyles} ${interactiveStyles} ${selectedStyles} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
    >
      {children}
    </div>
  );
}

