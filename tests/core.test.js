// tests/core.test.js

// Import the OneFold core functions
import { h, mount, useState, useEffect } from '../src/core.js';

// Helper function to run tests and log results
function runTest(description, testFn) {
  try {
    testFn();
    console.log(`PASS: ${description}`);
  } catch (error) {
    console.error(`FAIL: ${description}`);
    console.error(error);
  }
}

// 1. Test h() creates correct VNode structure
runTest('h() creates correct VNode structure', () => {
  const vnode = h('div', { id: 'test' }, 'Hello', h('span', null, 'World'));
  console.assert(vnode.type === 'div', 'VNode type should be "div"');
  console.assert(vnode.props.id === 'test', 'VNode props.id should be "test"');
  console.assert(Array.isArray(vnode.children), 'VNode children should be an array');
  console.assert(vnode.children.length === 2, 'VNode should have two children');
  console.assert(vnode.children[0] === 'Hello', 'First child should be text "Hello"');
  console.assert(vnode.children[1].type === 'span', 'Second child should be a span VNode');
  console.assert(vnode.children[1].children[0] === 'World', 'Span child should be text "World"');
});

// 2. Test mount() renders a simple component into a container
runTest('mount() renders a simple component into a container', () => {
  // Create container
  const container = document.createElement('div');

  // Simple component returning h()
  function SimpleComponent() {
    return h('p', null, 'Test content');
  }

  mount(SimpleComponent, container);

  console.assert(container.innerHTML.includes('Test content'), 'Container should include "Test content"');
  console.assert(container.querySelector('p') !== null, 'Container should have a <p> element');
});

// 3. Test useState() updates state and triggers re-render
runTest('useState() updates state and triggers re-render', () => {
  const container = document.createElement('div');

  let renderCount = 0;

  function Counter() {
    const [count, setCount] = useState(0);
    renderCount++;
    // Expose setCount for test
    Counter.setCount = setCount;
    return h('span', null, `Count: ${count}`);
  }

  mount(Counter, container);

  console.assert(container.textContent === 'Count: 0', 'Initial render shows count 0');
  console.assert(renderCount === 1, 'Render count should be 1 after initial mount');

  // Update state
  Counter.setCount(5);

  // Because state updates are usually async, we wait a tick
  setTimeout(() => {
    try {
      console.assert(container.textContent === 'Count: 5', 'After state update, count should be 5');
      console.assert(renderCount === 2, 'Render count should be 2 after state update');
      console.log('PASS: useState() updates state and triggers re-render');
    } catch (e) {
      console.error('FAIL: useState() updates state and triggers re-render');
      console.error(e);
    }
  }, 0);
});

// 4. Test useEffect() runs after render and cleans up properly
runTest('useEffect() runs after render and cleans up properly', () => {
  const container = document.createElement('div');

  let effectRun = false;
  let cleanupRun = false;

  function EffectComponent() {
    useEffect(() => {
      effectRun = true;
      return () => {
        cleanupRun = true;
      };
    }, []);

    return h('div', null, 'Effect Test');
  }

  mount(EffectComponent, container);

  // Wait a tick for effect to run
  setTimeout(() => {
    try {
      console.assert(effectRun === true, 'Effect should have run after mount');

      // Remount with a different component to trigger cleanup
      mount(() => h('div', null, 'New Component'), container);

      setTimeout(() => {
        try {
          console.assert(cleanupRun === true, 'Cleanup function should have run after unmount');
          console.log('PASS: useEffect() runs after render and cleans up properly');
        } catch (e) {
          console.error('FAIL: useEffect() cleanup did not run properly');
          console.error(e);
        }
      }, 0);
    } catch (e) {
      console.error('FAIL: useEffect() did not run properly');
      console.error(e);
    }
  }, 0);
});
