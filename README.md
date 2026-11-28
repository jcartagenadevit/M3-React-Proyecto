# TechFix Agenda

TechFix Agenda is a web application for **Level 2 IT support tickets, technician booking and
incident management**. Users report an issue through a validated form and follow every submitted
ticket from a dashboard.

Built with React 19 (functional components only), TypeScript and Vite. There is no router, no state
library and no CSS framework: navigation is state-based and styling is plain CSS with design tokens.

## Pages

Navigation is handled in `src/App.tsx` with React state (the `Page` union:
`'landing' | 'services' | 'industries' | 'certifications' | 'create' | 'dashboard'`).
The header tabs appear in that order (Home, Services, Industries, Certifications, Report an Issue,
Dashboard) and show the current page with `aria-current="page"`. Below 1024px the tabs collapse
behind a menu button (`aria-expanded` / `aria-controls`); the menu closes when you pick a tab or
press Escape. At 1024px and wider all tabs are shown in a row.

| Page | Component | What it shows |
|------|-----------|---------------|
| Home | `src/pages/Landing.tsx` | Hero section with a **Report an Issue** call-to-action, the Service Catalog (Endpoint Management, Infrastructure & Networks, Hardware Maintenance), a "how it works" section and a closing CTA. |
| Services | `src/pages/Services.tsx` | The full Service Catalog (the same three services as Home) with **Report an Issue** calls-to-action. |
| Industries | `src/pages/Industries.tsx` | The four sectors with specialized support: Healthcare & Clinics, Education, Finance & Banking, Retail & Commerce. |
| Certifications | `src/pages/Certifications.tsx` | The technical team: eight technicians grouped by specialty, each with their official certifications. |
| Report an Issue | `src/pages/CreateTicket.tsx` | The **Create a Ticket** form: Requester Name, Issue Title, Detailed Description, and dropdowns for Priority (Low / Medium / High / Critical) and Category (Hardware / Software / Network / Access). |
| Dashboard | `src/pages/Dashboard.tsx` | Summary counts (total, open, critical, high priority), a ticket card for each ticket with priority and category badges, and an empty state when there are no tickets. |

### Form behaviour

- Every field is a controlled input backed by React state (`useState`).
- All fields are required. The **Submit Ticket** button is disabled while any trimmed field is
  empty, and the submit handler checks again before it creates a ticket.
- A field's error message appears after you leave it (`aria-invalid` + `aria-describedby`), and a
  live status line tells you how many fields are still missing.
- A successful submit adds the ticket, clears the form and opens the Dashboard with a confirmation.

### Data storage

Tickets are kept **in memory only** (React state in `App`). Nothing is written to `localStorage`
or sent to a server, so tickets are cleared when the page reloads.

## Project structure

```
src/
  App.tsx                 page state + in-memory tickets
  main.tsx                React entry point
  types/ticket.ts         Ticket types, Page union, PRIORITIES and CATEGORIES
  data/content.ts         static content: SERVICES, INDUSTRIES, TECHNICIANS
  components/             Header, Footer, Icon, PageHero, ServiceGrid, PriorityBadge / CategoryBadge
  pages/                  Landing, Services, Industries, Certifications, CreateTicket, Dashboard
                          (each with its own .css)
  styles/tokens.css       design tokens (colors, spacing, radius, shadows, typography)
  styles/global.css       base layer, buttons, badges, utilities
```

The layout is responsive (mobile-first; main breakpoint at 768px, header menu at 1024px) and accessible: skip link,
visible focus ring, labelled form controls, 44px minimum touch targets and reduced-motion support.

## Getting started

Requirements: Node.js >= 22.22 and pnpm 11.

```bash
pnpm install     # install dependencies
pnpm dev         # start the dev server (http://localhost:5173)
pnpm build       # type-check (tsc -b) and build for production into dist/
pnpm preview     # serve the production build locally
pnpm lint        # run oxlint
```

## Health check

The agent harness runs a health check before and after each task. The check is `pnpm build`
(type-check plus production build). It must exit with code 0.

- Windows: `health.bat` (run it from the project root)
- macOS / Linux: `./health.sh`

---

## AI Integration & Cloud Deployment

This module extends **TechFix Agenda** with an AI-assisted diagnostic panel, automated CI/CD validation via GitHub Actions, and static cloud hosting on Amazon S3.

### 1. Installation

**Requirements:**
- Node.js LTS (`>= 22.22.0`)
- `pnpm` (`11.x`)

```bash
# Install dependencies
pnpm install

# Run the development server locally
pnpm run dev

# Run static code analysis (oxlint)
pnpm run lint

# Generate the production build (dist/ folder)
pnpm run build

# Preview the production build locally
pnpm run preview

### 2. Public Configuration

The application only requires public, build-time environment variables managed through Vite. A reference template is provided in `.env.example`:

```env
VITE_AI_API_URL=mock://techfix-ai
```

> **Security note:** No API keys, tokens, or private credentials are stored in the frontend code or committed to this repository. Deployment credentials for AWS are managed exclusively through **GitHub Secrets** and **GitHub Variables**.

### 3. Architecture

- **Frontend:** Single Page Application (SPA) built with React 19, TypeScript, and Vite. Running `pnpm run build` compiles the app into static assets inside `dist/` (no backend code is bundled).
- **AI Service / Mock Provider:** A decoupled service (`src/services/aiService.ts`) consumed by `src/components/AiDiagnosticPanel.tsx`. It currently operates using a structured **mock provider** that validates user inputs before processing, returns a typed diagnostic response (diagnosis, priority, estimated time, and recommendations), validates the output schema before rendering, and catches failures with controlled UI error messages.
- **CI/CD & Deployment Flow (`git push` → Hosting):**
  1. **Trigger:** Pushing or opening a Pull Request to `main` triggers the GitHub Actions workflow (`.github/workflows/ci.yml`).
  2. **Install & Validate:** The pipeline sets up Node.js 22 and `pnpm`, runs `pnpm install --frozen-lockfile`, and validates code quality with `oxlint` (`pnpm run lint`).
  3. **Build & Artifact:** TypeScript type-checking and Vite bundling (`pnpm run build`) generate `dist/`, which is uploaded as a build artifact (`techfix-dist-build`).
  4. **Hosting & CDN Readiness:** On direct `push` events to `main`, the `deploy-s3` job downloads the artifact and syncs it to an **Amazon S3** bucket configured for static website hosting (ready to be fronted by a CDN such as Amazon CloudFront).

### 4. Limitations

- **HTTP-only S3 Endpoint:** Amazon S3 static website endpoints serve traffic over HTTP only. Enabling HTTPS, custom domains, and edge caching requires adding a CDN layer (e.g., Amazon CloudFront with an ACM SSL certificate).
- **AWS Academy Learner Lab Constraints:** Temporary session credentials expire once the lab session ends, requiring manual updates in GitHub Secrets before triggering new automated deployments.
- **Simulated AI Provider:** The diagnostic feature currently runs against a structured mock service to guarantee availability and prevent exposing private API keys on the client side. A production rollout would require a dedicated backend proxy (e.g., AWS API Gateway + Lambda or a Node.js API) to securely communicate with an external LLM provider.