# OneFold

OneFold is a lightweight, high‑performance JavaScript library designed for building user interfaces using a functional and reactive approach. It combines the simplicity of a minimal API with powerful features like a compact virtual DOM, stateful hooks, and a flexible component model. Whether you're creating small widgets or complex applications, OneFold offers an intuitive and efficient way to build interactive UIs with minimal overhead and maximum control.

## Key Features

- **Tiny footprint:** Lightweight and fast virtual DOM diffing and rendering.
- **Declarative UI:** Compose interfaces using JSX‑like syntax or `h()` calls.
- **Hooks:** Familiar `useState`, `useRef`, and `useEffect` for state and side‑effects.
- **Component model:** Function components with local state and effects.
- **Optional Router:** Minimal client‑side routing solution, now supporting parameterised routes and 404 fallbacks.
- **Live State Preview:** Inspect your component’s hooks state as JSON during development.
- **Accessibility:** Built‑in support for ARIA attributes and labels, with examples.
- **No build step required:** Works with plain JavaScript or TypeScript and can be embedded directly in a single file.

## Quick Start

You can start using OneFold in two ways:

### Using npm

Install OneFold as a dependency:

```bash
npm install onefold
```

Then import the primitives you need:

```js
import { h, mount, useState, useRef, useEffect } from 'onefold';

function App() {
  const [count, setCount] = useState(0);
  return h('button', { onClick: () => setCount(c => c + 1) }, `Count: ${count}`);
}

mount(App, document.getElementById('app'));
```

### Single‑file usage

You can also embed OneFold directly in an HTML file without any build step. See `index.html` for a complete demo that includes the core runtime, routing, live state preview, and accessibility.

```html
<!-- Include OneFold core and your components in a single file -->
<!DOCTYPE html>
<html>
<body>
  <div id="app"></div>
  <script>
    // Define h(), mount(), useState(), etc. here...
    // Define your components and call mount()
  </script>
</body>
</html>
```

## API Reference

See [`docs/api-reference.md`](docs/api-reference.md) for a detailed reference of all exported functions including examples and edge cases.

## Architecture

OneFold internally uses a lightweight virtual DOM. On each render it generates a new VNode tree, compares it to the previous one using a fast, index‑based diffing algorithm, and applies the minimal set of changes to the real DOM. Hooks like `useState`, `useRef` and `useEffect` provide stateful logic and side‑effects that persist across renders. A concise overview of how these pieces fit together can be found in [`docs/architecture.md`](docs/architecture.md).

## Performance & Limitations

OneFold is optimised for small to medium UIs:

- Diffing is index‑based by default, which is fast but assumes children are not reordered. See [`docs/performance.md`](docs/performance.md) for guidance on adding keyed diffing.
- Effects are run after each render; batching and memoisation are not built in.
- Advanced features like context, memo, lazy loading and SSR are part of the future roadmap.

## Optional Router & Live State Preview

A minimal hash‑based router is available and fully documented in [`docs/router.md`](docs/router.md). The integrated live state preview shows the current hook values for the active component, making it easy to introspect state during development.

## Examples

The `examples/` folder contains self‑contained demos:

- **counter:** A simple counter demonstrating all hooks.
- **todo:** A todo list showing lists, keyed items and events.
- **router‑demo:** A multi‑page app using the router.
- **pwa:** A progressive web app example with a manifest and service worker.

See each folder’s `index.html` for details.

## Roadmap

Our plans for future releases are tracked in [`docs/roadmap.md`](docs/roadmap.md). Upcoming features include keyed diffing, server‑side rendering, devtools integration, context support and more.

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE) for details.