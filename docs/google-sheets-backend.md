# Google Sheets Backend Implementation Guide

This document describes how to implement the HomeGymConfig logic using Google Sheets + Zapier/Make for a no-code backend.

## Overview

The system uses three main sheets:
1. **Inputs** - Stores user submissions from forms
2. **Products** - Product catalog with matching rules
3. **Output** - Generated recommendations per submission

## Sheet Structure

### 1. Inputs Sheet

Columns:
- `timestamp` (DateTime) - Auto-generated
- `goal` (Text) - "Strength", "CrossFit", etc.
- `budget` (Number) - e.g., 1000
- `spaceBucket` (Text) - "<50", "50-100", "100-200", "200+"
- `experience` (Text) - "Beginner", "Intermediate", "Advanced"
- `ownsEquipment` (Boolean) - TRUE/FALSE
- `ownedNotes` (Text) - Optional description

### 2. Products Sheet

Columns:
- `id` (Text) - Unique identifier
- `category` (Text) - "rack", "barbell", "plates", "bench", "accessory"
- `name` (Text) - Product name
- `brand` (Text) - Brand name
- `estPrice` (Number) - Estimated price
- `tier` (Text) - "Minimalist", "Starter", "Full", "Premium"
- `spaceHint` (Text) - "tight", "medium", "large", "any" (optional)
- `expMin` (Text) - "Beginner", "Intermediate", "Advanced" (optional)
- `url` (Text) - Affiliate URL
- `notes` (Text) - Optional notes
- `why` (Text) - Why this product was chosen

Example rows:
```
id | category | name | brand | estPrice | tier | spaceHint | expMin | url | notes | why
rack-power | rack | PR-4000 Power Rack | REP | 699 | Full | large | | https://... | Full power rack | The gold standard...
```

### 3. Output Sheet

Columns:
- `inputId` (Text) - Reference to Inputs row (timestamp or row number)
- `category` (Text) - "rack", "barbell", etc.
- `productId` (Text) - Reference to Products.id
- `productName` (Text) - Copied from Products
- `brand` (Text) - Copied from Products
- `estPrice` (Number) - Copied from Products
- `url` (Text) - Copied from Products
- `why` (Text) - Copied from Products

## Formulas

### Computing Budget Tier (Helper Column in Inputs Sheet)

Add a column `budgetTier` to Inputs sheet:

```
=IFS(
  Inputs!C2>=2500, "Premium",
  Inputs!C2>=1000, "Full",
  Inputs!C2>=500, "Starter",
  TRUE, "Minimalist"
)
```

(Assuming budget is in column C, row 2)

### Space Bucket to Space Hint (Helper Column)

Add `spaceHint` column to Inputs:

```
=IFS(
  Inputs!D2="<50", "tight",
  Inputs!D2="50-100", "tight",
  Inputs!D2="100-200", "medium",
  Inputs!D2="200+", "large"
)
```

### Product Matching Logic

For each category, use a formula to find the best matching product.

Example for RACK category (add to a helper sheet or use in Output directly):

```
=INDEX(
  Products!B:B,
  MATCH(
    1,
    (Products!B:B="rack") *
    (Products!F:F<=Inputs!H2) *  // tier check (simplified - would need tier ordering)
    (IF(Inputs!I2="tight", Products!G:G="tight", TRUE)) *  // space check
    (IF(Inputs!J2="Beginner", TRUE, Products!H:H<=Inputs!J2)),  // experience check
    0
  )
)
```

**Note:** Google Sheets doesn't handle complex multi-criteria matching elegantly. A better approach is to use Apps Script or Zapier/Make to implement the matching logic.

## Zapier/Make Automation Flow

### Step 1: Form Submission → Google Sheets

**Trigger:** Tally/Typeform/Google Form submission

**Action:** Add row to Inputs sheet

Map fields:
- goal → goal
- budget → budget
- space → spaceBucket
- experience → experience
- ownsEquipment → ownsEquipment
- ownedNotes → ownedNotes

### Step 2: Compute Recommendations (Apps Script or Make)

**Option A: Google Apps Script**

Create a script that:
1. Reads the latest row from Inputs
2. Computes budgetTier and spaceHint
3. Calls a function similar to `chooseProducts()` from logic.ts
4. Writes results to Output sheet

**Option B: Make.com Scenario**

1. **Trigger:** New row in Inputs sheet
2. **Module 1:** Read Products sheet (filter by category)
3. **Module 2:** Filter products by tier (using iterator)
4. **Module 3:** Filter by spaceHint
5. **Module 4:** Filter by experience
6. **Module 5:** Select highest tier product that matches
7. **Module 6:** Write to Output sheet (one row per category)

### Step 3: Generate Output

**Action:** For each category, add row to Output sheet

Structure:
- inputId: `{{Inputs.timestamp}}`
- category: "rack", "barbell", etc.
- productId: `{{SelectedProduct.id}}`
- productName: `{{SelectedProduct.name}}`
- brand: `{{SelectedProduct.brand}}`
- estPrice: `{{SelectedProduct.estPrice}}`
- url: `{{SelectedProduct.url}}`
- why: `{{SelectedProduct.why}}`

### Step 4: Email/PDF Generation

**Trigger:** New rows in Output sheet (grouped by inputId)

**Action:** Compose email or generate PDF

Use a template like:
```
Subject: Your Home Gym Setup is Ready!

Hi there,

Based on your inputs:
- Goal: {{goal}}
- Budget: ${{budget}}
- Space: {{spaceBucket}} sq ft
- Experience: {{experience}}

Here's your recommended setup:

RACK: {{rack.name}} by {{rack.brand}} - ${{rack.estPrice}}
[View Product]({{rack.url}})
Why: {{rack.why}}

[... repeat for each category ...]

Total: ${{total}}

[Download PDF Blueprint - $9]
```

## Implementation Checklist

- [ ] Create Google Sheet with three tabs: Inputs, Products, Output
- [ ] Populate Products sheet with catalog data
- [ ] Set up form (Tally/Typeform) with required fields
- [ ] Create Zapier/Make scenario to write to Inputs
- [ ] Implement matching logic (Apps Script or Make modules)
- [ ] Set up Output sheet writing
- [ ] Create email template
- [ ] Test end-to-end flow
- [ ] Set up PDF generation (e.g., using PDF generation API)
- [ ] Configure payment link for $9 PDF upsell

## Notes

- For production, consider using Apps Script for the matching logic as it's more maintainable than complex Make scenarios
- Store affiliate URLs in Products sheet and update them centrally
- Add a "lastUpdated" column to Products to track changes
- Consider adding a "status" column to Inputs (pending, processed, sent) to track workflow state

