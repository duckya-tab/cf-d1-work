# Cloudflare Worker Vue Template

A Vue 3 application template running on Cloudflare Workers with TypeScript support.

## Features

- ⚡️ Vue 3 with TypeScript
- 🚀 Cloudflare Workers for serverless deployment
- 🛠️ Vite for fast builds
- 🧪 Vitest for testing
- 📦 Full-stack SSR capabilities

## Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Getting Started

1. Install dependencies:

```bash
npm install
```

2. Build the Vue application:

```bash
npm run build
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:8787`

## Project Structure

```
.
├── src/
│   ├── index.ts          # Cloudflare Worker entry point
│   ├── app.ts            # Vue app initialization
│   ├── App.vue           # Main Vue component
│   └── shims-vue.d.ts    # TypeScript declarations for .vue files
├── public/
│   └── index.html        # HTML entry point
├── test/
│   └── index.spec.ts     # Worker tests
├── wrangler.jsonc        # Cloudflare Workers configuration
├── vite.config.ts        # Vite configuration
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build the Vue application
- `npm run deploy` - Build and deploy to Cloudflare Workers
- `npm test` - Run tests
- `npm run cf-typegen` - Generate TypeScript types for Cloudflare bindings

## API Endpoints

The worker exposes the following endpoints:

- `GET /` - Serves the Vue application
- `GET /message` - Returns a "Hello, World!" message
- `GET /random` - Returns a random UUID

## Deployment

To deploy to Cloudflare Workers:

```bash
npm run deploy
```

Make sure you have authenticated with Cloudflare using `wrangler login` first.

## Configuration

### Worker Configuration

Edit `wrangler.jsonc` to configure your worker settings, including:

- Worker name
- Compatibility date
- Environment variables
- Bindings (KV, D1, R2, etc.)

### Vite Configuration

Edit `vite.config.ts` to customize the Vue build process.

## Learn More

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Wrangler Documentation](https://developers.cloudflare.com/workers/wrangler/)
