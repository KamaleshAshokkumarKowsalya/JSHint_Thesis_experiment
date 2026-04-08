# JSHint Configuration Guide

## Overview
This project includes JSHint configuration files to help maintain code quality across all supported languages and file types.

## Supported Languages

### 1. **JavaScript (.js)**
- ES2023/ESNext syntax support
- Full JSHint linting
- Node.js global variables recognized
- React globals available

### 2. **TypeScript (.ts, .tsx)**
- TypeScript support via JSHint
- Type annotations are recognized as comments
- React/JSX support with TypeScript
- Full compatibility with `tsconfig.json` settings

### 3. **JSX (.jsx)**
- React JSX syntax support
- Browser and DOM globals recognized
- React and JSX global variables available

### 4. **TSX (TypeScript + JSX)**
- Combined TypeScript and JSX support
- Full type checking awareness
- React component syntax fully supported

## Configuration Files

### `.jshintrc`
Main configuration file containing:
- **Environments**: Browser, Node.js, ES2023
- **Global Variables**: React, JSX, process, Buffer, and testing framework globals
- **Linting Rules**: Configured to work with modern JavaScript/TypeScript and React patterns
- **Predefined Globals**: Includes common testing framework functions (describe, it, beforeEach, etc.)

### `.jshintignore`
Excludes the following from linting:
- `node_modules/` - Dependencies
- `dist/` and `build/` - Build outputs
- `.vite/` - Vite cache
- `coverage/` - Test coverage files
- Lock files and environment files
- IDE and system files

## Key Configuration Options

| Option | Value | Description |
|--------|-------|-------------|
| `esversion` | 2023 | Accepts ES2023 syntax |
| `browser` | true | Recognizes browser globals (window, document, etc.) |
| `node` | true | Recognizes Node.js globals |
| `undef` | true | Reports undefined variables |
| `unused` | true | Reports unused variables |
| `strict` | false | Doesn't require strict mode (handled by bundler) |
| `validthis` | true | Allows `this` contexts (common in React) |

## Project Integration

### TypeScript Compilation
This project uses:
- **Target**: ES2023
- **JSX Mode**: react-jsx (automatic React import)
- **Strict**: false (allows gradual typing)

JSHint configuration is aligned with these settings to prevent conflicts.

### Build Process
- **Build Command**: `npm run build` (runs TypeScript compiler + Vite)
- **Dev Server**: `npm run dev` (with hot module replacement)

JSHint linting can be integrated into your CI/CD pipeline independently or alongside the existing build process.

## Usage

### Manual Linting
```bash
# Install JSHint globally or locally
npm install --save-dev jshint

# Lint the src directory
npx jshint src/

# Lint a specific file
npx jshint src/App.tsx
```

### Integration with IDE
Most IDEs support JSHint with the `.jshintrc` file automatically:
- **VS Code**: Install the JSHint extension
- **WebStorm/IntelliJ**: Built-in JSHint support
- **Sublime Text**: Use a JSHint plugin

### CI/CD Integration
Add to your GitHub Actions or other CI pipeline:
```yaml
- name: Run JSHint
  run: npx jshint src/
```

## Notes for TypeScript Users

JSHint has limited TypeScript support compared to the TypeScript compiler. For comprehensive type checking, rely on:
- TypeScript compiler (`tsc`)
- IDE IntelliSense
- Pre-commit hooks with `tsc --noEmit`

JSHint is best used for:
- Code style consistency
- Finding potentially problematic patterns
- Catching common JavaScript mistakes
- Ensuring globals are defined

## File Structure Reference

```
netflix-clone/
├── .jshintrc           ← Main JSHint configuration
├── .jshintignore       ← Files to ignore
├── src/
│   ├── App.tsx         ← TypeScript React component
│   ├── main.tsx        ← TypeScript entry point
│   ├── components/
│   │   ├── HeroBanner.tsx    ← React component
│   │   └── MovieRow.jsx      ← JavaScript React component
│   └── data/
│       └── movies.js         ← JavaScript data file
└── tsconfig.json       ← TypeScript configuration
```

## Supported File Extensions

- `.js` - JavaScript
- `.jsx` - JavaScript + JSX
- `.ts` - TypeScript
- `.tsx` - TypeScript + JSX

All these file types will be linted according to the `.jshintrc` configuration.
