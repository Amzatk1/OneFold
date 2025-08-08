

# Getting Started with OneFold

Welcome to OneFold, a lightweight, modern JavaScript UI library for building fast, reactive web interfaces. This guide will help you get up and running with OneFold in minutes.

---

## 1. Introduction

**OneFold** is a minimal, functional JavaScript UI library inspired by modern frameworks. Its goal is to provide a simple yet powerful way to build reactive web apps without the overhead of large dependencies or complex tooling.

- **Purpose:** Rapidly create interactive UIs using functional components and hooks.
- **Why OneFold?**
  - Tiny footprint, no build step required.
  - Familiar concepts: `h()`, `mount`, `useState`, `useEffect`.
  - Easy to integrate into any web project.

---

## 2. Prerequisites

- **Browser:** OneFold works in all modern browsers (Chrome, Firefox, Edge, Safari). No plugins required.
- **Text Editor:** Any code editor (VS Code, Sublime Text, Atom, etc.).
- **(Optional) Local Server:** For some features (like routing or fetch requests), running a local server is recommended. [See below.](#5-running-locally)

---

## 3. Installation Methods

### a. Download or Clone from GitHub

Clone the repository and copy the library files into your project:

```bash
git clone https://github.com/yourusername/onefold.git
```
Copy `dist/onefold.js` (or similar) into your project.

### b. Using npm (if available)

If OneFold is published on npm:
```bash
npm install onefold
```
Then import in your JavaScript:
```js
import { h, mount, useState, useEffect } from 'onefold';
```

### c. Direct `<script>` Tag (No Build Step)

For the easiest setup, include OneFold via a script tag:

```html
<script src="path/to/onefold.js"></script>
<!-- or from CDN when available -->
<!-- <script src="https://unpkg.com/onefold/dist/onefold.min.js"></script> -->
```
All OneFold functions will be available globally.

---

## 4. Quick Start Example

Here’s a minimal HTML file using OneFold’s core features: `h()`, `mount`, `useState`, and `useEffect`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>OneFold Quick Start</title>
  <script src="onefold.js"></script>
</head>
<body>
  <div id="app"></div>
  <script>
    const { h, mount, useState, useEffect } = window.OneFold;

    function Counter() {
      const [count, setCount] = useState(0);

      useEffect(() => {
        document.title = `Count: ${count}`;
      }, [count]);

      return h('div', {},
        h('h1', {}, 'Counter: ', count),
        h('button', { onclick: () => setCount(count + 1) }, 'Increment')
      );
    }

    mount(h(Counter), document.getElementById('app'));
  </script>
</body>
</html>
```

---

## 5. Running Locally

**a. Open HTML directly:**  
You can open your `index.html` in any modern browser.

**b. Using a Local Server (Recommended):**

Some features (like fetch/XHR or routing) require a server. You can use:
- **Python (3.x):**
  ```bash
  python -m http.server
  ```
- **Node.js (http-server):**
  ```bash
  npx http-server
  ```
Then visit `http://localhost:8000` (or the port shown).

---

## 6. Using the Examples Folder

Explore the `examples/` directory in the OneFold repo for ready-to-run demos:

1. Clone/download the repo.
2. Open any HTML file in `examples/` in your browser, or serve the folder via a local server.
3. Modify and experiment with the code to learn by example.

---

## 7. Next Steps

- **[API Reference](./api.md):** Learn about all available functions and hooks.
- **[Architecture](./architecture.md):** Understand how OneFold works under the hood.
- **[Examples](../examples/):** Explore more sample apps and patterns.

Happy folding!