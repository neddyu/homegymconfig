'use client';

import React, { useState } from 'react';
import { ConfiguratorWizard } from '@/components/ConfiguratorWizard';
import { ResultView } from '@/components/ResultView';
import { Nav } from '@/components/Nav';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { UserInputs, RecommendedSetup } from '@/lib/types';
import { chooseProducts } from '@/lib/logic';

export default function Home() {
  const [showWizard, setShowWizard] = useState(false);
  const [setup, setSetup] = useState<RecommendedSetup | null>(null);
  const [inputs, setInputs] = useState<UserInputs | null>(null);

  const handleWizardComplete = (userInputs: UserInputs) => {
    const recommended = chooseProducts(userInputs);
    setSetup(recommended);
    setInputs(userInputs);
    setShowWizard(false);
  };

  const handleStartOver = () => {
    setShowWizard(true);
    setSetup(null);
    setInputs(null);
  };

  if (setup && inputs) {
    return (
      <div className="min-h-screen bg-background">
        <Nav showStartOver onStartOver={handleStartOver} />
        <ResultView
          setup={setup}
          inputs={{
            goal: inputs.goal,
            budget: inputs.budget,
            spaceBucket: inputs.spaceBucket,
            experience: inputs.experience,
          }}
        />
      </div>
    );
  }

  if (showWizard) {
    return (
      <div className="min-h-screen bg-background py-12">
        <Nav />
        <ConfiguratorWizard onComplete={handleWizardComplete} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Nav onStartClick={() => setShowWizard(true)} />

      {/* Hero Section */}
      <section id="start" className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-slate-900">
              Build your perfect home gym in 30 seconds
            </h1>
            <p className="text-lg text-slate mb-8 leading-relaxed">
              Tell us your budget, space, and goals — we design your full equipment list
              with prices and links.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => setShowWizard(true)}>
                Start my setup
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  // Show example result
                  const exampleInputs: UserInputs = {
                    goal: 'Strength',
                    budget: 1500,
                    spaceBucket: '100-200',
                    experience: 'Intermediate',
                    ownsEquipment: false,
                  };
                  const exampleSetup = chooseProducts(exampleInputs);
                  setSetup(exampleSetup);
                  setInputs(exampleInputs);
                }}
              >
                See example result
              </Button>
            </div>
          </div>
          <div>
            <Card className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8">
              <div className="space-y-4">
                <div className="h-3 bg-soft-gray rounded-full w-3/4"></div>
                <div className="h-3 bg-soft-gray rounded-full w-1/2"></div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="h-20 bg-soft-gray rounded-xl"></div>
                  <div className="h-20 bg-soft-gray rounded-xl"></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Enter your space & budget</h3>
              <p className="text-slate">
                Tell us your available space, budget, and fitness goals.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Get a personalized equipment plan</h3>
              <p className="text-slate">
                We match you with the perfect equipment for your situation.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">Buy in one click</h3>
              <p className="text-slate">
                Purchase through our affiliate links and build your gym.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Configurator Anchor */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">Ready to build your gym?</h2>
          <Button size="lg" onClick={() => setShowWizard(true)}>
            Start my setup
          </Button>
        </div>
      </section>

      {/* Example Results Preview */}
      <section className="bg-soft-gray py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Example Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'PR-4000 Power Rack', brand: 'REP', price: 699 },
              { name: 'Ohio Bar', brand: 'Rogue', price: 285 },
              { name: 'Bumper Plate Set', brand: 'Rogue', price: 595 },
            ].map((item, i) => (
              <Card key={i}>
                <div className="text-sm text-slate mb-1">Equipment</div>
                <h3 className="text-lg font-bold mb-2">
                  {item.name} by {item.brand}
                </h3>
                <div className="text-xl font-bold text-accent-blue">
                  ${item.price.toLocaleString()}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-soft-gray bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-xl font-semibold tracking-tight text-slate-900 mb-4">
                Home<span className="text-blue-600">Gym</span>Config
              </div>
              <p className="text-sm text-slate">
                Build your perfect home gym in 30 seconds.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links</h4>
              <ul className="space-y-2 text-sm text-slate">
                <li>
                  <a href="#how" className="hover:text-navy">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-navy">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <p className="text-xs text-slate">
                We earn commissions from affiliate links. This helps us keep the
                service free. Prices are estimates and may vary.
              </p>
            </div>
          </div>
          <div className="text-center text-sm text-slate pt-8 border-t border-soft-gray">
            © {new Date().getFullYear()} HomeGymConfig. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

