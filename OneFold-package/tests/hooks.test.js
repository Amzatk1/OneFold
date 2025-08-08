// tests/hooks.test.js

import { h, mount, useRef, useState, useEffect } from '../src/core.js';

function runTest(description, fn) {
  try {
    fn();
    console.log(`PASS: ${description}`);
  } catch (err) {
    console.error(`FAIL: ${description}`);
    console.error(err);
  }
}

// Test that useRef returns the same object across renders
runTest('useRef retains object across renders', () => {
  const container = document.createElement('div');
  let firstRef = null;
  function Comp() {
    const myRef = useRef({ count: 0 });
    if (!firstRef) firstRef = myRef;
    else {
      console.assert(myRef === firstRef, 'useRef should return the same object');
    }
    return h('div', null, '');
  }
  mount(Comp, container);
  mount(Comp, container); // trigger second render
});

// Test that mutating ref.current does not trigger a re-render
runTest('useRef mutation does not cause re-render', () => {
  const container = document.createElement('div');
  let renders = 0;
  function Comp() {
    renders++;
    const ref = useRef(0);
    Comp.ref = ref;
    return h('span', null, ref.current);
  }
  mount(Comp, container);
  Comp.ref.current = 1;
  console.assert(renders === 1, 'Mutating ref should not cause re-render');
});

// Test useEffect runs and cleans up
runTest('useEffect runs and cleans up correctly', () => {
  const container = document.createElement('div');
  let effectRuns = 0;
  let cleanupRuns = 0;
  function Comp({ value }) {
    useEffect(() => {
      effectRuns++;
      return () => {
        cleanupRuns++;
      };
    }, [value]);
    return h('div', null, value);
  }
  // Initial mount
  mount(() => Comp({ value: 1 }), container);
  console.assert(effectRuns === 1, 'Effect should run once on mount');
  console.assert(cleanupRuns === 0, 'Cleanup should not run yet');
  // Update value triggers cleanup and new effect
  mount(() => Comp({ value: 2 }), container);
  console.assert(effectRuns === 2, 'Effect should run again on deps change');
  console.assert(cleanupRuns === 1, 'Cleanup should run before new effect');
});