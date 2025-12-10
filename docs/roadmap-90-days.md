# HomeGymConfig 90-Day Launch Roadmap

## Phase 1: MVP Build & Testing (Days 1-14)

### Week 1: Core Development
- [ ] Set up Next.js project with TypeScript and Tailwind
- [ ] Implement landing page with hero, how-it-works, and footer
- [ ] Build 5-step configurator wizard component
- [ ] Create product catalog in `lib/products.ts`
- [ ] Implement configuration logic in `lib/logic.ts`
- [ ] Build results view with product cards and sidebar
- [ ] Add responsive design for mobile and desktop
- [ ] Test wizard flow end-to-end

### Week 2: Polish & Deploy
- [ ] Add loading states and error handling
- [ ] Implement example result preview
- [ ] Write Google Sheets backend documentation
- [ ] Create 90-day roadmap document
- [ ] Manual testing on multiple devices/browsers
- [ ] Fix accessibility issues (keyboard navigation, focus states)
- [ ] Deploy to Vercel (or similar)
- [ ] Set up custom domain (optional)

## Phase 2: Early User Acquisition & Feedback (Days 15-45)

### Week 3-4: Launch & Initial Users
- [ ] Share on Reddit: r/homegym, r/weightroom, r/fitness
- [ ] Post on Twitter/X with before/after screenshots
- [ ] Share in Facebook home gym groups
- [ ] Post on Hacker News "Show HN" (if appropriate)
- [ ] Reach out to 5-10 fitness influencers for feedback
- [ ] Set up Google Analytics
- [ ] Add simple feedback form ("Was this helpful?")
- [ ] Monitor user behavior and common drop-off points

### Week 5-6: Iterate Based on Feedback
- [ ] Collect and analyze user feedback
- [ ] Identify most common budget/space combinations
- [ ] Refine product matching logic based on real usage
- [ ] Add more products to catalog (fill gaps)
- [ ] Improve "why we picked this" explanations
- [ ] A/B test different CTA copy
- [ ] Optimize mobile experience based on analytics

### Week 7: Content & SEO Prep
- [ ] Write 2-3 blog posts:
  - "How to Build a Home Gym on a Budget"
  - "Minimalist Home Gym Setup Guide"
  - "Best Home Gym Equipment for Beginners"
- [ ] Add FAQ section to landing page
- [ ] Set up basic SEO (meta tags, Open Graph)
- [ ] Create sitemap.xml

## Phase 3: Monetization Setup (Days 46-60)

### Week 7-8: PDF Upsell Implementation
- [ ] Design PDF template (one-page blueprint)
- [ ] Set up payment processing:
  - Option A: Stripe Checkout (simplest)
  - Option B: Gumroad/Payhip (no-code)
- [ ] Create `/api/purchase-pdf` endpoint (or use Zapier webhook)
- [ ] Build PDF generation:
  - Option A: Use library like `@react-pdf/renderer`
  - Option B: Use service like PDFShift/HTMLtoPDF
- [ ] Add email delivery after purchase
- [ ] Test purchase flow end-to-end
- [ ] Add "Download PDF" button to results page

### Week 8: Affiliate Program Setup
- [ ] Apply to affiliate programs:
  - REP Fitness
  - Rogue Fitness
  - Titan Fitness
  - Amazon Associates (for generic products)
- [ ] Replace placeholder URLs with real affiliate links
- [ ] Add affiliate disclosure to footer
- [ ] Set up link tracking (UTM parameters)
- [ ] Test affiliate links work correctly

### Week 9: Email Capture & Automation
- [ ] Set up email service (Mailchimp, ConvertKit, or SendGrid)
- [ ] Create email template for price drop alerts
- [ ] Implement email capture on results page
- [ ] Set up Zapier/Make automation:
  - New email → Add to list
  - Weekly check for price drops (manual or automated)
  - Send email when products go on sale
- [ ] Write welcome email sequence

## Phase 4: Growth & Expansion (Days 61-90)

### Week 10-11: Add Second Goal Type
- [ ] Research "General Fitness" equipment needs
- [ ] Add General Fitness products to catalog
- [ ] Update logic.ts to handle General Fitness goal
- [ ] Enable General Fitness option in wizard
- [ ] Test and refine recommendations
- [ ] Update landing page copy

### Week 12: SEO Landing Pages
- [ ] Create `/home-gym-1000` page:
  - Pre-filled configurator with $1000 budget
  - SEO-optimized content
  - Internal links to main configurator
- [ ] Create `/minimalist-apartment-gym` page:
  - Pre-filled for <50 sq ft, low budget
  - Apartment-friendly equipment focus
- [ ] Create `/garage-gym-setup` page:
  - Pre-filled for 200+ sq ft, higher budget
- [ ] Add schema markup (JSON-LD) for better SEO
- [ ] Submit sitemap to Google Search Console

### Week 13: Advanced Features
- [ ] Add "Compare Setups" feature (side-by-side view)
- [ ] Implement "Save Setup" (localStorage or email link)
- [ ] Add social sharing buttons
- [ ] Create referral program (optional)
- [ ] Add testimonials section to landing page

### Week 14: Optimization & Scale Prep
- [ ] Performance audit (Lighthouse)
- [ ] Optimize images and assets
- [ ] Set up error tracking (Sentry or similar)
- [ ] Monitor affiliate commission rates
- [ ] Calculate unit economics:
  - Average affiliate commission per setup
  - PDF conversion rate
  - Email capture rate
- [ ] Plan Phase 5 features based on data

## Key Metrics to Track

- **Traffic:** Unique visitors, page views, bounce rate
- **Engagement:** Wizard completion rate, time on site
- **Monetization:** 
  - Affiliate click-through rate
  - PDF purchase conversion rate
  - Average revenue per visitor
- **Growth:** Email signups, social shares, backlinks

## Success Criteria (End of 90 Days)

- [ ] 1,000+ unique visitors
- [ ] 20%+ wizard completion rate
- [ ] 5%+ PDF purchase rate (of completions)
- [ ] 30%+ email capture rate
- [ ] $500+ in affiliate commissions
- [ ] $200+ in PDF sales
- [ ] Positive user feedback (4+ stars if collecting ratings)

## Post-90 Days Ideas

- Add more goal types (CrossFit, Conditioning)
- Build user accounts to save multiple setups
- Add equipment comparison tool
- Create video walkthroughs
- Partner with equipment brands for exclusive deals
- Build mobile app
- Add workout plan generator
- Create community forum

