# Perceptron Playground

[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-38bdf8)](https://priyanshuneerajsingh2428-ai.github.io/Perceptron-Playground-app/)

A client-side educational simulator with a real-time training dashboard that visualizes every step in the perceptron learning algorithm. No ML framework, backend, API key, or runtime API calls are required.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
npm test
npm run build
```

Open the local Vite URL printed in the terminal. Use the Playground tab to train on AND, OR, NAND or XOR, or create custom samples with 1–6 input features. Step through individual operations, whole samples, whole epochs or automatic training. Space toggles play, N advances an operation, and R resets.

## Dashboard

The default dashboard displays accuracy, online errors, convergence, a dual-axis learning curve, confusion matrix, sample prediction filters, decision boundary, and recent epoch history. Train one epoch, automatically train, or train to the epoch limit; export recorded epochs as CSV. Open the Playground tab for individual mathematical operations.

## Mathematical model

- Weighted sum: z = Σ(wᵢxᵢ) + b
- Activation: ŷ = 1 if z ≥ 0, otherwise 0
- Error: e = y − ŷ
- Update: wᵢ ← wᵢ + ηexᵢ and b ← b + ηe

The perceptron rule is not multilayer gradient backpropagation. Epoch errors count online mistakes, while accuracy is measured using the final model at the end of an epoch. Training stops when the final model classifies every sample or the epoch cap is reached. XOR cannot be solved by one linear boundary. The 2D boundary visualization is available for two inputs only.

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Zustand, React Router (hash routing), KaTeX, HTML Canvas, requestAnimationFrame, Chart.js, Vitest.

## Deploy

Push the source to the main branch of Perceptron-Playground-app. In GitHub repository Settings → Pages, set Source to GitHub Actions. The included workflow installs dependencies, tests, builds and deploys dist. Vite's base is configured for /Perceptron-Playground-app/. The demo URL becomes available after a successful deployment; the badge is not a claim of current deployment.

All application assets are bundled locally; no runtime API calls are made. The loaded page can continue to run offline. For offline reload, serve a local build.

### Publish from a terminal (empty repository)

After extracting the archive, open a terminal inside the project folder:

```bash
git init
git add .
git commit -m "Build interactive Perceptron Playground"
git branch -M main
git remote add origin https://github.com/priyanshuneerajsingh2428-ai/Perceptron-Playground-app.git
git push -u origin main
```

Authenticate using your own GitHub account when prompted. If the repository is no longer empty, clone it first and copy in the source rather than force-pushing. Do not commit node_modules or API credentials.
