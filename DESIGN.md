# Sensoria — Product & Visual Design Brief

## 1. Product vision

Sensoria is an AI-powered emotional-wellbeing companion. It gives people a calm, respectful place to express what they are experiencing, reflect, and discover general wellbeing resources.

Sensoria is **not a therapist, psychologist, diagnostic system, emergency service, or replacement for professional care**. Never describe the AI as a licensed professional or imply that it can diagnose, treat, or guarantee outcomes.

## 2. Design direction

Use the visual direction **Calm Psychology UI**: minimalist, warm, human, trustworthy, accessible, and contemporary.

The experience should feel like a thoughtfully designed wellbeing product—not a hospital portal, generic admin dashboard, or generic AI chat clone.

Core qualities:
- Calm: generous whitespace, restrained color, low visual noise.
- Trustworthy: clear hierarchy, predictable interactions, transparent AI limitations.
- Human: warm, plain-language copy; avoid robotic or overly clinical language.
- Modern: polished responsive interface and subtle interaction feedback.
- Accessible: readable contrast, keyboard support, clear focus states, and reduced-motion support.

Avoid:
- Neon colors, gradients as a dominant visual treatment, glassmorphism overload.
- Dense dashboards, excessive cards, unnecessary charts, gamification, streak pressure.
- Medical claims, diagnostic labels, or language that suggests the AI knows exactly how a person feels.
- Overly childish illustrations, stock-photo clichés, or stereotypical mental-health imagery.

## 3. Visual identity

### Color palette

Use these design tokens as the starting point. Keep the palette consistent and centralize it in the project's theme/CSS variables.

| Token | Hex | Intended use |
|---|---|---|
| `--color-primary` | `#718B78` | Primary actions, selected states, key accents |
| `--color-primary-soft` | `#DDE8DC` | Soft surfaces, subtle highlights |
| `--color-lavender` | `#E9E2F0` | Secondary accent, optional supportive panels |
| `--color-background` | `#F8F6F0` | Main warm background |
| `--color-surface` | `#FFFFFF` | Cards, dialogs, chat surfaces |
| `--color-text` | `#303A35` | Main text |
| `--color-text-muted` | `#68766C` | Secondary text |
| `--color-border` | `#E5E7E1` | Dividers and subtle borders |
| `--color-success` | `#557A61` | Non-critical success feedback |
| `--color-warning` | `#A9793D` | Caution messages |
| `--color-danger` | `#A65353` | Error and safety-critical notices |

Do not use color alone to communicate meaning. Check text/background contrast before implementation. If a token fails contrast at a particular text size, adjust the foreground/background pairing rather than sacrificing readability.

### Typography

Preferred direction:
- Primary UI font: **Inter** (or a similar highly legible sans-serif already available in the project).
- Optional editorial/display font: **DM Serif Display**, used sparingly for large welcome headings only.
- Body text should remain sans-serif for readability.
- Use a consistent type scale; avoid too many font weights and sizes.

Suggested scale:
- Page title: 32–40 px desktop; 28–32 px mobile.
- Section title: 20–24 px.
- Body: 15–16 px.
- Supporting text: 13–14 px.
- Small labels: 12–13 px; never use tiny text for important information.

### Shape, spacing, and surfaces

- Use a spacing system based on 4 px increments.
- Cards and input surfaces: 12–18 px radius.
- Buttons: 10–12 px radius; pill buttons only where they make sense.
- Borders should be subtle and shadows rare, soft, and restrained.
- Use whitespace to separate sections rather than adding extra borders.
- Keep line length comfortable (roughly 60–75 characters for long-form text).

### Iconography and imagery

- Use one consistent outline icon family (Lucide is suitable if already installed).
- Icons must support a label or have an accessible name when interactive.
- Avoid mixing emoji, filled icons, and multiple icon libraries.
- Prefer abstract organic shapes or simple illustrations over clinical stock imagery.
- Do not use imagery that implies a specific diagnosis or promises recovery.

## 4. Experience and information architecture

Build a simple, conversation-first experience. The recommended initial structure is:

1. **Welcome / home**
   - Sensoria identity and concise value proposition.
   - A clear primary action to start or continue a conversation.
   - A short explanation of what Sensoria can and cannot do.
   - Optional suggested conversation starters, phrased gently and without pressure.

2. **Conversation**
   - Clear conversation title or context.
   - Readable message history.
   - Distinct but subtle user and AI message styles.
   - Composer fixed or naturally anchored at the bottom without covering messages.
   - Clear sending, loading, error, and retry states.
   - A visible way to return to home or conversation history.

3. **Conversation history** (only if supported by the current product)
   - Simple list with date and user-editable or neutral titles.
   - Do not expose sensitive message previews unnecessarily.
   - Provide clear delete controls if deletion is supported.

4. **About / help / safety**
   - Explain that AI responses may be inaccurate.
   - Explain privacy and data handling using the project's actual policy.
   - Give appropriate guidance to seek professional or emergency help when needed.

Do not invent product capabilities. If a feature is not implemented in the existing application or backend, do not display it as functional. Mark planned features clearly or leave them out.

## 5. Conversation design

The chatbot is the core of Sensoria. Its interface should:
- Keep messages easy to scan with readable line lengths and adequate spacing.
- Distinguish AI and user messages without relying only on color.
- Support long responses, lists, links, and accessible formatting.
- Show a clear loading/typing state without pretending that a response is already available.
- Preserve the user's draft when a request fails, where technically possible.
- Provide a retry action for recoverable errors.
- Avoid excessive animations and auto-scrolling that interrupts reading.
- Make it clear when a response is generated by AI.

Suggested welcome copy:
> Un espacio para escucharte.
>
> Puedes compartir lo que tienes en mente a tu propio ritmo. Sensoria puede ayudarte a explorar ideas y encontrar recursos generales para tu bienestar emocional.

Suggested disclaimer:
> Sensoria utiliza inteligencia artificial y ofrece acompañamiento informativo. No sustituye la atención de un profesional de salud mental ni brinda diagnósticos o tratamientos.

Suggested composer placeholder:
> Escribe lo que te gustaría compartir…

Suggested starters:
- “Quiero ordenar mis pensamientos.”
- “Me gustaría hablar sobre mi día.”
- “Busco algunas ideas para manejar el estrés.”
- “Quiero conocer ejercicios sencillos de bienestar.”

Do not imply that users must disclose personal information. Do not pressure them to continue.

## 6. Responsive behavior

Design mobile-first and support:
- Small phones: approximately 320 px and above.
- Common phones: 375–430 px.
- Tablets: 768–1024 px.
- Desktop: 1280 px and above.

Rules:
- On mobile, avoid a permanently visible wide sidebar; use a compact header and accessible navigation/drawer if needed.
- Keep the message composer visible and ensure it does not overlap the keyboard or message content.
- Use touch targets of at least 44 × 44 px where practical.
- On desktop, constrain the conversation column for comfortable reading instead of stretching messages across the full viewport.
- Test portrait and landscape layouts.
- No horizontal scrolling at supported widths.

## 7. Motion and interaction

- Use short, subtle transitions (roughly 150–220 ms) for hover, focus, and opening surfaces.
- Avoid bouncing, pulsing, parallax, or decorative movement.
- Respect `prefers-reduced-motion`.
- Provide visible hover, focus, active, disabled, loading, and error states.
- Never use animation as the only indicator of loading or status.

## 8. Content and tone

Use Spanish as the default interface language unless the existing application has a configured language system.

Tone:
- Warm, respectful, calm, non-judgmental, and direct.
- Use plain language and short sentences.
- Avoid exaggerated reassurance, certainty, diagnosis, or promises.
- Do not call the user by pet names.
- Do not say “sé exactamente cómo te sientes”.
- Prefer “Si te parece, podemos explorar…” over commands or pressure.

## 9. Safety, trust, and privacy

- Present the assistant as AI, not as a human professional.
- Do not claim to diagnose or treat mental-health conditions.
- If a user may be in immediate danger or describes an emergency, the product's safety flow should encourage contacting local emergency services or a trusted person. Do not rely on visual design alone; coordinate with the backend/model safety behavior.
- Do not fabricate privacy guarantees. Display only claims supported by the actual implementation and privacy policy.
- Do not add analytics, tracking, or collection of sensitive information as part of a visual redesign.
- Avoid showing sensitive message content in notifications, previews, or history cards unless the user explicitly chooses it.

## 10. Definition of done

The redesign is complete only when:
- The experience consistently follows this design direction.
- Existing authentication, API calls, model integration, persistence, and routing still work.
- All primary screens are responsive.
- Loading, empty, error, disabled, and success states are designed.
- Keyboard navigation and focus states work.
- Contrast and text sizing are checked.
- No nonfunctional buttons, fake metrics, placeholder links, or invented features remain.
- The project builds and runs using its existing documented commands.
