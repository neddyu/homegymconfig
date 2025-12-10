'use client';

import React from 'react';

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  className?: string;
  formatValue?: (value: number) => string;
}

export function Slider({
  min,
  max,
  step = 50,
  value,
  onChange,
  className = '',
  formatValue = (v) => `$${v.toLocaleString()}`,
}: SliderProps) {
  return (
    <div className={className}>
      <div className="mb-4">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-2 bg-soft-gray rounded-lg appearance-none cursor-pointer accent-accent-blue focus-ring"
        />
      </div>
      <div className="text-center">
        <span className="text-2xl font-bold text-navy">{formatValue(value)}</span>
      </div>
    </div>
  );
}

