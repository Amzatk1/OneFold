const { createElement, useRef, useEffect, render, unmountComponentAtNode } = require('../src/OneFold');

console.log('Running OneFold hooks tests...');

// Helper to simulate a component render and re-render
function testUseRefRetainsSameObject() {
  console.log('Test: useRef retains the same object between renders');

  let firstRef;
  let secondRef;

  function TestComponent() {
    const ref = useRef(0);
    if (!firstRef) {
      firstRef = ref;
    } else {
      secondRef = ref;
    }
    return null;
  }

  const container = document.createElement('div');
  render(createElement(TestComponent), container);
  render(createElement(TestComponent), container);

  console.assert(firstRef === secondRef, 'useRef did not retain the same object between renders');
  console.log('Passed: useRef retains the same object between renders');
}

function testUseRefStoresMutableValue() {
  console.log('Test: useRef can store and retrieve mutable values without re-render');

  let effectRunCount = 0;
  let refValueOnSecondRender;

  function TestComponent() {
    const ref = useRef(0);
    useEffect(() => {
      effectRunCount++;
    });

    if (effectRunCount === 1) {
      ref.current = 42;
    }

    if (effectRunCount === 2) {
      refValueOnSecondRender = ref.current;
    }

    return null;
  }

  const container = document.createElement('div');
  render(createElement(TestComponent), container);
  render(createElement(TestComponent), container);

  console.assert(refValueOnSecondRender === 42, `useRef value expected 42 but got ${refValueOnSecondRender}`);
  console.log('Passed: useRef can store and retrieve mutable values without re-render');
}

function testUseEffectRunsAfterRender() {
  console.log('Test: useEffect runs after render');

  let effectCalled = false;

  function TestComponent() {
    useEffect(() => {
      effectCalled = true;
    });
    return null;
  }

  const container = document.createElement('div');
  render(createElement(TestComponent), container);

  // useEffect runs asynchronously, so we need to wait a tick
  setTimeout(() => {
    console.assert(effectCalled === true, 'useEffect did not run after render');
    console.log('Passed: useEffect runs after render');
  }, 0);
}

function testUseEffectCleanupCalled() {
  console.log('Test: useEffect cleanup function is called on unmount or before next effect run');

  let cleanupCalledCount = 0;

  function TestComponent({ count }) {
    useEffect(() => {
      return () => {
        cleanupCalledCount++;
      };
    }, [count]);
    return null;
  }

  const container = document.createElement('div');
  render(createElement(TestComponent, { count: 1 }), container);

  // Update with new count to trigger cleanup of previous effect
  render(createElement(TestComponent, { count: 2 }), container);

  // Unmount to trigger cleanup again
  unmountComponentAtNode(container);

  // Wait a tick for effects to flush
  setTimeout(() => {
    console.assert(cleanupCalledCount === 2, `Expected cleanup to be called twice but was called ${cleanupCalledCount} times`);
    console.log('Passed: useEffect cleanup function is called on unmount or before next effect run');
  }, 0);
}

// Run tests sequentially with minimal delay to allow async effects to complete
function runTests() {
  testUseRefRetainsSameObject();
  testUseRefStoresMutableValue();

  testUseEffectRunsAfterRender();

  // Delay next test to allow previous effect test to complete
  setTimeout(() => {
    testUseEffectCleanupCalled();
  }, 20);
}

runTests();
