'use client';

import React, { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { RadioGroup } from './ui/RadioGroup';
import { Slider } from './ui/Slider';
import { Goal, SpaceBucket, Experience, UserInputs } from '@/lib/types';

interface ConfiguratorWizardProps {
  onComplete: (inputs: UserInputs) => void;
}

const steps = [
  { id: 1, title: 'Primary Goal' },
  { id: 2, title: 'Budget' },
  { id: 3, title: 'Space' },
  { id: 4, title: 'Experience' },
  { id: 5, title: 'Existing Equipment' },
];

export function ConfiguratorWizard({ onComplete }: ConfiguratorWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [goal, setGoal] = useState<Goal>('Strength');
  const [budget, setBudget] = useState(1000);
  const [spaceBucket, setSpaceBucket] = useState<SpaceBucket>('100-200');
  const [experience, setExperience] = useState<Experience>('Intermediate');
  const [ownsEquipment, setOwnsEquipment] = useState(false);
  const [ownedNotes, setOwnedNotes] = useState('');

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete({
        goal,
        budget,
        spaceBucket,
        experience,
        ownsEquipment,
        ownedNotes,
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate">
            Step {currentStep} of {steps.length}
          </span>
          <span className="text-sm text-slate">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 bg-soft-gray rounded-full overflow-hidden">
          <div
            className="h-full bg-accent-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <Card className="mb-6 rounded-2xl shadow-md bg-white">
        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">What's your primary goal?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card
                onClick={() => setGoal('Strength')}
                selected={goal === 'Strength'}
                className="text-center rounded-2xl"
              >
                <div className="text-3xl mb-2">💪</div>
                <h3 className="font-bold text-lg mb-1 text-slate-900">Strength</h3>
                <p className="text-sm text-slate">Build muscle and power</p>
              </Card>
              <Card
                onClick={() => {}}
                selected={false}
                className="text-center opacity-50 cursor-not-allowed rounded-2xl"
              >
                <div className="text-3xl mb-2">🔥</div>
                <h3 className="font-bold text-lg mb-1 text-slate-900">CrossFit</h3>
                <p className="text-sm text-slate">Coming soon</p>
              </Card>
              <Card
                onClick={() => {}}
                selected={false}
                className="text-center opacity-50 cursor-not-allowed rounded-2xl"
              >
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="font-bold text-lg mb-1 text-slate-900">Conditioning</h3>
                <p className="text-sm text-slate">Coming soon</p>
              </Card>
              <Card
                onClick={() => {}}
                selected={false}
                className="text-center opacity-50 cursor-not-allowed rounded-2xl"
              >
                <div className="text-3xl mb-2">🏃</div>
                <h3 className="font-bold text-lg mb-1 text-slate-900">General Fitness</h3>
                <p className="text-sm text-slate">Coming soon</p>
              </Card>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">What's your budget?</h2>
            <Slider
              min={250}
              max={5000}
              step={50}
              value={budget}
              onChange={setBudget}
            />
            <div className="mt-6 flex justify-between text-sm text-slate">
              <span>$250</span>
              <span>$5,000+</span>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">How much space do you have?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(['<50', '50-100', '100-200', '200+'] as SpaceBucket[]).map((space) => (
                <Card
                  key={space}
                  onClick={() => setSpaceBucket(space)}
                  selected={spaceBucket === space}
                  className="text-center rounded-2xl"
                >
                  <div className="text-2xl mb-2">
                    {space === '<50' && '🏠'}
                    {space === '50-100' && '🏡'}
                    {space === '100-200' && '🏭'}
                    {space === '200+' && '🏢'}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{space} sq ft</h3>
                  <p className="text-sm text-slate">
                    {space === '<50' && 'Apartment corner'}
                    {space === '50-100' && 'Spare room'}
                    {space === '100-200' && 'Garage bay'}
                    {space === '200+' && 'Dedicated space'}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">What's your experience level?</h2>
            <RadioGroup
              name="experience"
              value={experience}
              onChange={(v) => setExperience(v as Experience)}
              options={[
                { value: 'Beginner', label: 'Beginner - New to strength training' },
                { value: 'Intermediate', label: 'Intermediate - 1-3 years experience' },
                { value: 'Advanced', label: 'Advanced - 3+ years, heavy lifting' },
              ]}
            />
          </div>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Do you already own equipment?</h2>
            <div className="space-y-4 mb-6">
              <label className="flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all border-soft-gray hover:border-slate">
                <input
                  type="radio"
                  name="ownsEquipment"
                  checked={!ownsEquipment}
                  onChange={() => setOwnsEquipment(false)}
                  className="mr-3 w-4 h-4 text-accent-blue focus-ring"
                />
                <span className="text-base font-medium">No, starting from scratch</span>
              </label>
              <label className="flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all border-soft-gray hover:border-slate">
                <input
                  type="radio"
                  name="ownsEquipment"
                  checked={ownsEquipment}
                  onChange={() => setOwnsEquipment(true)}
                  className="mr-3 w-4 h-4 text-accent-blue focus-ring"
                />
                <span className="text-base font-medium">Yes, I have some equipment</span>
              </label>
            </div>
            {ownsEquipment && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  What do you already have? (optional)
                </label>
                <textarea
                  value={ownedNotes}
                  onChange={(e) => setOwnedNotes(e.target.value)}
                  placeholder="e.g., I have a bench and some dumbbells..."
                  className="w-full px-4 py-3 border border-soft-gray rounded-lg focus-ring"
                  rows={4}
                />
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
          className="rounded-xl"
        >
          Back
        </Button>
        <Button onClick={handleNext} className="rounded-xl">
          {currentStep === steps.length ? 'Generate my setup' : 'Next'}
        </Button>
      </div>
    </div>
  );
}

