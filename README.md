# PopePay Demo Hub

Build a high-fidelity, production-grade mobile web application (PWA) called "PopePay" — a digital banking and fintech functional demo designed for the Nigerian market, built for Pope Technologies by Compound Dev.

==================================================
1. CORE CONSTRAINTS & TECHNICAL BASELINE
==================================================
- Architecture: Pure frontend SPA with reactive client-side mock state using browser localStorage. No external database or backend required. Every single button, toggle, and flow MUST be fully interactive and update the app's state.
- Form Factor: Mobile-first web app (viewport locked, responsive container max-width 480px on desktop screens, centered with realistic mobile device frame or full-width on mobile).
- Navigation: Persistent bottom navigation bar with 5 tabs: Home, Send/Pay, Rewards, PopePay AI, and Profile/Settings.
- Attribution & Legal Footer: Prominent disclaimer in settings and bottom sheets: "PopePay is a technology demonstrator. Banking services and balances are simulated. Built by Compound Dev for Pope Technologies." Include persistent subtext: "Made by Pope Technologies".
- Ad/Banner Space: A dedicated sponsored banner section on the Home feed with auto-advancing slides, promo badges, and dismiss/click modals ready for commercial advertising.
- PWA & Offline Support: Include standard web app manifest (standalone mode, theme color #0A1931, icons) and service-worker cache logic for immediate offline loading of cached views.

==================================================
2. DESIGN SYSTEM & TYPOGRAPHY
==================================================
- Typography:
  * Primary Display & Headings: 'Plus Jakarta Sans', sans-serif (weights 600, 700, 800) for a modern, institutional fintech look.
  * Body & Numerical Data: 'Inter', sans-serif (weights 400, 500, 600) with tabular figures (`font-variant-numeric: tabular-nums`) for currency, balances, and account numbers.
- Color Palette:
  * Primary Brand: Deep Royal Navy `#0A1931` and Midnight Blue `#0F274A`.
  * Secondary / Accents: Electric Mint Cyan `#00D09C` (success/credit actions) and Vibrant Royal Blue `#1E60FF` (transfer & interaction focus).
  * Neutrals & Canvas: Slate off-white `#F8FAFC` background, pure white `#FFFFFF` elevated cards with smooth multi-layer drop shadows (`0 4px 20px -2px rgba(10, 25, 49, 0.06)`), and Border Gray `#E2E8F0`.
  * Status Colors: Success Green `#10B981`, Error/Debit Red `#EF4444`, Warning Amber `#F59E0B`.
- Aesthetics & Animations:
  * Micro-interactions powered by Framer Motion: smooth screen transitions, springy bottom sheets, tactile keypad press feedback, and celebratory confetti bursts on completed transfers or claimed rewards.
  * Custom vector SVG icons for every Nigerian bank and telecom network.

==================================================
3. INFORMATION ARCHITECTURE & SCREENS
==================================================

[TAB 1: DYNAMIC HOME FEED]
- Top Bar:
  * User avatar, greeting ("Good day, Joshua 👋"), Tier 2 verified badge, and notification bell with an active counter chip.
  * Network Status Ticker: Dismissible marquee bar at top ("⚡ MTN & Interbank settlements running at 99.8% speed").
- Dynamic Balance Carousel (Swipeable horizontal cards):
  * Card 1 (Main NUBAN Account): Balance `₦284,550.00` with Eye toggle icon to mask/reveal (`₦••••••`). Displays 10-digit NUBAN (`0234567891 - PopePay MFB`) with instant 1-tap "Copy to clipboard" toast. Buttons: "Add Money", "Transfer", "Bank Statement".
  * Card 2 (PopeSave Vault): Balance `₦520,000.00` showing "15% Annual Interest (Earned ₦214 today)".
  * Card 3 (Virtual USD Card): Balance `$350.00` with live NGN/USD exchange rate ticker.
- Quick Rewards Bar:
  * Floating pill badge showing "🪙 1,850 PopePoints" + "Daily Check-in Available!" (taps straight to Rewards tab).
- Quick Actions 8-Icon Grid (4x2):
  1. Transfer (To Bank / PopePay)
  2. Airtime Top-Up
  3. Mobile Data
  4. Electricity (NEPA Prepaid)
  5. Betting Wallet
  6. Cable TV
  7. Pay with QR
  8. More / Customize
- Sponsored Ad / Campaign Carousel:
  * High-converting banner slider featuring promotional banners ("Get 10% cashback on all utility bills", "PopePay Business POS — Zero rental fees", "Sponsored: Join Pope Technologies Dev Hub").
- Recent Beneficiaries:
  * Horizontal avatar list showing recent transfer contacts (e.g., "Emmanuel P.", "Musa A.", "Chioma K.") with their respective bank mini-badges for 1-tap quick sending.
- Live Transaction History:
  * Filterable feed (All, In, Out, Rewards).
  * Clicking any transaction opens the full Branded Transaction Receipt modal.

[TAB 2: SEND & PAY HUB]
- Bank Transfer Engine:
  * Recipient Bank Selector: Searchable modal with Nigerian banks (Access, GTCO, Zenith, First Bank, Kuda, Moniepoint, OPay, Palmpay, UBA).
  * 10-Digit Account Number Input: Triggers a simulated 1.2-second network resolver showing a shimmer animation, resolving to realistic Nigerian beneficiary names.
  * Amount input with quick shortcut chips (+₦1,000, +₦5,000, +₦10,000, +₦50,000) and balance validator.
  * Narration / Note input.
  * 4-Digit Security PIN Bottom Sheet: Custom on-screen numeric keypad with dot indicators and tactile feedback.
  * Instant balance debit and state update in localStorage upon PIN confirmation.
- Airtime & Mobile Data Flow:
  * Telco selector: MTN (Yellow), Airtel (Red), Glo (Green), 9mobile (Dark Green).
  * Phone number input with simulated phonebook contact picker.
  * Discount toggle: "Apply 100 PopePoints to save ₦100".
- Utilities & Betting:
  * Electricity: DisCo selector (IKEDC, EKEDC, AEDC, IBEDC), Meter number validation, and generates a simulated 20-digit prepaid recharge token.
  * Betting: Sportsbook selector (SportyBet, Bet9ja, 1xBet), User ID verification, and instant wallet funding.

[TAB 3: GAMIFIED REWARD SYSTEM ("POPEPOINTS & AWOOF")]
- Points Dashboard:
  * Large visual wallet showing available points and conversion rate (1 PopePoint = ₦1).
- 7-Day Daily Check-in Streak:
  * Interactive 7-day calendar card.
  * Tapping today's day claims +50 Points with soundless visual spring and confetti animation. Disables until next simulated calendar day.
- "Spin & Win" Lucky Wheel:
  * Interactive wheel canvas with 8 segments (₦100 Airtime, 50 PopePoints, Free Transfer Pass, ₦500 Cash, Try Again, 200 Points, ₦1,000 Voucher, 25 Points).
  * Spin button with realistic deceleration physics, landing on a prize and adding it directly to user balance/rewards.
- Daily Task Center:
  * Progress list with claim buttons: "Make 2 transfers today (1/2)", "Buy ₦1,000 Data", "Refer a friend".

[TAB 4: POPEPAY AI FINANCIAL COACH]
- Interactive Financial Copilot:
  * Chat-style assistant providing smart spending breakdowns, categorization, and budgeting tips based on the user's mock transaction history.
  * Quick Suggestion Chips:
    * "How much did I spend this week?"
    * "Can I afford to send ₦50,000 right now?"
    * "Show my top spending categories."
    * "How much interest did I earn on PopeSave?"
  * Instant reactive answers with visual data pills (e.g., "You spent ₦38,500 on Food & Groceries (42% of total expenses)").

[TAB 5: PROFILE & SETTINGS]
- Tier 2 Verification status (Daily limit ₦200,000, Max balance ₦500,000) with a simulated "Upgrade to Tier 3" button.
- Security Settings: Biometric login toggle (Touch/Face ID simulation), Change Transaction PIN.
- App Preferences: Dark/Light theme toggle, Hide balance on app open.
- Official attribution: "Built by Compound Dev for Pope Technologies. Made by Pope Technologies."

==================================================
4. TRANSACTION RECEIPT GENERATOR
==================================================
- Every successful transfer, airtime recharge, or utility purchase immediately triggers a clean, professional banking receipt modal.
- Receipt Details:
  * PopePay official header with timestamp and "Transaction Successful" green badge.
  * Formatted Amount (e.g., -₦15,000.00).
  * Beneficiary details: Recipient name, bank name, account number.
  * Sender details: "Joshua (PopePay Account)".
  * Official Reference ID: Generated alphanumeric tracking code (e.g., `PP-TRX-2026-981249`).
  * Session ID: 30-digit NIBSS compliant mock string.
  * Payment Type: "NIP Interbank Transfer".
  * Watermark: Subtle "PopePay - Pope Technologies" diagonal security stamp.
- Actions:
  * "Share Receipt" button (using browser Web Share API or copy-to-clipboard fallback).
  * "Download Receipt" button (exports cleanly formatted image/canvas or triggers browser print view).
  * "Done / Return to Home" button.
Here is the architectural and product blueprint for PopePay, tailored to your ₦150,000 demo budget, your technical baseline, and the standard feature patterns seen across Nigerian fintech leaders like OPay, Kuda, and PalmPay [[4](https://www.truxper.com/blog/opay-vs-kuda-vs-palmpay-best-nigerian-fintech-app-for-transfers-savings-cashback-2026/)].

---

1. Brand Identity & Visual Language
* Color Palette:
  * Primary: Deep Royal Navy (`#0A1931` / `#0D2040`) for trust, security, and institutional feel.
  * Secondary / Accent: Electric Cyan (`#00C9A7` or `#0066FF`) for transaction highlights, primary actions, and badges.
  * Backgrounds: Clean off-white canvas (`#F8FAFC`) with pure white elevated cards (`#FFFFFF`).
* Visual Polish & Micro-interactions:
  * Smooth tab switching with Framer Motion slide-in transitions.
  * Custom SVGs for quick-actions (Send, Airtime, Utilities, Betting, Cards).
  * Haptic-style visual ripples on keypad and pin presses.
  * Shimmer loaders for simulated network delays (making account name resolution feel real).

---

2. Information Architecture & Navigation

Persistent Bottom Navigation (4–5 tabs)
1. Home: Account overview, balance card, primary action grid, promo banner, recent transactions.
2. Send & Pay: Bank transfers, PopePay tags, airtime/data, utility bills, and betting wallet funding.
3. Cards: Virtual naira/dollar card mockup with flip animation and freeze controls.
4. PopePay AI: Interactive smart spending coach and budget breakdown.
5. Account / More: Profile, Tier limits, security toggles (Biometric simulator, PIN reset), and contract legal notices.

---

3. Core Screen Breakdown & Nigerian Banking Conventions

Every screen runs entirely in client-side mock state (`localStorage`) so no backend is needed, but every button triggers a tangible result:

A. The Header & Balance Card
* Account Bar: Profile avatar, greeting ("Good morning, Joshua"), notification bell with unread badge, and Tier 2 status chip.
* Balance Hero Card:
  * Wallet balance (e.g., `₦284,550.00`) with an Eye icon toggle to hide/mask balance (`₦••••••`).
  * 10-digit NUBAN account number (e.g., `0123456789`) with an instant "Tap to Copy" toast notification.
  * Quick buttons directly on the card: Add Money, Transfer, and Statement.

B. Quick Actions Grid
* Bank Transfer: Select recipient bank (GTBank, Zenith, Access, Kuda, Moniepoint, OPay) + enter 10 digits $\to$ simulated 1.5-second name lookup loader (resolving to realistic Nigerian names like "Adewale Emmanuel Pope") $\to$ amount $\to$ 4-digit PIN modal $\to$ instant debit from balance.
* Airtime & Mobile Data: Telco selector (MTN, Airtel, Glo, 9mobile), quick amount chips (₦500, ₦1,000, ₦2,000, ₦5,000), simulated phonebook picker.
* Pay Bills & Betting:
  * Electricity (IKEDC, EKEDC, IBEDC prepaid token generator simulator).
  * Betting Wallet top-up (SportyBet, Bet9ja, 1xBet user ID verification).
  * Cable TV (DStv, GOtv, StarTimes smartcard mock recharge).

C. Branded Transaction Receipts
* Every completed transaction automatically updates the local ledger and generates a shareable receipt modal featuring:
  * PopePay & "Pope Technologies" watermarks.
  * Transaction reference number, timestamp, session ID, beneficiary details, and status tag ("Successful").
  * "Share Receipt" (using Web Share API) or "Download PDF/Image" simulation.

D. Virtual Card Screen
* Realistic 3D/shadowed debit card (Navy gradient with chip and Mastercard/Verve logo).
* Flip button to reveal 3-digit CVV and expiry date.
* Interactive switches: Freeze Card, Online Payments ON/OFF, and Monthly Spending Limit slider.

E. Native AI Feature: "PopePay AI Financial Coach"
* Embedded inside the 4th tab:
  * Natural language chat ("How much did I spend on food this month?", "Can I afford a ₦50,000 purchase right now?").
  * Automated insight chips: "You spent ₦32,000 on airtime and data this week—12% higher than last week."
  * Pre-loaded sample queries for quick 1-tap demonstration.

---

4. Cross-Cutting & Technical Baseline Compliance

1. Ad / Banner Placement:
   * High-converting swipeable carousel placed directly below the Quick Actions grid on the Home tab.
   * Styled with sponsor tags, CTA buttons ("Claim 10% Cash Back", "Advertise with PopePay"), and close/dismiss logic.
2. PWA & Distribution Model:
   * iOS (PWA): Web app manifest configured with `display: standalone`, mobile-friendly viewport meta tags, Apple touch icon, and an in-app prompt ("Install PopePay: Tap Share $\to$ Add to Home Screen").
   * Android: Responsive mobile web structure with full viewport locking, ready to be wrapped in a Trusted Web Activity (TWA) / webview APK container or opened directly via browser shortcut.
3. Offline Caching:
   * Cached static assets and service worker configuration so previously loaded screens, cached balances, and transaction histories render without an active data connection.
4. Regulatory & Attribution Footer:
   * Bottom bar & settings page disclaimer:
     > "PopePay is a technology demonstration platform. Banking services are simulated for product demonstration purposes. Built by Compound Dev for Pope Technologies."
   * Persistent subtext: "Made by Pope Technologies".

---

5. Recommended Build Sequence

When you are ready to spend credits, here is the most efficient sequence:

1. Phase 1: Shell & Baseline: Global theme (Navy/White), responsive mobile frame, persistent bottom navigation, PWA manifest, and offline caching shell.
2. Phase 2: Home & Mock Financial Engine: Balance card with hide/show, quick actions grid, ad banner carousel, and dynamic `localStorage` ledger.
3. Phase 3: Transfer & Payment Flows: Bank picker, simulated beneficiary name resolution, 4-digit PIN confirmation modal, and branded downloadable receipts.
4. Phase 4: Cards & Utilities: Interactive virtual card (flip/freeze) plus Airtime/Data/Electricity/Betting mock modal flows.
5. Phase 5: PopePay AI & Polish: Spending insights assistant, subtle entrance animations, toast alerts, and final Pope Technologies attribution badges.

Whenever you and Emmanuel are happy with this scope, let me know and we can initiate the build! Here is the breakdown of the dynamic layout, gamified reward system, and visual architecture based on how market leaders like PalmPay and OPay structure their user experiences [[1](https://www.linkedin.com/posts/kehinde-wisdom-681809160_brief-comparison-between-palmpay-vs-opay-activity-7387495850224128000-EM4i), [4](https://www.truxper.com/blog/opay-vs-kuda-vs-palmpay-best-nigerian-fintech-app-for-transfers-savings-cashback-2026/), [5](https://pursico.com/posts/palmpay-vs-opay-which-nigerian-mobile-wallet-should-you-use)].

---

1. Gamified Reward Architecture ("PopePoints & Daily Awoof")

In Nigerian fintech, gamification drives daily active opens. PalmPay built its entire moat around PalmPoints, daily sign-ins, and "Spin and Win" wheels [[2](https://ericwrites.ng/palmpay-spin-and-win/), [4](https://africaexplained.com.ng/palmpay-app-review-earn-cash-back-on-every-transaction-in-nigeria/)]. For PopePay, we can implement an interactive mock reward engine stored in `localStorage`:

* PopePoints Balance Widget:
  * Prominent chip next to the main balance: `🪙 1,450 PopePoints` (1 Point = ₦1 value simulation) [[4](https://africaexplained.com.ng/palmpay-app-review-earn-cash-back-on-every-transaction-in-nigeria/)].
  * Points can be applied as a simulated discount toggle during airtime or bill checkout (e.g., "Use 200 PopePoints to save ₦200") [[4](https://africaexplained.com.ng/palmpay-app-review-earn-cash-back-on-every-transaction-in-nigeria/)].
* Daily Check-in Streak (7-Day Calendar Card):
  * A micro-modal or horizontal scroll showing Day 1 through Day 7.
  * Tapping today's day claims `+50 Points` or a surprise coupon with confetti burst animation.
* "Spin & Win" Lucky Wheel:
  * Triggered after any mock transfer over ₦5,000 or accessible via the Rewards hub [[2](https://ericwrites.ng/palmpay-spin-and-win/)].
  * Interactive canvas wheel that spins and lands on slices: `₦100 Airtime Voucher`, `50 PopePoints`, `Free Transfer Coupon`, or `Try Again`.
* Cashback & Task Center:
   Progress bars: "Complete 3 bank transfers today (1/3 done) to unlock ₦150 cashback bonus."*
   "Fund betting wallet to get 5% instant points refund."*

---

2. The Dynamic Home Feed Layout

Instead of a static list, modern Nigerian banking apps use a modular, widgetized feed that responds to user activity and context:

Top Bar & Floating Marquee
 Contextual Service Status Bar: A subtle, dismissible alert ticker at the very top (e.g., "⚡ MTN Network running smoothly | Interbank settlement delay on Zenith Bank resolved"*). Real Nigerian banking apps use this to prevent support tickets during NIBSS downtime.
* Dynamic Time-Based Greeting: "Good morning, Joshua ☀️" switching to evening greetings with a quick tier badge (`Tier 2: Daily limit ₦200,000`).

Adaptive Hero Section
* Swipeable Balance Carousel:
  * Card 1: Main PopePay NUBAN Wallet (`₦284,550.00`).
  * Card 2: "PopeSave / Vault" (Target daily interest savings card yielding simulated 15% p.a.).
  * Card 3: Virtual Dollar Card balance (`$42.50 USD`).
* Dynamic Action Grid (Customizable):
  * An 8-icon grid (`4x2`) with a "Customize" / "More" button where users can pin their top 4 shortcuts (e.g., swapping SportyBet top-up with Electricity).

Contextual Feed Widgets (Middle Section)
* Ad Banner & Sponsored Campaigns (Cross-cutting requirement):
  * Auto-playing horizontal carousel with indicators.
   Designed for high click-through: "PopePay Prime: Zero transfer fees for 30 days", "Earn 12% on fixed lock"*, or a sponsor placement placeholder ready for client advertisers.
 Smart Alert Card: A dismissible card that appears dynamically based on state (e.g., "Your virtual card expires in 14 days" or "You have an uncollected ₦500 daily check-in bonus"*).

Live Activity & Quick Re-transfer
* "Recent Beneficiaries" Horizontal Avatars: Circular contact bubbles with bank logos (e.g., "Musa - GTB", "Chioma - Kuda") for one-tap repeat transfers without entering account numbers again.
* Live Feed of Transactions: Filterable tabs (`All`, `Money Out`, `Money In`, `Rewards`), with custom badges (Green credit with `+`, Red debit with `-`).

---

3. Visual Polish, Custom Assets & Motion

To achieve a tier-1 banking aesthetic without a backend:

* Custom Vector Badges & Bank Icons: High-res SVG badges for Nigerian institutions (GTCO, Access, Zenith, Kuda, Moniepoint, OPay, Palmpay) [[4](https://www.truxper.com/blog/opay-vs-kuda-vs-palmpay-best-nigerian-fintech-app-for-transfers-savings-cashback-2026/)] and utility providers (MTN, Airtel, IKEDC, Bet9ja).
* Tactile Interactions:
  * Numeric keypads for PIN entry with custom sound-less spring physics and dot-fill animations.
  * Drag-to-dismiss bottom sheets for transfer confirmations.
  * Confetti cannon effects on successful transfers and reward claims.
* Trust & Compliance Stamp:
   Subtle watermarked footer: "Deposits simulated. Technology demonstrator created by Compound Dev for Pope Technologies."*

---

4. Consolidated Build Plan

| Component | Dynamic Behaviors | Demo State Mechanics |
| :--- | :--- | :--- |
| Top Status Ticker | Network uptime updates, dismissible notices | Toggles via simulated settings |
| Balance Carousel | Swipe between Naira, PopeSave Vault, and USD Card | Updates on transfers/rewards |
| Rewards & Spin Wheel | Interactive canvas spin, daily streak tracker | Persists points & streak in `localStorage` |
| Ad / Promo Space | Auto-advancing swipe banner with sponsor tag | Clickable with modal preview |
| PopePay AI Coach | Natural language analysis of current month spend | Pre-calculated mock financial insights |
| Bottom Navigation | Home, Send, Rewards, AI Coach, Settings | Persistent across all cached views |

When you're ready to start building the frontend implementation, tell me and we'll create the project.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fd473ea2-5d62-4466-8deb-603163d70428).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
