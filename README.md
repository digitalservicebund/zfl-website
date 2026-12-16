# Zentrum für Legistik — Website

This is the new implementation for Zentrum für Legistik, based on Astro and Tailwind.

## Architecture & documentation

| Area        | Tools                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Framework   | [Astro](https://astro.build/) (static site generation: plain HTML, JS only where needed)                                    |
| Content     | `.astro` and `.mdx` files in `src/pages/`, plus content collections in `src/content/`                                       |
| Styling     | [KERN UX](https://www.kern-ux.de/) and [Tailwind CSS 4](https://tailwindcss.com/)                                           |
| Interaction | [Alpine.js](https://alpinejs.dev/) (loaded globally) for small things, Svelte islands (`client:*`) rarely for complex parts |
| Icons       | Google Material Icons via `unplugin-icons`, plus KERN icons                                                                 |
| Tooling     | mise, pnpm, lefthook, ESLint, Prettier, Vitest, Playwright                                                                  |

- **Architecture Decision Records (ADRs)**: See the ADRs in [`doc/adr/`](doc/adr/).
- **Tailwind variants**: Guidelines for `tailwind-variants` usage in [`doc/tailwind-variants.md`](doc/tailwind-variants.md).
- **Icons**: Icon usage and conventions in [`doc/icons.md`](doc/icons.md).

## Development Setup

To set up the project for development, follow these steps:

### Prerequisites

#### Node.js & Dependencies

We aim to use the current active [LTS version of nodejs](https://nodejs.dev/en/about/releases/). We use [mise](https://mise.jdx.dev/) to manage the runtimes and tools for development.

You need to have mise installed on your computer; see the [mise installation docs](https://mise.jdx.dev/installing-mise.html) for the available options.

Install the dependencies by [integrating mise into your shell](https://mise.jdx.dev/getting-started.html#activate-mise) and running:

```sh
pnpm install
```

#### Git Hooks

The Git hooks use [lefthook](https://github.com/evilmartians/lefthook/) and [talisman](https://github.com/thoughtworks/talisman), both managed via mise. Once mise is integrated into your shell, activate the hooks with:

```bash
lefthook install
```

The following hooks are specified in the `lefthook.yml` and run before committing or pushing:

- `commitlint`: Ensures [conventional commit messages](https://www.conventionalcommits.org/)
- `lint`: Checks code for stylistic and programmatic errors using ESLint.
- `typecheck`: Verifies TypeScript types to catch errors early.
- `format`: Ensures code adheres to predefined formatting rules.
- `talisman`: Detects and prevents accidental commits of sensitive information.
- `licenses-audit`: Uses `license-checker-rseidelsohn` to verify dependency licenses.
- `office-metadata`: Blocks commits of Office files (docx, pptx, xlsx) that contain names in their metadata.

### VS Code Setup

For the best development experience, it is recommended to use VS Code. The project includes `.vscode` settings to:

- Recommend the ESLint extension (`dbaeumer.vscode-eslint`).
- Configure VS Code to use the workspace's TypeScript version.
- Enable ESLint validation for `.astro`, `.js`, and `.ts` files.

If you don't have the ESLint extension installed, VS Code should prompt you to install it when you open the project.

## Running the project

Run the project locally using:

```shell
pnpm dev
```

## Available Commands

All commands are run from the root of the project, from a terminal:

| Command                      | Action                                            |
| :--------------------------- | :------------------------------------------------ |
| `pnpm install`               | Installs dependencies                             |
| `pnpm dev`                   | Starts local dev server at `localhost:4321`       |
| `pnpm build`                 | Builds your production site to `./dist/`          |
| `pnpm preview`               | Previews your build locally, before deploying     |
| `pnpm lint`                  | Runs ESLint to check for code quality and errors  |
| `pnpm typecheck`             | Runs TypeScript to check for type errors          |
| `pnpm format:check`          | Checks if files are formatted correctly           |
| `pnpm format:fix`            | Automatically formats files using Prettier        |
| `pnpm test`                  | Runs unit tests with Vitest                       |
| `pnpm test:e2e`              | Runs end-to-end tests with Playwright             |
| `pnpm test:e2e:staging`      | Runs all e2e tests against a staging build        |
| `pnpm test:e2e:production`   | Runs all e2e tests against a production build     |
| `pnpm screenshots`           | Screenshots of all pages (`scripts/screenshots`)  |
| `pnpm screenshots:retired`   | Screenshots of pages removed since January 1      |
| `pnpm audit:licences`        | Audits dependency licenses                        |
| `pnpm audit:office-metadata` | Checks Office files for names in their metadata   |
| `pnpm astro ...`             | Runs CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help`       | Gets help using the Astro CLI                     |

## Testing

The project includes comprehensive testing with both unit and end-to-end tests:

### Unit Testing

- Uses **Vitest** for unit tests
- Located in `src/**/*.test.ts` files
- Run all unit tests: `pnpm test`
- Run specific unit test: `pnpm test <filename>` (e.g., `pnpm test src/layouts/PageHeader.test.ts`)

### End-to-End Testing

- Uses **Playwright** for e2e tests
- Located in `e2e/` directory
- Install browser binaries once: `pnpm exec playwright install`
- Run all e2e tests: `pnpm test:e2e` (builds the site itself)
- `pnpm test:e2e` runs the suite against a production build and then against a staging build, the same as CI.
- Run specific e2e test: `pnpm test:e2e e2e/navigation.spec.ts`
- Run tests with grep: `pnpm test:e2e --grep "<test name>"`

### Accessibility Testing

- Integrated with Playwright using `@axe-core/playwright`
- Accessibility checks included in e2e test suite

## Pagefind

The site uses [Pagefind](https://pagefind.app/) for search. The index is generated at build time.

- **Regenerate index (development)**: `pnpm clean && pnpm dev`
- **Debug**: `pnpm pagefind:debug` (starts the Pagefind Playground)

## Kitchen sink

The kitchen sink shows all UI components available in this project. They are a mixture of custom components built for this site and components that wrap [KERN UX](https://www.kern-ux.de) (e.g. `KernCard`, `KernAccordion` or `KernBadge`).

Check these pages to get an overview of reusable components. Additionally, we use ready-to-use components from the KERN UX standard that we haven't wrapped. See the [KERN UX component overview](https://www.kern-ux.de/komponenten/).

- [`/dev/astro-komponenten`](http://localhost:4321/dev/astro-komponenten) shows all Astro components from `src/components/` (except `global/`) with their variants. Source: `src/pages/dev/astro-komponenten.astro`
- [`/dev/kern-komponenten`](http://localhost:4321/dev/kern-komponenten) shows plain KERN classes (typography, buttons, forms, …) the way they look on this site. Source: `src/pages/dev/kern-komponenten.astro`

When you add or change a component, update `astro-komponenten.astro` in the same change.
