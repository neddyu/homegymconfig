import React from 'react';

interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function RadioGroup({ name, options, value, onChange, className = '' }: RadioGroupProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
            value === option.value
              ? 'border-blue-600 bg-blue-50'
              : 'border-soft-gray hover:border-slate'
          } ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => !option.disabled && onChange(option.value)}
            disabled={option.disabled}
            className="mr-3 w-4 h-4 text-accent-blue focus-ring"
          />
          <span className="text-base font-medium">{option.label}</span>
        </label>
      ))}
    </div>
  );
}

