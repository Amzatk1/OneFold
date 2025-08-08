# Router

The OneFold router is an optional helper that enables simple client‑side navigation based on the hash portion of the URL. This document describes how to use it.

## Installation

When using the single‑file approach, you can copy the router helper from `router-addon.html` or `examples/router-demo/index.html`. When using npm, import it from `onefold/router` (this module is hypothetical in this context).

## Defining Routes

Routes are defined as an object where keys are path patterns and values are component functions:

```js
const routes = {
  '/': Home,
  '/about': About,
  '/user/:id': UserDetail
};
```

Paths may include parameters prefixed with `:`. Parameter values are extracted from the URL and passed to the component as props.

## Creating a Router

Call `createRouter()` with your routes and an optional 404 component:

```js
createRouter(routes, () => h('div', null, 'Not Found'));
```

`createRouter()` sets up a `hashchange` listener, renders the appropriate component when the hash changes and handles unmatched routes.

## Linking Between Routes

Anchor tags with `href="#/some/path"` are used to change the hash. The router helper automatically highlights the active link by adding the `active` class. To add accessibility, include `aria-current="page"` on the active link and wrap your links in a `<nav>` with `role="navigation"`.

Example:

```html
<nav role="navigation">
  <a href="#/" aria-current="page">Home</a>
  <a href="#/about">About</a>
  <a href="#/user/42">User 42</a>
</nav>
```

## Parameterised Routes

Consider the path `/user/:id`. Navigating to `#/user/99` matches this pattern. The component receives `props.id === '99'`. You can use multiple parameters (e.g. `/product/:category/:slug`).

## Fallback Routes

If the current hash does not match any pattern, the fallback component passed as the second argument to `createRouter()` is rendered. If no fallback is provided, the router tries to render the root component (`'/'`) or the first route.

## Limitations

- The router uses the `hashchange` event and supports only hash‑based navigation.
- The match is done by splitting the path on `/` and comparing parts; more complex patterns (wildcards, query strings) are not supported.
- There is no built‑in `Link` component; use anchor tags.

See `examples/router-demo/index.html` for a complete example with parameterised routes, a not‑found page and navigation styling.