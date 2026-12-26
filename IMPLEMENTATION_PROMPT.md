# Implementation Prompt — Sensoria UI Redesign

Act as a senior product designer and frontend engineer. Redesign the existing Sensoria application using the specifications in:

- `DESIGN.md`
- `DESIGN_SYSTEM.md`
- `UX_GUIDELINES.md`
- `COMPONENTS.md`

## Mandatory workflow

### Phase 1 — Inspect before changing

1. Inspect the entire repository structure.
2. Identify the frontend framework, build tool, routing, styling system, component library, and current entry points.
3. Identify all existing pages, reusable components, assets, fonts, and responsive rules.
4. Locate the current chatbot flow, API client, environment-variable usage, authentication, conversation persistence, and model integration.
5. Read the README and existing project instructions.
6. Report a concise implementation plan and list any risks before making structural changes.

Do not assume a framework or invent file paths. Do not replace the existing stack just to match a preferred implementation.

### Phase 2 — Preserve functionality

The task is primarily a visual and UX redesign.

- Preserve the current LLM/API integration and request/response contract.
- Preserve authentication, routing, session handling, persistence, and existing working features.
- Do not expose API keys in frontend code.
- Do not hardcode secrets or change `.env` values.
- Do not remove working functionality without explaining why and receiving approval.
- Do not replace real data with mock data.
- Do not invent features such as mood tracking, assessments, analytics, or history if they do not exist.
- If the current architecture has a defect that blocks the redesign, explain it and make the smallest safe correction.

### Phase 3 — Build the design system

1. Implement the palette and semantic tokens from `DESIGN_SYSTEM.md`.
2. Establish typography, spacing, radii, borders, and responsive layout rules.
3. Build or adapt shared components.
4. Keep styles centralized and consistent with the existing project.
5. Use the existing icon library if one is installed; otherwise recommend a minimal option before adding a dependency.

### Phase 4 — Redesign screens

Implement the screens that actually exist in the repository, prioritizing:

1. Welcome/home.
2. Chat/conversation.
3. Existing conversation history, if supported.
4. Existing login/register screens, if present.
5. Existing settings/about screens, if present.

The welcome experience should use the heading “Un espacio para escucharte.” and a clear “Iniciar conversación” action, adapted to the current product flow.

The chat screen must be the strongest part of the experience: readable messages, clear composer, useful loading/error states, and a calm visual hierarchy.

### Phase 5 — Responsive and accessible behavior

Test at approximately:
- 320–375 px mobile.
- 390–430 px mobile.
- 768 px tablet.
- 1024 px laptop.
- 1280 px and wider desktop.

Check:
- No horizontal overflow.
- Composer remains usable with the mobile keyboard open.
- Navigation adapts to small screens.
- Buttons and controls have practical touch targets.
- Keyboard navigation and visible focus work.
- Text contrast is readable.
- Reduced-motion preference is respected.

### Phase 6 — Verify

Run the existing project scripts for linting, tests, and production build where available.

Manually verify:
- App starts using the documented command.
- A user can reach the chat.
- A message can still be sent to the configured model API.
- The actual response is rendered correctly.
- API errors are handled without losing the draft when possible.
- Existing routes and authentication still work.
- No fake controls or placeholder links remain.

## Visual acceptance criteria

The final interface must feel:
- Minimalist, calm, warm, and professional.
- Appropriate for an emotional-wellbeing / psychology-oriented product.
- Based on sage green, warm ivory, soft lavender, and dark graphite.
- Spacious, legible, and responsive.
- Human-centered without pretending the AI is a human psychologist.

Avoid:
- Neon, dominant gradients, excessive blur, excessive shadows.
- Generic admin-dashboard appearance.
- Overloaded cards and decorative charts.
- Unnecessary animations.
- Medical claims, diagnosis language, or promises of treatment.

## Final delivery

When finished, provide:
1. Summary of the screens redesigned.
2. List of important files created or modified.
3. Confirmation of preserved backend/API behavior.
4. Commands executed and their results.
5. Known limitations or remaining tasks.

Do not claim tests passed unless they were actually run. Do not stop after producing a mockup: implement the redesign in the real application.
