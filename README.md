# Login Flow Assignment

React + TypeScript implementation of a multi-step account creation flow based on the provided Figma design.

## Overview

The UI is structured around two main areas:

- A visual hero section that sets the context for the account creation journey.
- A form card that guides the user through account setup step by step.

The form is intentionally modeled as a step-up flow. Each step collects one part of the user profile, and the accumulated data is shown back to the user in the final confirmation state.

## Tech Stack

- React
- TypeScript
- Vite
- SCSS/Sass
- Font Awesome icons

## Core Design Decisions

### Step-Based Flow

The Figma design suggested a guided account creation experience rather than a single long form. Because of that, the implementation uses a dedicated step flow pattern.

The flow starts with account type selection and then moves through mobile verification, OTP verification, email, user information, password creation, and final confirmation.

This keeps each screen focused and makes validation easier to reason about because every step owns its immediate inputs and interactions.

### Added Email Step

The shared Figma/design reference did not include a dedicated email collection screen. However, the final confirmation card includes user details, and email is a natural part of the account creation flow.

Because of that, an email step was added to make the flow complete and to avoid showing missing information in the final confirmation state.

### Reducer for Flow State

The account flow uses `useReducer` to manage shared state such as:

- Account type
- Phone number and country code
- Email
- User name
- Password
- Current step

A reducer was chosen because the flow has several explicit state transitions: setting field values, moving forward, moving backward, and resetting the flow. Using named actions keeps these transitions predictable and easier to extend.

### Context for Shared Step Data

The step components need access to both the current flow state and the dispatch function. Instead of passing props through every level, the flow exposes this through `AccountStepupFlowContext`.

This keeps the layout and step container clean while allowing individual steps to update only the data they are responsible for.

### Reusable Components

The UI is broken into reusable pieces such as:

- `Input`
- `PasswordField`
- `PhoneNumberField`
- `Dropdown`
- `Button`
- `OptionsCard`
- `OTPField`
- `Modal`
- `ProgressBar`
- `Step`

This avoids repeating form logic and styling across the flow. It also makes interaction states like focus, hover, validation, and disabled styling easier to keep consistent.

### SCSS Styling

SCSS was used because it fits well with component-level styling while still allowing shared design tokens.

The project keeps common values such as spacing, colors, radii, and input sizes in `src/styles/_variables.scss`. Component styles then import those variables, which helps keep the UI visually consistent with the Figma design.

SCSS also helps keep nested component states readable, for example selected option cards, invalid input states, hover states, and modal styling.

### Icon Choices

The Figma design appears to use icons from the Font Awesome Pro library. Since the Pro icon set was not available in this implementation, the closest matching free Font Awesome icons were used instead.

This keeps the visual language close to the design while avoiding unavailable paid assets.

### Validation and Interaction States

The form includes validation and feedback for key user inputs:

- Phone number validation
- OTP length validation
- Email validation
- Required first name validation
- Password and confirm password validation

Interactive elements include hover/focus states, password visibility toggling, OTP resend timing, modal focus behavior, and progress indication.

The shared `Step` component also supports keyboard submission. Pressing Enter on a step triggers the same action as the Continue button, while preserving native behavior for buttons, dropdowns, textareas, links, and modal interactions.

### Accessibility Considerations

Several controls use semantic HTML elements where interaction is required:

- Account options are buttons.
- OTP resend is a button.
- The success modal uses dialog semantics.
- Password visibility buttons include accessible labels.
- Validation errors are announced using alert semantics where appropriate.

## Project Structure

```text
src/
  components/
    AccountStepupFlow/
    Button/
    Dropdown/
    Input/
    LoginSteps/
    Modal/
    OTPField/
    OptionsCard/
    PasswordField/
    PhoneNumberField/
    ProgressBar/
    Step/
    layouts/
  styles/
  utils/
```

## Available Scripts

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run lint checks:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

The implementation focuses on matching the Figma layout, keeping the form flow understandable, and making the state management explicit through reducer actions.
