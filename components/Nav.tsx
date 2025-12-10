'use client';

import React from 'react';
import { Button } from './ui/Button';

interface NavProps {
  onStartClick?: () => void;
  showStartOver?: boolean;
  onStartOver?: () => void;
}

export function Nav({ onStartClick, showStartOver, onStartOver }: NavProps) {
  return (
    <nav className="border-b border-soft-gray bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-xl font-semibold tracking-tight text-slate-900">
          Home<span className="text-blue-600">Gym</span>Config
        </div>
        <div className="hidden md:flex gap-6 items-center">
          {!showStartOver && (
            <>
              <a href="#how" className="text-slate hover:text-navy transition-colors">
                How it works
              </a>
              <a href="#faq" className="text-slate hover:text-navy transition-colors">
                FAQ
              </a>
              <Button onClick={onStartClick || (() => {})}>Start</Button>
            </>
          )}
          {showStartOver && onStartOver && (
            <Button variant="outline" onClick={onStartOver}>
              Start Over
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

