# Project Structure: Neo-Futuristic Currency Converter

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Glassmorphism)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Effects**: canvas-confetti
- **API**: Open Exchange Rates API (https://open.er-api.com/v6/latest/USD)

## File Structure
- `app/`
  - `layout.tsx`: Root layout with interactive background and global styles.
  - `page.tsx`: Main dashboard containing the Converter, Mini-Game, and Spinner.
  - `components/`
    - `Background.tsx`: Interactive particle/gradient background.
    - `GlassCard.tsx`: Reusable glassmorphism container.
    - `Converter.tsx`: The core currency conversion logic and UI.
    - `RateGuesser.tsx`: The "Higher/Lower" mini-game.
    - `FortuneSpinner.tsx`: Random currency pair selector.
    - `RollingNumber.tsx`: Smooth number transition component.
  - `lib/`
    - `api.ts`: Fetching logic for exchange rates.
    - `utils.ts`: Helper functions (formatting, color mapping).
    - `constants.ts`: Currency data, flag colors, etc.
- `public/`
  - `sounds/`: (Optional) Subtle click sounds.

## Features
1. **Glass Converter**: Floating frosted card, rolling numbers, live feedback.
2. **Dynamic Accents**: Background glow changes based on selected currency flag colors.
3. **Rate Guesser**: Gamified rate prediction with streaks and confetti.
4. **Fortune Spinner**: Slot machine style randomizer.
5. **Interactive Background**: Mouse-reactive gradients/particles.
6. **Premium UX**: Hover scales, micro-interactions, dark mode only.
