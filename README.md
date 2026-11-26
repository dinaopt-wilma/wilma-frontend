# Wilma Frontend

```
__        ___ _
\ \      / (_) |_ __ ___   __ _
 \ \ /\ / /| | | '_ ` _ \ / _` |
  \ V  V / | | | | | | | | (_| |
   \_/\_/  |_|_|_| |_| |_|\__,_|
 _____                _                 _
|  ___| __ ___  _ __ | |_ ___ _ __   __| |
| |_ | '__/ _ \| '_ \| __/ _ \ '_ \ / _` |
|  _|| | | (_) | | | | ||  __/ | | | (_| |
|_|  |_|  \___/|_| |_|\__\___|_| |_|\__,_|
```

This is Wilma, ready to welcome you!

> **Maintenance status:** This repository is no longer actively maintained. Last updated in November 2026.

Funded by the European Union and the State of North Rhine-Westphalia
(EFRE/JTF NRW 2021–2027). See [Funding notice](#funding-notice) for details.

Part of **Wilma**, a tool for conducting double materiality assessment and acting on
the results. Wilma helps organisations identify the sustainability topics that
matter most to them, in a participatory way, for ESRS reporting and voluntary
reports according to the voluntary standard (VS) alike.

This repo holds the web interface of Wilma, built with Next.js.

If you just want to run Wilma, the [`wilma-bootstrap`](https://github.com/dinaopt-wilma/wilma-bootstrap) repo sets up the whole stack.

## The Wilma stack

| Repo | Purpose |
|------|---------|
| [`wilma-bootstrap`](https://github.com/dinaopt-wilma/wilma-bootstrap) | Automated setup of the whole stack — start here |
| [`wilma-frontend`](https://github.com/dinaopt-wilma/wilma-frontend) | Web interface (this repo) |
| [`wilma-backend`](https://github.com/dinaopt-wilma/wilma-backend) | API and data layer |
| [`wilma-ai-service`](https://github.com/dinaopt-wilma/wilma-ai-service) | Optional AI assistance |
| [`wilma-lexservice`](https://github.com/dinaopt-wilma/wilma-lexservice) | Lexicon and definition lookup |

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

## Imprint, privacy policy and contact

The footer (`src/components/Footer/Footer.tsx`) and the contact page
(`src/app/contact/page.tsx`) link to the imprint, privacy policy and contact
address of the Westphalian University of Applied Sciences, which operated the original instance. If you
run your own instance, replace them with your own details.

## Package audits

Last package audit (`npm audit`) was run on 26 November 2026 and reported 0 vulnerabilities.

## Authors
Wilma was developed at the Westphalian University of Applied Sciences in the research project DiNaOpt4KMU by: 
- Agnes Widera
- Calvin Hünting
- Yannik Knist

## Licence

Copyright © 2024–2027, Westfälische Hochschule; Neidenburger Straße 43,
45897 Gelsenkirchen.

Licensed under the EUPL, Version 1.2 or – as soon as approved by the European
Commission – subsequent versions of the EUPL (the "Licence").

## Funding notice

<img src="docs/funding.png" alt="Kofinanziert von der Europäischen Union / Ministerium für Wirtschaft, Industrie, Klimaschutz und Energie des Landes Nordrhein-Westfalen" width="600">

This research project is supported and co-funded by the European Union and the
State of North Rhine-Westphalia through the "Regio.NRW – Transformation" funding
programme under the EFRE/JTF Programme NRW 2021–2027 (funding reference
EFRE-20600012).

Dieses Forschungsprojekt wird im Rahmen des Förderprogramms „Regio.NRW –
Transformation" des EFRE/JTF-Programms NRW 2021–2027 (Förderkennzeichen
EFRE-20600012) von der Europäischen Union und dem Land Nordrhein-Westfalen
unterstützt und kofinanziert.