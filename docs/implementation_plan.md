# Implementation Plan - Easy Pickleball Guide (Approved)

Next.js Web App designed to help beginners learn the basic rules of pickleball in a simple, step-by-step interactive mobile-style "app tour" format.

## User Decisions Incorporated

1. **Content Language**: Thai only for now, but structured with an i18n-ready configuration (dictionary-based messages) for future English support.
2. **Next.js Router**: Next.js App Router.
3. **Mantine Version**: Latest Mantine UI v7.
4. **Scoring Steps**: Expanded to 3 distinct slides explaining serving side, position switching when scoring, and doubles serving sequence.
5. **Interactive Mini-Quiz**: Expanded to 5 multiple-choice questions to reinforce learning.

## Step Content Sequence (10 Steps Total)

- **Step 1: ยินดีต้อนรับสู่ Pickleball (Welcome & Overview)**
  - What is it? A combination of tennis, badminton, and ping pong.
- **Step 2: สนามและอุปกรณ์ (The Court Layout)**
  - Size: 20x44 ft (same for singles & doubles), baseline, sidelines, net height (34" center).
- **Step 3: กติกาลูกเด้ง 2 ครั้ง (Two-Bounce Rule)**
  - Crucial rule: The ball must bounce once on each side before any volley is allowed (1st bounce on receiving side, 2nd bounce on serving side).
- **Step 4: การเสิร์ฟ (Basic Serving)**
  - Underhand serve, below the waist, cross-court, starting from the right side, foot behind baseline.
- **Step 5: เขตห้ามวอลเลย์ (The Kitchen / Non-Volley Zone)**
  - 7 ft area near the net. No hitting the ball out of the air (volley) while standing in or touching the line. You can only hit the ball here after it bounces.
- **Step 6: การนับคะแนน (Scoring Basics)**
  - Points can only be scored by the serving side. Standard games are played to 11 points, win by 2.
- **Step 7: การสลับฝั่งเมื่อได้แต้ม (Switching Sides on Score)**
  - If the serving team wins the rally, they score a point and the server switches between the left and right service court to serve the next point. The receiving team stays in their positions.
- **Step 8: ลำดับการเสิร์ฟคู่ (Doubles Serving Rotation)**
  - In doubles, both players on a team get a turn to serve (First Server and Second Server) before service goes to the opponent, except for the very first service of the game where only one player serves.
- **Step 9: แบบทดสอบความรู้ (5-Question Mini-Quiz)**
  - 5 interactive questions reviewing: Two-bounce rule, Kitchen zone, Scoring eligibility, Underhand serving, and Side switching.
- **Step 10: พร้อมลงสนาม! (Ready to Play!)**
  - Completion congratulations screen, restart option, and link resources.

## Proposed Layout & Technical Changes

We will create a responsive web app. On desktop, it will render as a beautiful, centered phone/card device container (resembling the "App tour" design layout in the prompt image), while on mobile devices it will scale to fit full screen.

### Component Design

We will build:
- **`Layout/AppContainer.tsx`**: Shell layout centering the app-tour card on desktop and providing a dark, premium background.
- **`Components/TourCard.tsx`**: The main card element featuring navigation, pagination dots, SVG illustrations with micro-animations, and text.
- **`Components/Illustrations/`**: Inline SVG components for sharp rendering and programmatic highlights (e.g. highlighting the Kitchen zone, showing ball bounce paths).
- **`Components/QuizSection.tsx`**: Interactive quiz state for the 5 questions.
- **`locales/th.ts`**: The dictionary holding all Thai translation texts to make translation addition easy.

---

### File Changes

#### [MODIFY] docs/implementation_plan.md
*Update the repository planning doc to match.*

#### [NEW] package.json
*Initialize project and install dependencies: next, react, react-dom, @mantine/core, @mantine/hooks, @tabler/icons-react.*

#### [NEW] app/layout.tsx
*Set up Mantine Provider and layout configurations.*

#### [NEW] app/page.tsx
*Core entry point containing the onboarding tour component and steps state.*

## Verification Plan

### Automated Tests
- Build verification using `npm run build`.
- Linter checks using `npm run lint`.

### Manual Verification
- Test all navigation steps (Next, Back) on desktop and mobile.
- Verify quiz answers highlight correct/incorrect selections.
- Test the future i18n setup scalability.
