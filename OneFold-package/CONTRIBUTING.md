# Contributing to OneFold

Thank you for taking the time to contribute to OneFold! The following is a set of guidelines to help you contribute to this project. These are mostly guidelines, not rules. Use your best judgement, and feel free to propose changes to this document.

## Getting Started

1. Fork the repository and clone your fork:

    ```bash
    git clone https://github.com/YOUR_GITHUB_USERNAME/OneFold.git
    cd OneFold
    ```

2. Install dependencies if you plan to run tests:

    ```bash
    # No dependencies are required to run the demos. If you plan to run tests, install a local http server:
    npm install
    ```

3. Explore the `examples/` folder to familiarise yourself with the library. You can open the HTML files directly in your browser—no build step is required.

## Development Workflow

- When adding features or fixing bugs, create a new branch from `main` and name it descriptively, e.g. `feat/add-use-memo` or `fix/patch-child-removal`.
- Keep your changes focused; unrelated changes should be in separate PRs.
- Use consistent coding style with semi‑colons and two spaces for indentation. Try to keep the core runtime readable—avoid overly clever tricks.
- Write or update documentation when you add or change functionality.
- Update or add tests under `tests/` where appropriate.

## Commit Messages

- Use clear, descriptive commit messages (imperative present tense), e.g. “Add keyed diffing support”.
- When your work spans multiple commits, ensure each commit compiles and passes tests independently.

## Pull Requests

- Ensure your branch is up to date with `main`.
- Provide a clear description of your changes and why they are needed.
- Reference any relevant issues by number in the PR description.
- Be open to discussion and feedback; collaboration helps improve the project.
- PRs must pass existing tests and add new tests when applicable.

## Reporting Issues

When you find a bug or would like to request a new feature:

1. Check the existing issues to see if the topic has already been raised.
2. Open a new issue and provide detailed steps to reproduce the problem or describe the feature you would like to see, including your use case.
3. Include screenshots or code snippets when possible.

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

---

Thank you for being part of the OneFold community! Together we can build something amazing.