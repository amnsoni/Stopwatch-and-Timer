# Stopwatch Timer

A simple stopwatch and timer application built with React, TypeScript, and Vite.

![Screenshot (262)](./src/assets/Screenshot%20(262).png)
![Screenshot (263)](./src/assets/Screenshot%20(263).png)

## Folder Structure

```
stopwatch-timer/
├── public/
├── src/
│   ├── assets/
│   │   ├── Screenshot (262).png
│   │   └── Screenshot (263).png
│   ├── components/
│   │   ├── Stopwatch.tsx
│   │   └── Timer.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── tsconfig.tsbuildinfo
└── vite.config.ts
```

## How to Run Locally

Follow these steps to run the project on your local machine:

### Prerequisites

- Node.js (version 18 or higher recommended)
- Package manager (npm, yarn, or pnpm)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd stopwatch-timer
   ```

2. Install dependencies:
   ```bash
   # Using npm
   npm install
   
   # Or using yarn
   yarn install
   
   # Or using pnpm (recommended as lockfile exists)
   pnpm install
   ```

### Development Server

Start the development server with hot reload:

```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Build for Production

To create a production build:

```bash
# Using npm
npm run build

# Using yarn
yarn build

# Using pnpm
pnpm build
```

The built files will be in the `dist/` directory.

### Preview Production Build

To preview the production build locally:

```bash
# Using npm
npm run preview

# Using yarn
yarn preview

# Using pnpm
pnpm preview
```

### Linting

To run ESLint for code quality checks:

```bash
# Using npm
npm run lint

# Using yarn
yarn lint

# Using pnpm
pnpm lint
```

## Technologies Used

- React 19
- TypeScript
- Vite
- Tailwind CSS
- ESLint

## License

This project is open source and available under the [MIT License](LICENSE).