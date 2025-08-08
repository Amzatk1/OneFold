# Getting Started with OneFold

Welcome to OneFold, a lightweight, modern JavaScript UI library for building fast, reactive web interfaces. This guide will help you get up and running with OneFold in minutes.

## Prerequisites

OneFold runs in any modern browser. There are no external dependencies and no build tools are required. To follow along with the examples, you just need a text editor and a web browser. If you plan to run the test suite you will need Node.js installed.

## Installation

You can use OneFold in two ways: via npm or by embedding it directly in a single HTML file.

### Using npm

Install via npm:

```bash
npm install onefold
```

Then import the functions you need in your JavaScript modules:

```js
import { h, mount, useState } from 'onefold';

function App() {
  const [count, setCount] = useState(0);
  return h('button', { onClick: () => setCount(c => c + 1) }, `Count: ${count}`);
}

mount(App, document.getElementById('app'));
```

### Single‑file setup

If you prefer not to use a build step, you can embed OneFold directly in your HTML file. The simplest way is to copy the contents of `index.html` from this repository and open it in your browser. It contains everything you need: the core runtime, a demo application and routing.

## Running the Examples

Clone or download this repository and open the files in the `examples/` directory in your browser:

- `examples/counter/index.html` – demonstrates the basic counter with hooks.
- `examples/todo/index.html` – shows how to create a todo list with keyed items.
- `examples/router-demo/index.html` – illustrates multiple pages with the router.
- `examples/pwa/index.html` – a complete progressive web app example.

No build or server is required.

## Next Steps

- Read the [API reference](api-reference.md) for detailed information on available functions.
- Dive into the [architecture](architecture.md) to understand how the virtual DOM, diffing and hooks work internally.
- Experiment with the examples and try building your own components.
- Check the [roadmap](roadmap.md) for upcoming features.

If you encounter any issues or have suggestions, please open an issue or join the discussion in our community. Happy coding!