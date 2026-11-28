# Hi, I'm Harshit Vavaiya

**Full-Stack, AI & Systems Engineer** — I build production web platforms, distributed backend engines, high-frequency browser telemetry tools, and guardrailed AI/RAG systems. I care about clean architecture, measurable proof, and shipping end-to-end.

<!-- Update these links with your live URLs -->
[![Portfolio](https://img.shields.io/badge/Portfolio-harshitvavaiya-0969da?style=flat-square)](https://github.com/Harshit-Vavaiya/portfolio)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/)
[![Email](https://img.shields.io/badge/Email-Contact-24292f?style=flat-square&logo=maildotru&logoColor=white)](mailto:harshitpatelhv9@outlook.com)

---

## Live Telemetry (Public + Private)

*Auto-generated daily from the GitHub GraphQL API via GitHub Actions — includes private repository activity without exposing private source code.*

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/stats-light.svg" />
    <img alt="Harshit Vavaiya GitHub Engineering Activity" src="./assets/stats-dark.svg" width="49%" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/languages-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/languages-light.svg" />
    <img alt="Harshit Vavaiya Language Footprint" src="./assets/languages-dark.svg" width="49%" />
  </picture>
</p>

---

## Building Now

### TeachingMinds Platform & Admin Studio *(Private)*
> Full-stack educational platform paired with an internal operations studio (`teachingminds` + `teachingminds-admin`).

- **What I own:** End-to-end SSR web app, authenticated user flows, drag-and-drop content studio, and serverless AWS backend integrations.
- **Stack:** `Next.js 15` · `React 18` · `TypeScript` · `Tailwind CSS` · `AWS Amplify / Cognito` · `AWS Lambda`
- **Numbers behind it:** **139+ commits** across 2 active repositories · **92+ source modules** · automated Node test suites (`node --test`).

---

## Proof of Work — Shipped Systems

### AI, RAG & Computer Vision

| Project | Visibility | What It Does | Stack | Proof / Numbers |
| :--- | :--- | :--- | :--- | :--- |
| **[CodeAtlas](https://github.com/Harshit-Vavaiya/codeatlas)** | `Public` | AST-aware Hybrid RAG & codebase architecture Q&A engine with exact `file:line` citations and SVG call graphs. | `Python` · `FastAPI` · `ast` · `NumPy` · `React` · `TypeScript` | Okapi BM25 + vector cosine similarity via **RRF ($k=60$)**; `ClassDef`/`FunctionDef` AST chunking + Pytest suite. |
| **[RepoPilot](https://github.com/Harshit-Vavaiya/repopilot)** | `Public` | Autonomous CI-failure triage and patch-generation agent with AST context slicing and sandboxed verification. | `Python` · `FastAPI` · `ast` · `React` · `TypeScript` · `Docker` | Bounded ReAct loop (**$k_{\max}=3$**), isolated sandbox verification, full tool-call & diff trace UI. |
| **[EvalForge](https://github.com/Harshit-Vavaiya/evalforge)** | `Public` | LLM evaluation, prompt regression, and token latency/cost telemetry workbench. | `Python` · `FastAPI` · `SQLite WAL` · `React` · `TypeScript` | Side-by-side A/B runner, JSON-schema gate + Token-F1 / ROUGE-L + rubric judge, $p_{50}/p_{95}$ latency & $/1k req tracking. |
| **[VisionLoop](https://github.com/Harshit-Vavaiya/visionloop)** | `Public` | Multimodal 3D/2D sensor annotation and active-learning studio with COCO JSON export. | `Python` · `FastAPI` · `WebSockets` · `React` · `TypeScript` | Uncertainty queue (Shannon entropy + 2D/3D IoU disagreement), synced 2D camera + 3D LiDAR BEV viewport. |
| **OpenClaw Resume Pipeline (`MrCadbury`)** | `Private` | Telegram-driven AI pipeline that tailors resumes & cover letters with strict anti-hallucination guardrails. | `TypeScript` · `Node.js` · `Docker` · `OpenAI API` | Enforces **source-path citations**, rejects unsupported numeric claims & >1-page overflows, outputs keyword-overlap score. |

### Distributed Backend, Observability & Simulation

| Project | Visibility | What It Does | Stack | Proof / Numbers |
| :--- | :--- | :--- | :--- | :--- |
| **[RelayCore](https://github.com/Harshit-Vavaiya/relaycore)** | `Public` | Distributed background job queue & webhook delivery engine with at-least-once guarantees. | `Python` · `FastAPI` · `SQLite WAL` · `HTTPX` · `WebSockets` | Atomic leasing FSM (`PENDING→LEASED→DLQ`), full-jitter exponential backoff, `HMAC-SHA256` signatures & 1-click DLQ replay. |
| **[LogPulse](https://github.com/Harshit-Vavaiya/logpulse)** | `Public` | Real-time structured log ingestion, full-text search, and sliding-window anomaly alerting platform. | `Python` · `FastAPI` · `SQLite FTS5` · `WebSockets` · `React` | Structured + FTS5 inverted index search, distributed trace waterfalls, **$>3\sigma$ Z-score** live WebSocket alerting. |
| **[CartForge](https://github.com/Harshit-Vavaiya/cartforge)** | `Public` | Full-stack e-commerce & inventory fulfillment system with concurrency-safe stock reservation. | `Python` · `FastAPI` · `SQLite WAL` · `React` · `TypeScript` | Versioned **Optimistic Concurrency Control (OCC)** + idempotency keys; **50-buyer race stress test** proving zero overselling. |
| **[FactoryFlow](https://github.com/Harshit-Vavaiya/factoryflow)** | `Public` | Automotive assembly-line DAG simulator, bottleneck detector, and automated raw-material reorder engine. | `Python` · `FastAPI` · `SQLite WAL` · `WebSockets` · `React` | **5-stage assembly DAG** modeled with Little's Law ($L=\lambda W$), live OEE telemetry, fault injection & idempotent PO triggers. |
| **[Automotive Plant Dashboard](https://github.com/Harshit-Vavaiya/AutomotiveDashboard)** | `Public` | Full-stack factory simulation dashboard monitoring plant performance and auto-ordering raw materials. | `Java 17` · `Spring Boot 3` · `SQLite` · `React 18` · `Recharts` | **8 REST endpoints**, 2s simulation loop across 2 plants, 3 suppliers, 3 buyers & 6 parts, auto-procurement optimizer. |

### High-Performance Frontend, Local-First & Graph Systems

| Project | Visibility | What It Does | Stack | Proof / Numbers |
| :--- | :--- | :--- | :--- | :--- |
| **[PulseGrid](https://github.com/Harshit-Vavaiya/pulsegrid)** | `Public` | High-frequency browser telemetry workbench for 60fps time-series and spatial sensor streams. | `React 19` · `TypeScript` · `Web Workers` · `Zustand` · `Canvas` | Off-thread Web Worker ingesting **10,000+ pts/sec** into `Float32Array` ring buffers with 60fps Canvas & time-travel scrubbing. |
| **[SyncBoard](https://github.com/Harshit-Vavaiya/syncboard)** | `Public` | Local-first collaborative architecture & node-graph canvas with conflict-free sync. | `React` · `TypeScript` · `Yjs CRDT` · `IndexedDB` · `Vitest` | `Y.Doc` CRDT graph engine, `y-indexeddb` persistence, multi-tab live cursors via `BroadcastChannel`, offline simulator & SVG/JSON export. |
| **[Kinetix UI](https://github.com/Harshit-Vavaiya/kinetix-ui)** | `Public` | Headless, keyboard-accessible UI component library and virtualized enterprise data grid. | `React` · `TypeScript` · `Radix UI` · `Tailwind` · `Vitest` | **100,000-row** sliding-window virtualization (~20 DOM rows rendered), WAI-ARIA 2D roving `tabIndex`, `Cmd+K` palette & 3 themes. |
| **[AlgoTrace](https://github.com/Harshit-Vavaiya/algotrace)** | `Public` | Interactive graph-theory and algorithm execution sandbox with deterministic step replay. | `React` · `TypeScript` · `Vite` · `SVG` · `Vitest` | Pure TS generator event sourcing (**$O(1)$ scrubbing**), 4 algorithms (Dijkstra, A*, Tarjan SCC, Edmonds-Karp Max-Flow). |
| **TAG — Graph Visualization App** | `Private` | Interactive web application for exploring and visualizing graph structures and relationships. | `React` · `JavaScript` · `Docker` | **~103 KB** custom frontend & visualization layer, containerized for reproducible deployment. |
| **Tech Kesari** | `Private` | Production company web platform with animated interactive sections and transactional email delivery. | `Next.js 14` · `React` · `GSAP` · `Framer Motion` · `SendGrid` | **44 commits** shipped to production. |

---

## Core Engineering Stack

- **Languages:** TypeScript, Python, Java, JavaScript, SQL
- **Frontend:** Next.js, React, Tailwind CSS, Web Workers, HTML5 Canvas, Yjs CRDTs, Framer Motion, Recharts
- **Backend & Cloud:** FastAPI, Node.js, Spring Boot, AWS (Lambda, Amplify, Cognito), SQLite (WAL / FTS5), WebSockets, REST APIs
- **AI & DevOps:** Hybrid RAG (BM25 + Vectors + RRF), AST Slicing, LLM Evals, Docker, GitHub Actions, Pytest, Vitest
