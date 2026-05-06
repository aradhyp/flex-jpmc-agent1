# FLEX — Financial Liberator and Enablement Xcaliber

FLEX is a static, GitHub Pages-ready webpage prototype for a Gen Z financial enablement agent designed for young earners aged 16–19.

The concept helps high-school and college-bound users understand how to manage first income, split paychecks, start savings habits, and discover age-fit JPMC/Chase digital products.

> This is a concept prototype for interviews and portfolio demonstration. It is not an official JPMC or Chase product.

## Live Demo

After you publish through GitHub Pages, your live URL will look like:

```text
https://YOUR-GITHUB-USERNAME.github.io/flex-jpmc-agent/
```

## Product Logic Included

FLEX routes users based on age and goals:

- Ages 16–17: teen starter path with Chase High School Checking℠, parent/guardian involvement, Chase Mobile®, and Autosave.
- Ages 18–19: young adult builder path with Chase Secure Banking℠, Autosave, Chase Mobile® budgeting tools, and Chase Credit Journey®.
- Under 18: credit education only; no credit product pushing.
- All users: paycheck splitting, goal planning, savings automation, and money-confidence roadmap.

## Features

- Eye-catching Gen Z landing page
- Minimal mobile-first UI
- Interactive FLEX recommendation engine
- Paycheck split calculator
- JPMC/Chase product mapping cards
- American Dream financial sustainability roadmap
- Chat-style agent demo
- No framework or build tooling required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages compatible

## Folder Structure

```text
flex-jpmc-agent/
├── index.html
├── styles.css
├── app.js
├── README.md
└── .gitignore
```

## Run Locally

Open `index.html` directly in your browser, or use a local server:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new public GitHub repository named `flex-jpmc-agent`.
2. Upload all files from this folder into the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Click **Save**.
6. Wait for GitHub Pages to publish the site.
7. Open the generated URL.

## Recommended Git Commands

```bash
git init
git add .
git commit -m "Create FLEX financial enablement agent prototype"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/flex-jpmc-agent.git
git push -u origin main
```

## Important Compliance Notes

- FLEX should ask for age before product recommendation.
- Users under 18 should receive parent/guardian-supported guidance.
- FLEX should not provide legal, investment, or tax advice.
- Product details, fees, eligibility, and availability can change; users should verify details on official Chase/JPMC pages.
- This project does not collect or store user data.

## Interview Pitch

FLEX is a youth-focused financial enablement agent that helps 16–19-year-old earners transition from first income to financial sustainability. It combines a minimal Gen Z-friendly interface with age-aware product routing, paycheck planning, savings automation, and credit-readiness education. The concept supports early financial confidence while creating a responsible digital pathway into the JPMC/Chase ecosystem.
