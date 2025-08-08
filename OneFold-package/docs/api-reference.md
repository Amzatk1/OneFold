# API Reference

This document describes the public API of OneFold. All functions are available in the `onefold` package or defined directly in your HTML when using the single‑file approach.

## `h(type, props, ...children)`

Creates a virtual node. `type` can be a string for native DOM elements or a function for components. `props` is an object containing attributes, event handlers and special properties like `class` or `style`. Children can be nested arrays, strings, numbers or other VNodes.

**Returns:** a VNode object.

**Example:**

```js
const vnode = h('div', { class: 'box', onClick: () => alert('Hi') }, 
  'Hello ',
  h('strong', null, 'World')
);
```

## `mount(Component, container?)`

Mounts a root component into a DOM container. If `container` is omitted, OneFold looks for an element with id `app`. The `Component` can be a function component or a VNode. Calling `mount()` triggers an initial render and sets up state management for subsequent updates.

**Returns:** the mounted DOM element.

**Example:**

```js
function App() { return h('h1', null, 'Hello'); }
mount(App, document.getElementById('root'));
```

## `render(vnode, container?)`

Alias for `mount()`. Provided for compatibility with other VDOM libraries. Renders a VNode into the container.

## `useState(initial)`

Provides stateful values inside function components. The first call returns the initial value (or the result of calling the provided function). It returns a pair `[value, setValue]`. Calling `setValue(next)` updates the state and triggers a re-render. If the next state is equal to the current state (`Object.is`), no re-render occurs.

**Example:**

```js
const [count, setCount] = useState(0);
button({ onClick: () => setCount(c => c + 1) }, count);
```

## `useRef(initial)`

Creates a persistent mutable object `{ current }` that survives across renders. Updating the `.current` property does not cause a re-render. Useful for storing DOM nodes or mutable counters.

**Example:**

```js
const inputRef = useRef(null);
input({ refObj: inputRef });
// use inputRef.current later
```

When using the single‑file runtime, pass `refObj: yourRef` instead of `ref` to assign DOM nodes.

## `useEffect(effect, deps?)`

Schedules a side‑effect to run after the DOM has been updated. The optional `deps` array controls when the effect runs; if any dependency changes, the effect runs again. If the effect returns a cleanup function, it is called before the effect is re-run or when the component unmounts. If `deps` is omitted, the effect runs after every render.

**Example:**

```js
useEffect(() => {
  const id = setInterval(() => console.log('Tick'), 1000);
  return () => clearInterval(id);
}, []);
```

## Router Helpers

The router API is shipped as a separate helper. It allows you to build client‑side routing based on the hash portion of the URL.

### `createRouter(routes, notFound?)`

Creates a router that listens to `hashchange` and renders the corresponding component.

- `routes`: an object mapping paths (e.g. `'/about'` or `'/user/:id'`) to component functions. Parameter names are prefixed with `:` and passed as props.
- `notFound`: an optional component to render for unmatched routes.

**Example:**

```js
createRouter({
  '/':      () => h('div', null, 'Home'),
  '/about': () => h('div', null, 'About'),
  '/user/:id': ({ id }) => h('div', null, 'User ', id)
});
```

### Route parameters

If your path includes parameters (e.g. `'/user/:id'`), the matched values are passed to the component as properties. For example, navigating to `#/user/42` sets `props.id` to `'42'`.

### 404 / Not Found routes

If the current hash does not match any route, the `notFound` component is rendered. If `notFound` is omitted, the router tries to render the root component (`'/'`) or the first route.

## LiveStatePreview

`LiveStatePreview` is an internal component used in the main demo (`index.html`). It displays the current values of all hooks for the active component in real time. To use it:

```js
h(LiveStatePreview, { state: lastHooksState });
```

It expects an array of hook values (`lastHooksState`). The live preview is intended for development purposes and should not be included in production builds.

## Accessibility Tips

OneFold does not impose any specific accessibility patterns, but it exposes enough flexibility to build accessible UIs:

- Use semantic HTML elements (`<button>`, `<form>`, `<nav>`, etc.) instead of generic `<div>`s whenever possible.
- Always provide `aria-label` or `aria-labelledby` attributes for interactive elements when the label is not obvious.
- Use `aria-live` regions to announce dynamic content changes.
- Add `role="navigation"` to nav containers and `aria-current="page"` to indicate the active route.
- For form inputs, wrap them in `<label>` elements or associate them via the `for` and `id` attributes.

The main demo (`index.html`) demonstrates many of these practices in context.

---

Refer to the rest of the documentation for deeper explanations of how the virtual DOM, diffing, hooks and router work together.