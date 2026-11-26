# 🟦 Radix UI

## 🚀 Features

- Global theming and live light/dark mode toggling with `<Theme>`
- Responsive layout primitives using `<Container>`, `<Section>`, `<Flex>`, and `<Grid>`
- Form controls with controlled React state (`<TextField>`, `<Select>`, `<TextArea>`, `<Switch>`, `<Slider>`)
- Uncontrolled form inputs (`<Checkbox>`, `<TextField>`) demonstrating hybrid state patterns
- Tabbed navigation across forms, data tables, and interactive overlays
- Accessible modals (`<Dialog>` vs. `<AlertDialog>`), dropdown menus, and tooltips
- Built-in keyboard navigation and automatic focus trapping
- Live State Inspector displaying real-time React state values as JSON

## 🧠 Key Concepts

### Global Theme Provider (`<Theme>`)

The entire application is wrapped in `<Theme>`, which provides design tokens (colors, spacing, border radius, and appearance) to every child component without requiring custom CSS classes.

### Compound Component Pattern

Complex components like `Tabs`, `Dialog`, `AlertDialog`, `DropdownMenu`, `Select`, and `Table` are composed of sub-components (`Root`, `Trigger`, `Content`, `Item`). This keeps component APIs clean, readable, and flexible.

### Controlled vs. Uncontrolled Components

The demo highlights both patterns:

- **Controlled:** `SegmentedControl`, `Select`, `TextArea`, `Switch`, and `Slider` bind directly to React `useState` hooks via `value`/`checked` and `onValueChange`/`onCheckedChange`.
- **Uncontrolled:** Components like `Checkbox` and `TextField.Root` manage their own internal state using `defaultChecked` and `defaultValue`.

### State Synchronization Across Views

State values such as `progress` are shared across separate UI tabs, updating both the `<Code>` readout in the Forms tab and the `<Progress>` bar in the Data tab.

### Accessibility & Focus Management

Overlays (`Dialog`, `AlertDialog`, `DropdownMenu`, and `Tooltip`) automatically handle ARIA attributes, keyboard shortcuts (`Tab`, `Enter`, `Esc`), scroll locking, and focus restoration when closed.

### `Dialog` vs. `AlertDialog` Behavior

The Overlays tab contrasts standard modals (`<Dialog>`), which close on outside clicks or `Esc`, with confirmation modals (`<AlertDialog>`), which require explicit user action for destructive operations.

### Layout & Spacing Tokens

Instead of writing custom stylesheets, layout structure and spacing rely on Radix layout primitives (`Box`, `Flex`, `Grid`, `Container`, `Section`) and scale props (`p="4"`, `gap="3"`, `mb="5"`).

### Type Safety with TypeScript

Union types (such as `"light" | "dark"` for theme appearance) and typed event handlers ensure state updates and component props remain type-safe.

## 🔧 Tech Stack

- Vite
- React
- TypeScript
- Node.js
- Radix UI Themes (`@radix-ui/themes`)
- Biome
