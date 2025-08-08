// Core runtime for OneFold exported as a module.
// This file implements the basic functions used in tests and examples: h, mount, useState, useRef, useEffect.

export function h(type, props, ...children) {
  return { type, props: props || {}, children: children.flat() };
}

function createDom(vnode) {
  if (vnode == null || vnode === false) return document.createTextNode('');
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(vnode);
  }
  if (typeof vnode.type === 'function') {
    return createDom(vnode.type({ ...(vnode.props || {}), children: vnode.children }));
  }
  const el = document.createElement(vnode.type);
  const props = vnode.props || {};
  for (const key in props) {
    const value = props[key];
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(el.style, value);
    } else if (key !== 'children') {
      if (value != null) el.setAttribute(key, value);
    }
  }
  (vnode.children || []).forEach(child => {
    el.appendChild(createDom(child));
  });
  return el;
}

function patch(parent, dom, vnode) {
  const newDom = createDom(vnode);
  if (dom) parent.replaceChild(newDom, dom);
  else parent.appendChild(newDom);
  return newDom;
}

// Hook system
let componentStack = [];
let renderRoot = null;
let rootDom = null;

export function useState(initial) {
  const comp = componentStack[componentStack.length - 1];
  const i = comp.hookIndex++;
  if (!comp.hooks[i]) {
    comp.hooks[i] = typeof initial === 'function' ? initial() : initial;
  }
  const setState = (value) => {
    const newValue = typeof value === 'function' ? value(comp.hooks[i]) : value;
    if (Object.is(newValue, comp.hooks[i])) return;
    comp.hooks[i] = newValue;
    rerender();
  };
  return [comp.hooks[i], setState];
}

export function useRef(initial) {
  const comp = componentStack[componentStack.length - 1];
  const i = comp.hookIndex++;
  if (!comp.hooks[i]) {
    comp.hooks[i] = { current: initial };
  }
  return comp.hooks[i];
}

export function useEffect(fn, deps) {
  const comp = componentStack[componentStack.length - 1];
  const i = comp.hookIndex++;
  const prev = comp.hooks[i];
  let changed = true;
  if (prev && deps && prev.deps) {
    changed = deps.some((d, idx) => !Object.is(d, prev.deps[idx]));
  }
  if (changed) {
    comp.effects.push(() => {
      if (prev && prev.cleanup) prev.cleanup();
      const cleanup = fn();
      comp.hooks[i] = { deps, cleanup };
    });
  } else if (prev) {
    comp.hooks[i] = prev;
  }
}

function renderRootComponent() {
  if (!renderRoot) return;
  const compInst = { hooks: [], hookIndex: 0, effects: [] };
  componentStack.push(compInst);
  const vnode = renderRoot();
  componentStack.pop();
  const container = mount.container;
  rootDom = patch(container, rootDom, vnode);
  // run effects
  compInst.effects.forEach(eff => eff());
}

export function mount(Component, container) {
  mount.container = container || document.getElementById('app');
  renderRoot = typeof Component === 'function' ? Component : () => Component;
  renderRootComponent();
}

function rerender() {
  renderRootComponent();
}