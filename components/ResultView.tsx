'use client';

import React, { useState } from 'react';
import { RecommendedSetup } from '@/lib/types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface ResultViewProps {
  setup: RecommendedSetup;
  inputs: {
    goal: string;
    budget: number;
    spaceBucket: string;
    experience: string;
  };
}

export function ResultView({ setup, inputs }: ResultViewProps) {
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stub: In real app, this would call an API
    console.log('Email submitted:', email);
    setEmailSubmitted(true);
  };

  const handlePDFPurchase = () => {
    // Stub: In real app, this would redirect to payment
    window.location.href = '/api/purchase-pdf?stub=true';
    alert('PDF purchase stub - would redirect to payment in production');
  };

  const products = [
    { key: 'rack' as const, label: 'Rack / Stand' },
    { key: 'barbell' as const, label: 'Barbell' },
    { key: 'plates' as const, label: 'Plates / Dumbbells' },
    { key: 'bench' as const, label: 'Bench' },
    { key: 'accessory' as const, label: 'Accessory' },
  ].filter(({ key }) => setup[key]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Your custom home gym setup
        </h1>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
            {inputs.goal}
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
            ${inputs.budget.toLocaleString()} budget
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
            {inputs.spaceBucket} sq ft
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
            {inputs.experience}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {products.map(({ key, label }) => {
            const product = setup[key];
            if (!product) return null;

            return (
              <Card key={key} className="rounded-2xl">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate mb-1">{label}</div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">
                      {product.name} by {product.brand}
                    </h3>
                    <p className="text-slate mb-3">{product.why || product.notes}</p>
                    <div className="text-2xl font-bold text-slate-900">
                      ${product.estPrice.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <Button
                      onClick={() => window.open(product.url, '_blank')}
                      className="w-full md:w-auto rounded-xl"
                    >
                      View Product →
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-8 space-y-6">
            {/* Total Cost */}
            <Card className="rounded-2xl">
              <h3 className="text-lg font-bold mb-2 text-slate-900">Estimated Total</h3>
              <div className="text-3xl font-bold text-blue-600 mb-4">
                ${setup.totalEstPrice.toLocaleString()}
              </div>
              <p className="text-sm text-slate">
                Prices are estimates. Actual prices may vary.
              </p>
            </Card>

            {/* PDF Upsell */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-600 rounded-2xl">
              <h3 className="text-lg font-bold mb-2 text-slate-900">Get the Blueprint</h3>
              <p className="text-sm text-slate mb-4">
                Download this setup as a beautiful one-page PDF with all product links,
                setup tips, and a 30-day workout plan.
              </p>
              <Button onClick={handlePDFPurchase} className="w-full rounded-xl">
                Download as PDF – $9
              </Button>
            </Card>

            {/* Email Capture */}
            <Card className="rounded-2xl">
              <h3 className="text-lg font-bold mb-2 text-slate-900">Price Drop Alerts</h3>
              <p className="text-sm text-slate mb-4">
                Get notified when products in this setup go on sale.
              </p>
              {emailSubmitted ? (
                <div className="text-sm text-green-600 font-medium">
                  ✓ You're subscribed! We'll email you when prices drop.
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-2 border border-soft-gray rounded-xl mb-3 focus-ring"
                  />
                  <Button type="submit" variant="secondary" className="w-full rounded-xl">
                    Subscribe
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

