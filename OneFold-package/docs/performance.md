# Performance Guide

OneFold is designed to be small and efficient. This guide provides tips and explanations on how to get the best performance from your OneFold applications.

## Rendering Model

- OneFold uses a virtual DOM and reconciles changes by index. This means children are compared based on their order in the array.
- When a component renders, a new VNode tree is generated. OneFold computes the differences with the previous tree and applies only the necessary updates to the DOM.

## Keyed Diffing

For static or append‑only lists, index‑based diffing is fast and simple. If you have lists where items can be reordered, inserted or removed from the middle, you should implement keyed diffing. Pass a `key` property to each child and modify the `patch()` algorithm to match and reuse DOM nodes based on these keys.

Pseudo-code:

```js
function reconcileChildren(parentDom, oldVChildren, newVChildren) {
  // Create a map of key -> [oldVNode, index, dom]
  const keyed = new Map();
  oldVChildren.forEach((child, i) => {
    if (child && child.props && child.props.key != null) {
      keyed.set(child.props.key, [child, i, parentDom.childNodes[i]]);
    }
  });
  let newIndex = 0;
  newVChildren.forEach((child) => {
    const key = child && child.props ? child.props.key : null;
    if (key != null && keyed.has(key)) {
      const [oldVNode, oldIndex, oldDom] = keyed.get(key);
      patch(oldDom, oldVNode, child);
      if (oldDom !== parentDom.childNodes[newIndex]) {
        parentDom.insertBefore(oldDom, parentDom.childNodes[newIndex]);
      }
      keyed.delete(key);
    } else {
      const newDom = createDom(child);
      parentDom.insertBefore(newDom, parentDom.childNodes[newIndex]);
    }
    newIndex++;
  });
  // Remove unused old nodes
  keyed.forEach(([oldVNode, index, dom]) => {
    dom.remove();
  });
}
```

## Event Handling

Attach event handlers directly via props (e.g. `onClick`). OneFold ensures that event listeners are properly added and cleaned up when components re-render.

Avoid defining inline functions inside render loops if they capture large closures. You can define event handlers outside of the component or use `useCallback` (not yet implemented) to memoise them.

## Avoiding Unnecessary Renders

- When updating state, use functional updates (`setCount(c => c + 1)`) to avoid stale closures.
- State setters compare the new state to the previous state using `Object.is`. If the value did not change, no re-render occurs.
- Consider splitting large components into smaller components to reduce the scope of re-renders.

## Memory Considerations

OneFold does not automatically remove unreferenced DOM nodes if you are using global arrays to hold VNodes; make sure to release references to allow garbage collection. Hooks are stored per component instance; if you create many component instances, ensure they are properly destroyed.

## Future Improvements

We plan to add batching and scheduling, keyed diffing, memoisation hooks (`useMemo`, `useCallback`) and DevTools integration in future releases. See the [roadmap](roadmap.md) for details.

By following these guidelines and understanding how OneFold reconciles VNodes with the DOM, you can build performant applications even with the library’s minimal footprint.