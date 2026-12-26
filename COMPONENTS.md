# Sensoria — UI Component Inventory

This document describes the reusable interface components expected in the redesign. Adapt names to the existing codebase and reuse existing components where possible.

## 1. Global shell

### `AppShell`
Responsibilities:
- Apply global background, typography, and page width.
- Render the shared header/navigation where appropriate.
- Provide a consistent responsive layout.
- Avoid duplicating layout logic across pages.

### `Brand`
Responsibilities:
- Display the Sensoria wordmark or existing logo.
- Provide a text fallback if the logo asset is unavailable.
- Do not invent a new logo asset or replace an existing approved brand asset without checking the repository.

### `TopNavigation`
Responsibilities:
- Show only implemented destinations.
- Indicate the current destination.
- Provide accessible mobile navigation.
- Keep account actions distinct from primary product actions.

## 2. Welcome experience

### `WelcomeHero`
Suggested content:
- Heading: “Un espacio para escucharte.”
- Supporting copy describing AI-powered emotional-wellbeing support.
- Primary CTA: “Iniciar conversación”.
- Optional small disclaimer.

### `ConversationStarter`
Responsibilities:
- Present an optional prompt as a suggestion, not a required choice.
- Populate the composer or begin a conversation only according to existing app behavior.
- Do not send a message without a clear user action.

## 3. Chat experience

### `ChatLayout`
Responsibilities:
- Constrain conversation width.
- Keep the message list readable.
- Position the composer safely.
- Support mobile and desktop layouts.

### `ChatHeader`
Responsibilities:
- Show a concise conversation label.
- Provide back/history controls only when those routes exist.
- Avoid unnecessary status indicators.

### `MessageList`
Responsibilities:
- Render messages in chronological order.
- Preserve readable spacing.
- Handle long content, lists, and links.
- Scroll appropriately without unexpectedly moving users while they read.

### `MessageBubble`
Variants:
- `user`
- `assistant`

Requirements:
- Distinguishable through alignment and surface treatment, not color alone.
- Long text must wrap.
- Support accessible content semantics.
- Do not imply that AI messages are written by a human.

### `TypingIndicator`
Responsibilities:
- Show only while a response is actually pending.
- Include an accessible status announcement.
- Avoid distracting animation and respect reduced motion.

### `ChatComposer`
Responsibilities:
- Multiline input where supported.
- Accessible label.
- Send button with clear name.
- Disabled/loading state during requests.
- Preserve draft on recoverable failure where possible.
- Do not exceed the viewport on mobile.

### `MessageError`
Responsibilities:
- Explain that the message could not be processed or sent.
- Offer retry only when the request can safely be repeated.
- Preserve the original message where possible.

## 4. Supporting components

### `AIInfoNotice`
A concise notice that the assistant is AI and may make mistakes.

### `ProfessionalCareNotice`
A clear explanation that Sensoria is not a substitute for professional mental-health care.

### `EmptyState`
A short explanation and one relevant next action. Never show fabricated conversations or activity.

### `ConfirmDialog`
Use for irreversible actions only. Must support keyboard focus, escape behavior where appropriate, and clear action labels.

### `Toast` / `InlineAlert`
Use for transient success or error feedback. Important errors must remain visible long enough to be read and should not be conveyed by color alone.

## 5. Component implementation rules

- Follow the existing framework, naming conventions, and folder structure.
- Keep components focused and reusable, but do not create abstractions for one-line elements without a reason.
- Keep business logic and API integration out of purely presentational components where the existing architecture allows.
- Use existing API clients, hooks, stores, and state management.
- Do not duplicate API requests or change backend contracts during a visual redesign.
- Use semantic HTML before custom interactive elements.
- Add loading, empty, error, disabled, and focus states.
- Do not leave dead buttons, fake links, or placeholder actions.
