This is a [Next.js](https://nextjs.org/) project bootstrapped
with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Docker

Environment:

- `API_URL`: url of your backend. The image has a preset to a backend running as a container on the same host,
  port 8000, resolved as host.docker.internal

Note that host.docker.internal may not work on Linux machines. If that's the case, it needs to be
exposed via the --add-host flag.

Build:

```bash
docker build -t wilma/frontend .
```

Run:

```bash
docker run -d -it --name wilma-frontend -p 3000:3000 wilma/frontend
```
