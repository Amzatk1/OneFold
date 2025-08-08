# OneFold

OneFold is a lightweight, high-performance JavaScript library designed for building user interfaces using a functional and reactive approach. It combines the simplicity of a minimal API with powerful features like a compact virtual DOM, stateful hooks, and a flexible component model. Whether you're creating small widgets or complex applications, OneFold offers an intuitive and efficient way to build interactive UIs with minimal overhead and maximum control.

## Key Features

- **Tiny footprint:** Lightweight and fast virtual DOM diffing and rendering.
- **Declarative UI:** Compose interfaces using JSX-like syntax or `h()` calls.
- **Hooks:** Familiar `useState`, `useRef`, and `useEffect` for state and side-effects.
- **Component model:** Function components with local state and effects.
- **Optional Router:** Minimal client-side routing solution.
- **No build step required:** Works with plain JavaScript or TypeScript.

## Quick Start

Install via npm:

```bash
npm install onefold
```

Or include directly in your HTML (UMD build), which works offline and requires no build step:

```html
<script src="https://unpkg.com/onefold/dist/onefold.min.js"></script>
```

### Example Usage

```js
import { h, mount, useState, useEffect } from 'onefold';

function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  return h('div', {},
    h('p', {}, `Count: ${count}`),
    h('button', { onclick: () => setCount(count + 1) }, 'Increment')
  );
}

mount(h(Counter), document.getElementById('app'));
```

Or with JSX (if using a bundler and appropriate pragma):

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
mount(<Counter />, document.getElementById('app'));
```

## API Documentation

### `h(type, props, ...children)`

Creates a virtual DOM node. Used to build UI trees.

**Parameters:**
- `type`: string (HTML tag) or function (component)
- `props`: object (attributes, event handlers, etc.)
- `children`: nested children (strings, numbers, VNodes)

**Returns:** A VNode object representing the virtual node.

**Example:**
```js
const vnode = h('div', { class: 'box' }, 'Hello!');
```

### `mount(vnode, container)`

Renders a virtual node into a real DOM container.

**Parameters:**
- `vnode`: The root VNode (from `h` or a component)
- `container`: DOM element to mount into

**Returns:** The mounted DOM element.

**Example:**
```js
mount(h(App), document.getElementById('root'));
```

### `render(vnode, container)`

Alias for `mount`; updates the UI to match the given VNode.

**Parameters and return value:** Same as `mount`.

### `useState(initialValue)`

Hook for stateful values in function components.

**Returns:** `[value, setValue]` — the current state and a function to update it.

**Example:**
```js
function Toggle() {
  const [on, setOn] = useState(false);
  return h('button', { onclick: () => setOn(!on) }, on ? 'ON' : 'OFF');
}
```

### `useRef(initialValue)`

Persistent, mutable ref object for storing values across renders.

**Returns:** `{ current: value }` — an object with a mutable `current` property.

**Example:**
```js
function FocusInput() {
  const inputRef = useRef(null);
  return h('input', {
    ref: el => inputRef.current = el,
    onfocus: () => console.log('Focused!')
  });
}
```

### `useEffect(effect, deps)`

Runs a side-effect after render. Cleans up if effect returns a function.

**Parameters:**
- `effect`: function to run after render (may return cleanup)
- `deps`: dependency array (effect re-runs if any value changes)

**Returns:** None.

**Example:**
```js
useEffect(() => {
  const timer = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(timer);
}, []);
```

## Architecture Overview

### VNode Shape
A VNode is a plain object:
```js
{
  type: 'div' | ComponentFunction,
  props: { ... },
  children: [ VNode | string | number ]
}
```

### Render Flow
On each render, OneFold generates a new VNode tree by calling the root component. It then compares this new tree with the previous one using a fast, index-based diffing algorithm, and applies only the minimal set of DOM updates needed to reflect changes. Hooks maintain component state and effects across renders, ensuring consistent behavior.

### Reconciliation
OneFold uses a fast, index-based diffing algorithm to update the DOM. On each render, it compares the new VNode tree to the previous one, updating only the changed nodes.

### Hooks Model
- Hooks (`useState`, `useRef`, `useEffect`) are tracked per component instance.
- Each function component maintains its own hook state array.
- On each render, hooks are called in the same order.

## Performance Notes & Limitations

- **Index-based diff:** By default, OneFold diffs children by index, not by key. This approach is fast and efficient for lists that do not reorder or have stable order.
- **When to prefer keyed diff:** If your list items can be reordered, inserted, or deleted dynamically, using keys is recommended to avoid rendering glitches and improve performance.
- **Adding simple keyed diff:** While OneFold does not include keyed diffing by default, you can implement a simple keyed reconciliation by passing a `key` prop to your VNodes and customizing the diffing logic in your application or contributing an enhancement to OneFold.

**Example (with key):**
```js
items.map(item => h('li', { key: item.id }, item.text));
```

## Optional Router Usage

OneFold includes a minimal router for client-side navigation; however, it is **not included in the core package** and must be imported separately.

**Example:**
```js
import { Router, Route, Link } from 'onefold/router';

function App() {
  return h(Router, {},
    h('nav', {},
      h(Link, { to: '/' }, 'Home'),
      h(Link, { to: '/about' }, 'About')
    ),
    h(Route, { path: '/', component: Home }),
    h(Route, { path: '/about', component: About })
  );
}
```

## Roadmap

### Core Enhancements
- Keyed diffing for dynamic lists
- SSR (Server-Side Rendering) support

### Tooling
- Devtools integration
- Improved TypeScript types

### Ecosystem
- Additional components and utilities
- Community contributions and plugins

## License

MIT License

Copyright (c) 2024 OneFold Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.