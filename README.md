# fanta-modal

A modern, accessible React modal library built with TypeScript. Provides a robust foundation for managing modal dialogs with support for stacked modals, focus management, keyboard interactions, and automatic DOM inertness handling.

## Features

- **Context-based State Management** – Centralized modal stack with programmatic open/close control
- **Stacked Modals** – Support for multiple modals displayed simultaneously with proper layering
- **Focus Trap** – Automatic focus management that cycles through focusable elements
- **Escape Key Handling** – Close modals with the Escape key (top modal only)
- **Scroll Lock** – Prevent body scroll when any modal is open
- **Inert Attribute** – Automatically make the app root inert when modals are active for accessibility
- **Portal Rendering** – Render modals outside the component tree using React portals
- **Controlled & Uncontrolled** – Choose between programmatic control or simple on/off state
- **Fully Typed** – Complete TypeScript support with proper type inference
- **Accessibility** – Built-in ARIA attributes and semantic HTML

## Installation

```bash
npm install @awtechs/fanta-modal react react-dom
```

## Usage

### Basic Setup

Wrap your app with the `ModalProvider` and include a modal root element:

```tsx
import { ModalProvider, ModalRoot } from '@awtechs/fanta-modal';

export default function App() {
  return (
    <ModalProvider>
      <div id="root">
        {/* Your app content */}
      </div>
      <div id="modal-root" />
    </ModalProvider>
  );
}
```

### Programmatic Modal Control

Use the `useModal` hook to open, close, and manage modals:

```tsx
import { useModal, ModalContent, ModalOverlay } from '@awtechs/fanta-modal';

export function MyComponent() {
  const { open, closeTop } = useModal();

  const handleOpenModal = () => {
    open(
      <ModalOverlay onClick={closeTop}>
        <ModalContent label="Confirm Action">
          <p>Are you sure?</p>
          <button onClick={closeTop}>Cancel</button>
        </ModalContent>
      </ModalOverlay>
    );
  };

  return <button onClick={handleOpenModal}>Open Modal</button>;
}
```

### Controlled Modal

For simpler use cases, use `ControlledModal` to manage modal visibility locally:

```tsx
import { useState } from 'react';
import { ControlledModal, ModalContent } from '@awtechs/fanta-modal';

export function SimpleModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <ControlledModal open={isOpen}>
        <ModalContent label="Hello">
          <p>This is a modal!</p>
          <button onClick={() => setIsOpen(false)}>Close</button>
        </ModalContent>
      </ControlledModal>
    </>
  );
}
```

## API Reference

### ModalProvider

Context provider that manages the modal stack. Must wrap all components that use modal hooks.

**Props:**
- `children` (ReactNode) – App content to wrap

### useModal()

Hook to access the modal context and control modals programmatically.

**Returns:**
```typescript
{
  stack: ModalInstance[];        // Array of open modals
  open(content: ReactNode): string;  // Opens a modal, returns unique ID
  close(id: string): void;       // Closes specific modal by ID
  closeTop(): void;              // Closes the topmost modal
}
```

**Example:**
```tsx
const { open, close, closeTop, stack } = useModal();

const id = open(<p>Content</p>);
close(id);        // Close by ID
closeTop();       // Close the top modal
```

### ModalRoot

Component that renders the modal stack as portals. Must be placed after your main app root.

**Props:**
- `children` (ReactNode, optional) – Not required; renders portal content

**Example:**
```tsx
<div id="root">Your app</div>
<ModalRoot />  {/* or */}
<div id="modal-root" />
```

### ModalContent

Accessible dialog content wrapper with ARIA attributes.

**Props:**
- `children` (ReactNode) – Modal body content
- `labelledBy` (string, optional) – ID of element that labels the modal
- `describedBy` (string, optional) – ID of element that describes the modal
- `label` (string, optional) – Accessible label for the modal
- `...rest` (HTMLAttributes) – Standard div attributes (className, style, etc.)

**Example:**
```tsx
<ModalContent label="Confirm" className="modal-dialog">
  <p>Confirm this action</p>
</ModalContent>
```

### ModalOverlay

Simple overlay/backdrop component that typically wraps `ModalContent`.

**Props:**
- `children` (ReactNode) – Content to display (usually ModalContent)
- `onClick` (function, optional) – Callback when overlay is clicked

**Example:**
```tsx
<ModalOverlay onClick={closeTop}>
  <ModalContent>Your content</ModalContent>
</ModalOverlay>
```

### ControlledModal

Simple controlled modal that renders to a portal based on an `open` prop.

**Props:**
- `open` (boolean) – Whether the modal is visible
- `children` (ReactNode) – Modal content

**Example:**
```tsx
<ControlledModal open={isOpen}>
  <ModalContent>Controlled content</ModalContent>
</ControlledModal>
```

### useFocusTrap(active: boolean)

Hook to trap focus within a modal element. Automatically cycles focus through focusable elements.

**Parameters:**
- `active` (boolean) – Whether focus trap is enabled

**Returns:**
- `RefObject<HTMLElement | null>` – Ref to attach to the container element

**Example:**
```tsx
const ref = useFocusTrap(isActive);
<div ref={ref}>
  <button>Focused element 1</button>
  <button>Focused element 2</button>
</div>
```

### EscapeEffect

Component that closes the top modal when Escape is pressed. Must be inside `ModalProvider`.

**Example:**
```tsx
<ModalProvider>
  <EscapeEffect />
  {/* rest of app */}
</ModalProvider>
```

### ScrollLockEffect

Component that locks body scroll when any modal is open. Must be inside `ModalProvider`.

**Example:**
```tsx
<ModalProvider>
  <ScrollLockEffect />
  {/* rest of app */}
</ModalProvider>
```

### InertEffect

Component that adds the `inert` attribute to the app root when modals are open (prevents background interaction). Must be inside `ModalProvider`.

**Example:**
```tsx
<ModalProvider>
  <InertEffect />
  {/* rest of app */}
</ModalProvider>
```

## Complete Example

```tsx
import { useState } from 'react';
import {
  ModalProvider,
  ModalRoot,
  useModal,
  ModalContent,
  ModalOverlay,
  EscapeEffect,
  ScrollLockEffect,
  InertEffect,
} from '@awtechs/fanta-modal';

function App() {
  return (
    <ModalProvider>
      <EscapeEffect />
      <ScrollLockEffect />
      <InertEffect />

      <div id="root">
        <Main />
      </div>

      <div id="modal-root" />
      <ModalRoot />
    </ModalProvider>
  );
}

function Main() {
  const { open, closeTop } = useModal();
  const [count, setCount] = useState(0);

  const showConfirm = () => {
    open(
      <ModalOverlay onClick={closeTop}>
        <ModalContent label="Confirm">
          <h2>Increment Counter?</h2>
          <p>Current count: {count}</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => { setCount(c => c + 1); closeTop(); }}>
              Yes
            </button>
            <button onClick={closeTop}>No</button>
          </div>
        </ModalContent>
      </ModalOverlay>
    );
  };

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={showConfirm}>Open Modal</button>
    </div>
  );
}

export default App;
```

## Architecture

The library is organized into focused modules:

- **context/** – `ModalProvider` and `useModal` hook for state management
- **portal/** – `ModalRoot` for rendering modals as portals
- **components/** – `ModalContent` and `ModalOverlay` UI components
- **effects/** – `EscapeEffect`, `ScrollLockEffect`, `InertEffect` side-effect handlers
- **focus/** – `useFocusTrap` for keyboard navigation and focus management
- **controlled/** – `ControlledModal` for simple, local modal state

## Accessibility

This library is built with accessibility in mind:

- **ARIA Attributes** – `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, `aria-label`
- **Focus Management** – `useFocusTrap` ensures keyboard navigation stays within modals
- **Inert Content** – `InertEffect` makes background content non-interactive
- **Keyboard Navigation** – Tab/Shift+Tab cycles through focusable elements; Escape closes modals
- **Semantic HTML** – Proper heading hierarchy and button elements

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires React 18+

## License

MIT

## Contributing

Contributions are welcome. Please ensure TypeScript types are correct and components remain accessible.

```

Build with:
```bash
npm run build
```

Outputs to `dist/` with declaration files for full type support.
