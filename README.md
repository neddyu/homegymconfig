# HomeGymConfig

Build your perfect home gym in 30 seconds. Enter your budget, space, and goals — get a fully optimized equipment list with pricing and links.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
homegymconfig/
├── app/                    # Next.js app directory
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page + configurator
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── RadioGroup.tsx
│   │   └── Slider.tsx
│   ├── ConfiguratorWizard.tsx
│   └── ResultView.tsx
├── lib/                    # Business logic
│   ├── types.ts            # TypeScript types
│   ├── products.ts         # Product catalog
│   └── logic.ts            # Configuration logic
└── docs/                   # Documentation
    ├── google-sheets-backend.md
    └── roadmap-90-days.md
```

## Features

- ✅ 5-step wizard for user inputs
- ✅ Intelligent product matching based on budget, space, and experience
- ✅ Beautiful, responsive UI with Tailwind CSS
- ✅ Product recommendations with affiliate links
- ✅ PDF upsell placeholder
- ✅ Email capture for price alerts

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (recommended)

## Next Steps

See `docs/roadmap-90-days.md` for the complete launch plan.

## License

Private - All rights reserved

