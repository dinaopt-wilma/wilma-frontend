# Wilma

This is Wilma frontend, ready to amaze!

If you are looking for a hassle-free default setup, please consider looking at the bootstrap repository.

## Getting Started (developers)

Install dependencies:

```bash
npm install
```

Make sure you set up your environment as presented by the [template](env.template).

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
# or
make run # requires make
```

## Docker

Environment:

- `API_URL`: url of your backend. The image has a preset to an instance running as a container
  on the same host, port 8000, resolved by the default Docker IP pointing to the host (172.17.0.1).
- `ENABLE_AUTH` : default "1", meaning the frontend will forward to the identity provider before offering any service.
  To turn off, set this variable to "0".
- `KEYCLOAK_URL`, `KEYCLOAK_REALM`, and `KEYCLOAK_CLIENT_ID` are required if `ENABLE_AUTH` is "1". They should
  point to the keycloak used for authentication in Wilma. `KEYCLOAK_REALM` defaults to "wilma" and `KEYCLOAK_CLIENT_ID`
  defaults to "wilma-frontend".
- `RABBITMQ_URL` should point to a RabbitMQ instance. This is only required if LexService and/or AIService are used. The
  image has a preset to an instance running as a container on the same host, port 5672, resolved by the default Docker
  IP pointing to the host (172.17.0.1).

Build:

```bash
docker build -t wilma/frontend .
```

Run:

```bash
docker run -d -it --name wilma-frontend -p 3000:3000 wilma/frontend
```

...append any desired config with the `-e` flag.

## Package audits
Last package audit was done on 19.02.2026 and reported 0 vulnerabilities.
