# Third-Party Notices

The Wilma frontend depends on third-party components. This file lists those
components and their licenses. The licenses below apply to the third-party
components only, not to Wilma itself (see LICENSE).

Each dependency ships its own license file under `node_modules`, retrieved during
installation; those files contain the authoritative copyright notices.

## Specific notices

**Font Awesome Free** — Icons by Font Awesome (https://fontawesome.com),
licensed under CC BY 4.0. Fonts under SIL OFL 1.1, code under MIT. Only the Free
distribution is used; Font Awesome Pro is not included.

**sharp / libvips** — `sharp` is pulled in transitively by Next.js for image
optimisation. It is licensed under Apache-2.0 and bundles prebuilt binaries of
libvips, which is licensed under LGPL-3.0-or-later. libvips is used unmodified.
Sources: https://github.com/lovell/sharp and https://github.com/libvips/libvips

## Dependencies

Runtime dependencies only. Development dependencies are not distributed with the
application.

| Package | License |
| --- | --- |
| `@fortawesome/free-brands-svg-icons` | CC-BY-4.0 / MIT |
| `@fortawesome/free-solid-svg-icons` | CC-BY-4.0 / MIT |
| `@fortawesome/react-fontawesome` | MIT |
| `@next/env` | MIT |
| `amqplib` | MIT |
| `canvas-confetti` | ISC |
| `darkreader` | MIT |
| `font-awesome` | CC-BY-4.0 / SIL OFL 1.1 / MIT |
| `keycloak-js` | Apache-2.0 |
| `next` | MIT |
| `normalize.css` | MIT |
| `react` | MIT |
| `react-dom` | MIT |
| `react-joyride-react19-compat` | MIT |
| `react-plotly.js` | MIT |
| `react-resizable` | BSD-3-Clause |
| `react-textarea-autosize` | MIT |
| `uuid` | MIT |
| `zod` | MIT |

`react-joyride-react19-compat` is a community fork of `react-joyride` (MIT).

## External services

Not bundled; provided by the operator at runtime.

| Service | License |
| --- | --- |
| Keycloak | Apache-2.0 |
| RabbitMQ | MPL-2.0 |

## Corrections

If a component is listed incorrectly or is missing, please open an issue.
