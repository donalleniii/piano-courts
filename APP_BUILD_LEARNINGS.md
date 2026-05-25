# App Build Learnings

Reusable lessons from the Piano Courts wearable web app. Use this as a starting brief for future apps, even when the product idea is completely different.

## Product Direction

- Build the actual usable app first, not a landing page.
- Prioritize one clear primary action. Secondary controls should stay out of the way until needed.
- Design for fast comprehension on a small, glanceable display.
- Assume the user may be moving, recording, or multitasking. Keep the interface calm and readable.
- Text should fade or step back after a short idle period when it is no longer needed.
- Keep onboarding lightweight. Use subtle animated hints on first launch instead of instructions-heavy UI.

## Wearable Interaction Model

- Primary input is swipe and tap, not mouse-style targeting.
- Treat horizontal swipes as the main content navigation.
- Treat vertical swipes as mode or category navigation.
- Avoid relying on tiny buttons for core controls.
- If settings are needed, make settings a mode entered by a simple directional gesture.
- In settings mode, reuse the same gesture vocabulary:
  - Swipe down/up moves between setting rows.
  - Swipe left/right changes the selected setting value.
  - Swipe up from the top exits settings.
- Hide unrelated navigation while in settings. Competing arrows or buttons make the interface feel ambiguous.
- Make the current control state obvious with size, position, and active styling, not explanatory text.

## Interface Structure

- Use a strong central canvas for the product's main object or task.
- Put the current mode/category in a top pill.
- Put settings in a bottom pill.
- Keep app state in large, centered type when it matters, then fade it out during focus time.
- Use a consistent shape language. If the main controls are pills, settings panels and rows should also feel pill-like or softly rounded.
- Avoid nested cards. Use full-screen layers, simple panels, and repeated rows instead.
- When entering settings, move the main content out of the way and slide the settings panel in. The motion should explain the navigation.
- Give users a clear return affordance in settings, preferably an up arrow above the settings panel.

## Visual Style

- Pure black backgrounds work well for AR/wearable displays and reduce visual noise.
- Use restrained color only where it carries information.
- Prefer light gray or muted color over bright white for large text or persistent UI.
- Avoid heavy gradients, glows, and shadows.
- If depth is needed, use solid low-opacity shapes instead of blurred shadows.
- Use outlines for inactive large shapes when full fills would create too many bright pixels.
- Important selected states can be filled, but avoid animating brightness continuously.
- Make labels appear directly on selected items when helpful.
- Keep typography large but not overpowering. Display text should match the available space.
- Avoid negative letter spacing and viewport-scaled font tricks that can break on device.

## Motion And Animation

- Animation should explain state changes, not decorate every interaction.
- Use launch animations and mode-transition animations sparingly.
- Avoid expensive always-running animation during the main interaction state.
- For recording performance, prefer on/off visual state changes over fades and continuous transforms.
- Avoid head-motion-driven UI unless it is absolutely central to the experience. It can feel awkward and can add performance cost.
- If using gesture-driven transitions, keep the mental model directional:
  - Content enters from the direction the user came from.
  - Settings slide up from the bottom if entered by swiping down.
  - Main content slides back in when closing settings.
- Cascading animations can add polish, but should be short, deterministic, and only triggered on meaningful state changes.

## Performance Rules

- Optimize for the target device while also assuming the user may record the screen and camera at the same time.
- Avoid deviceorientation/head-motion loops unless required.
- Avoid `requestAnimationFrame` loops for idle UI effects.
- Avoid CSS `box-shadow`, `text-shadow`, blur filters, and glow effects.
- Minimize `will-change`; only use it on elements that truly animate.
- Prefer discrete class changes over animated transitions for frequently changing elements.
- Keep DOM structure simple and static where possible.
- Use CSS containment for complex visual regions when it helps isolate paint/layout work.
- Stop or hide nonessential animations in inactive modes.
- Keep background pure black or simple flat fills.
- Test after each performance change on the actual target device when possible.

## Audio Lessons

- Unlock audio on the first user gesture.
- Add a limiter/compressor before output to prevent clipping.
- Keep default synth settings gentle. Triangle is a good low-fatigue default.
- Menu sounds should be short, quiet, and informative.
- Teaching or demonstration audio should have pacing:
  - Play the supporting part first.
  - Pause.
  - Play the main part.
  - Pause.
  - Play the full result together.
- Offer arpeggiation as an option, but do not assume it should be on by default.

## Settings Defaults

- Defaults should favor clarity and low distraction.
- Start with the most useful content category, not necessarily the most generic one.
- If a setting is secondary or flashy, default it off.
- Order settings by importance:
  - What the user sees.
  - How the content behaves.
  - Audio or style preferences.
- Keep settings count low. Remove settings once the product direction makes them unnecessary.

## Deployment And App Shell

- Host as a simple Vercel static app when possible.
- Include real app icons early, not the default browser icon.
- Add `favicon.ico`, SVG favicon, PNG icons, Apple touch icon, and a web manifest.
- Keep the page installable and direct-load friendly.
- Verify production after deployment, not only local files.

## Build Philosophy

- Iterate from real device feedback.
- When a UI interaction feels confusing, simplify the mode model before adding more buttons.
- Remove features that cost performance but are not central to the experience.
- Prefer a polished small feature set over a crowded interface.
- Let the product's main task own the screen.
- Use animation, color, and audio only where they help the user understand or act.

## Portable Prompt For A New App

Use this style and interaction direction:

> Build a small wearable-first web app optimized for a black AR-style display. The app should have one clear primary interaction, support swipe-first navigation, and avoid tiny tap targets. Use a top pill for the current category/mode and a bottom pill for settings. The settings menu should be entered by a vertical swipe, use large pill rows, and reuse swipes for navigation and value changes. Keep visuals flat, high-contrast, and restrained. Avoid glows, shadows, blur filters, constant animation loops, and head-motion updates unless absolutely necessary. Prefer on/off state changes for performance. Fade nonessential UI after a few seconds so the main content can be studied without clutter. Include production-ready icons and deploy as a simple Vercel-hosted app.

