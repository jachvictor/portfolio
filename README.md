![portfolio](https://socialify.git.ci/jachvictor/portfolio/image?custom_language=React&description=1&language=1&logo=https%3A%2F%2Fimgur.com%2FwLujc19.png&name=1&owner=1&stargazers=1&theme=Light)

# Chukwu Jachike — Software & Systems Engineering Portfolio

Personal engineering portfolio showcasing full-stack case studies, architectural trade-offs, system capability maps, research/lab explorations, and direct contact channels.

**Location:** Nigeria · Remote Worldwide  
**Focus:** Software & Systems Engineering · Intelligent & Automated Systems

---

**Live Demo:** [portfolio-9ugf.onrender.com](https://portfolio-9ugf.onrender.com)

## Tech Stack

- **Core:** React 19, TypeScript 7, Vite 8 (`@vitejs/plugin-react`)
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`), Motion, Lucide React
- **Contact & Integrations:** EmailJS REST API (serverless contact form), `@google/genai`, Express / Node tooling

---

## Featured Case Files

| #   | Project                               | Focus Area                                                          | Year | Stack                                                                 | Links                                                                                                          |
| :-- | :------------------------------------ | :------------------------------------------------------------------ | :--- | :-------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| 01  | **BAS — Biometric Attendance System** | Multi-factor facial, geofence & session-bound check-in architecture | 2025 | TypeScript, React, Node.js, Express, MongoDB, face-api.js, Geofencing | Repos private                                                                                                  |
| 02  | **ZikFair**                           | Campus commerce discovery engine & vendor directory                 | 2024 | Next.js, TypeScript, React Query, Zustand, Node.js, MongoDB           | [Frontend](https://github.com/jachvictor/zik-fair) · [Backend](https://github.com/jachvictor/zik-fair-backend) |
| 03  | **ECE Hub**                           | Structured curriculum & study-resource archive for ECE students     | 2024 | React, TypeScript, REST APIs, Express, MongoDB, CSS                   | [Live](https://ece-hub.vercel.app) · Repos private                                                             |
| 04  | **Calculation Ally**                  | Browser-based scientific calculator with history & memory state     | 2026 | React, Context API, react-icons, CSS, Vercel                          | [Live](https://calculation-ally.vercel.app/) · [Repo](https://github.com/jachvictor/calculation-ally)          |
| 05  | **Cipher Skill**                      | Signup-free coding article reading platform with bookmarking        | 2026 | React, Context API, react-icons, CSS                                  | [Live](https://cipherskill.vercel.app/) · [Repo](https://github.com/jachvictor/cipher-skill)                   |

---

## Engineering Domains & Capabilities

Organized across four core areas in `src/data/portfolioData.ts`:

- **01 · Software Development:** JavaScript, TypeScript, React, Next.js, Node.js, Express
- **02 · Application & State Architecture:** REST APIs, Zustand, React Query, Authentication, System Architecture
- **03 · Data & Infrastructure:** MongoDB, Database Modeling, Git, Docker, Deployment Workflows
- **04 · Exploring:** Artificial Intelligence, Automation, Intelligent Apps, Systems Engineering

---

## Lab Explorations & Scoped Systems

- **Core Software Engineering & Reliability (`L-01`):** Explicit state-machine modeling, idempotency, concurrency hazards, and failure-first API boundaries.
- **AI-Powered Applications with Deterministic Guardrails (`L-02`):** Schema-enforced tool calling, structured extraction, fallback routing, and human-in-the-loop review.
- **Practical Workflow Automation (`L-03`):** Lightweight event dispatchers, scheduled verification probes, and auditable background loops.
- **Systems Architecture & Real-World Constraints (`L-04`):** Offline-resilient client queues, low-bandwidth payloads, and behavior under slow networks or sensor drift.
- **Scoped System Designs (`E-01`–`E-04`):** Documented architectures for a Structured Document Extraction Pipeline, Event-Driven Webhook & Task Dispatcher, Stateless RBAC & Session Rotation Template, and Containerized Service Health & Deploy Probe.

---

## Contact & Serverless Form Setup

The contact footer supports one-click email copy, direct `mailto:` links, GitHub and LinkedIn profiles, and an inline message form powered by **EmailJS** (no custom backend server required).

1. Create a `.env` file in the project root with your EmailJS credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
2. Ensure your EmailJS template uses `{{title}}`, `{{name}}`, `{{email}}`, `{{message}}`, and `{{time}}` (with `Reply To` set to `{{email}}`).

## Local Development and Scripts

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run dev      # Starts Vite dev server on port 3000 (--host 0.0.0.0)
npm run build    # Builds production bundle with Vite
npm run preview  # Previews production build locally
npm run lint     # Type-checks project with tsc --noEmit
npm run clean    # Removes dist and server.js
```

## Connect

- GitHub: [github.com/jachvictor](https://github.com/jachvictor)

- LinkedIn: [linkedin.com/in/chukwu-jachike-a0751b273](https://linkedin.com/in/chukwu-jachike-a0751b273)

- Email: chukwujachike175@gmail.com
