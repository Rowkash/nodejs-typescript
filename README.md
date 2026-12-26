# Node.js TypeScript Template

A minimal Node.js project template with TypeScript, Oxlint, and Oxfmt configured.

## Prerequisites

- Node.js v24 or higher
- pnpm

## Getting Started

```shell script
pnpm install
```

## Running the Project

### Start Development Mode

Runs TypeScript in watch mode and transpiles on file changes.

```shell script
pnpm dev
```

### Start Production Mode

Run the application in production mode.

```shell script
pnpm start:prod
```

### Build the Project

Compiles TypeScript to JavaScript and applies aliases.

```shell script
pnpm build
```

### Run Linting and Formatting

Checks and fixes code style.

```shell script
pnpm lint
pnpm fmt
```

## File Structure

```
node-typescript
├── src
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── oxlint.config.mts
├── oxfmt.config.mts
├── LICENSE
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.build.json
├── tsconfig.json
```

## Useful Commands

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `pnpm dev`        | Start development server with hot reload |
| `pnpm start:prod` | Start production server                  |
| `pnpm build`      | Build project                            |
| `pnpm type:check` | TypeScript type checking                 |
| `pnpm clean`      | Remove dist directory                    |
| `pnpm lint`       | Run linter                               |
| `pnpm fmt`        | Run formatter                            |
