# Sensoria — UX Guidelines

## 1. Primary user journey

1. User arrives at Sensoria.
2. User understands in plain language what the product offers and that it is AI-powered.
3. User can start a conversation without unnecessary steps.
4. User writes a message and receives a clear response state.
5. User can continue, start a new conversation, or leave without pressure.

Do not add onboarding screens or mandatory questionnaires unless the existing product requires them.

## 2. Welcome screen

The welcome screen should answer three questions quickly:
- What is Sensoria?
- What can I do here?
- What are the limits of the AI?

Suggested hierarchy:
1. Brand mark and navigation.
2. Main heading: “Un espacio para escucharte.”
3. One or two lines explaining the experience.
4. Primary CTA: “Iniciar conversación”.
5. Optional conversation starter suggestions.
6. Short AI and professional-care disclaimer.

Avoid long marketing copy and unsupported claims such as “mejora tu salud mental garantizada”.

## 3. Conversation flow

- The composer must be easy to find.
- Enter should send only if that behavior is clearly communicated; Shift+Enter should insert a newline when multiline input is supported.
- Disable duplicate submissions while a request is in progress.
- Show that the system is responding, but do not display fabricated partial answers.
- On network/API failure, show a concise explanation and a retry action if safe.
- Keep the user's unsent text when possible.
- Do not silently discard messages.
- Avoid interruptive modals for routine actions.

## 4. Conversation history

Only build history UI if the backend already supports it or the feature is included in the agreed implementation scope.

- Use neutral titles and dates.
- Avoid displaying sensitive message snippets in the list by default.
- Provide clear delete behavior only if deletion is implemented.
- Confirm irreversible deletion.
- Explain empty history and provide a start-conversation action.

## 5. Forms and settings

- Ask only for information that is necessary.
- Explain why sensitive information is requested, if it is requested at all.
- Do not make personal disclosure mandatory for basic use.
- Use explicit labels and helpful validation.
- Avoid collecting age, diagnosis, medication, or other sensitive details unless there is a clear, reviewed product requirement.

## 6. Writing and microcopy

Use Spanish by default. Keep language warm, direct, and non-judgmental.

Preferred:
- “¿Sobre qué te gustaría conversar?”
- “Puedes compartirlo a tu propio ritmo.”
- “No pude enviar el mensaje. Inténtalo de nuevo.”
- “La respuesta fue generada por inteligencia artificial.”

Avoid:
- “Tu psicólogo personal”.
- “Diagnóstico instantáneo”.
- “Te curaremos”.
- “Sé exactamente lo que estás sintiendo”.
- “Debes contarme todo”.

## 7. Trust and safety UX

- Identify the assistant as AI in the interface.
- State that responses can be inaccurate.
- State that Sensoria does not provide diagnosis or treatment.
- Do not imply confidentiality or encryption beyond what the actual system guarantees.
- Provide an appropriate route to local emergency help for urgent danger, coordinated with the product's safety policy and target countries.
- Do not present the chatbot as the only source of support.
- Avoid dark patterns, streaks, guilt-based reminders, or pressure to return.

## 8. Mobile UX

- Keep the main action visible without excessive scrolling.
- Ensure the composer remains usable when the on-screen keyboard opens.
- Avoid tiny icons and tightly packed controls.
- Use a single-column layout for conversation.
- Ensure dialogs fit the viewport and can be dismissed accessibly.

## 9. UX acceptance checklist

- [ ] A first-time user understands the product within a few seconds.
- [ ] Starting a conversation is obvious.
- [ ] The AI identity and limitations are visible.
- [ ] Sending, waiting, success, and failure states are clear.
- [ ] The interface never invents capabilities or data.
- [ ] No interaction traps keyboard or screen-reader users.
- [ ] Mobile composer is not obscured.
- [ ] No coercive or guilt-based copy is present.
