# OneFold Architecture

This document provides an overview of how OneFold works internally. Understanding the architecture can help you make the most of the library and contribute enhancements.

## VNodes

OneFold represents your UI as a tree of virtual nodes (VNodes). A VNode is a plain JavaScript object with these properties:

```js
{
  type: 'div' | ComponentFunction,
  props: { /* attributes and event handlers */ },
  children: [ VNode | string | number ]
}
```

Text is represented as string or number children; everything else is expressed through nested VNodes.

## Rendering Flow

1. **Component Invocation:** Each time you call `mount()` or trigger a state update, OneFold invokes your root component to produce a new VNode tree.
2. **Diffing:** The new VNode tree is compared to the previous one. OneFold uses a fast, index‑based diffing algorithm: children are matched by their position in the array, not by keys. If a node’s type changes or a text node’s value changes, the corresponding DOM node is replaced.
3. **Patching:** Based on the diff, the DOM is updated. Attributes and event listeners are set or removed; children are appended or removed as needed.
4. **Effects:** After the DOM is updated, all queued effects from `useEffect()` are run. Cleanup functions from the previous effects run before new effects are applied.

## Hooks System

Hooks enable stateful logic in function components. OneFold implements hooks with a few simple mechanisms:

- Each component invocation has an associated hook state array (`hooks`) and a cursor (`hookIndex`).
- When a hook like `useState()` is called, it reads from or writes to the current component’s hook array based on the cursor’s position. The cursor then advances.
- `useEffect()` stores its dependencies and cleanup function in the hook state. Effects are queued to run after the DOM update.
- When state setters returned by `useState()` are called, they update the corresponding value in the hook array and trigger a new render.

Hooks must always be called in the same order between renders; otherwise the hook state becomes misaligned.

## Routing

OneFold’s router is an optional helper built on top of the core. It listens to the `hashchange` event to detect changes in `location.hash`, matches the current path against a set of routes, and renders the corresponding component. Parameterised routes are supported (e.g. `#/user/:id`). See `docs/router.md` for details.

## Extensibility

OneFold is deliberately minimal. If you need additional features, you can:

- **Add keyed diffing:** Use `key` props and implement a keyed reconciliation algorithm. See [Performance](performance.md).
- **Create new hooks:** Additional hooks like `useMemo` or `useCallback` can be built on top of the existing hook state mechanism.
- **Build higher‑level components:** For example, forms, modals or dropdowns can be implemented as reusable components using `h()` and hooks.

## Limitations

- Children are reconciled by index, which is efficient but unsuitable for large lists that reorder frequently.
- There is no built‑in batching or memoisation; updates happen immediately when state setters are called.
- OneFold does not yet support server‑side rendering or context.

Understanding these internals helps you extend OneFold responsibly and debug issues effectively.