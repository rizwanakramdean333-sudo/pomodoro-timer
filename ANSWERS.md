
## 1. How to run the project

To run this project on a fresh machine:

### Step 1: Install Node.js
Download from: https://nodejs.org

---

### Step 2: Clone repository
```bash
git clone https://github.com/rizwanakramdean333-sudo/pomodoro-timer.git
Step 3: Move into project folder
cd pomodoro-timer
Step 4: Install dependencies
npm install
Step 5: Start the app
npm run dev

The app runs at:

http://localhost:5173
2. Stack & design choices

I used React with Vite because it allows fast development and a clean component-based architecture suitable for interactive UI like a Pomodoro timer.

Design decision 1:

I placed the timer in the center of the screen with large typography so users can easily focus on the countdown without distractions.

Design decision 2:

I used different visual states for Focus and Break modes. Focus mode uses a darker theme to improve concentration, while Break mode uses a calmer color to indicate rest and recovery.

3. Responsive & accessibility

On mobile devices (360px width), the layout stacks vertically and buttons become full-width for easier tapping. On larger screens (1440px), the timer stays centered with proper spacing.

Accessibility consideration:

I added aria-labels to buttons (Start, Pause, Reset) so screen readers can understand the actions.

One improvement not implemented:

Keyboard shortcuts were not added due to time constraints.

4. AI usage

I used ChatGPT to help:

Structure React components
Build timer logic (start/pause/reset)
Implement localStorage-based history feature
Modification example:

The AI initially provided a simple static layout for settings, but I modified it into a responsive flex layout so it works properly on mobile screens.

5. Honest gap

One limitation is that the transition animation between Focus and Break modes is not fully polished. If I had more time, I would improve UI transitions and add smoother animations for better user experience.


---

