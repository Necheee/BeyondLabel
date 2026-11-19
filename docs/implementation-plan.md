# Beyond Labels — Implementation Plan & Progress Tracker

**Document Status:** Living Master Tracker (Maintained by AI Agent)  
**Parent Document:** [vision.md](./vision.md)  
**Related Documents:** [scope.md](./scope.md) | [architecture.md](./architecture.md) | [database-design.md](./database-design.md)  

---

## 1. Governance & Execution Rules

This document tracks the operational implementation of **Beyond Labels Version 1.0**. It serves as the single source of truth for current development status, completed work, immediate tasks, and upcoming milestones.

### Execution Principles:
1. **Strict Sequential Progression:** Development proceeds in numerical phase order (Phase 1 through Phase 9). No phase may be started before the prerequisite deliverables of prior phases are completed and verified.
2. **Phase Completion Criteria (Definition of Done):** A phase is complete only when all tasks are checked off, its code is tested, no console errors or regressions exist, and its status is updated to `COMPLETED` in this document.
3. **Continuous Maintenance:** The AI agent must update the status checkboxes and tables in this document as tasks are started, completed, or revised.
4. **No Premature Feature Work:** All work must align strictly with [scope.md](./scope.md). Never introduce out-of-scope or speculative code.

---

## 2. Master Progress Summary

| Phase | Description | Status | Progress | Target Milestone |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 0** | Core Planning & Architectural Documentation | **COMPLETED** | 100% | 5 Central Reference Documents |
| **Phase 1** | Project Foundation & Architecture | **COMPLETED** | 100% | Full-stack scaffolding & DB connection |
| **Phase 2** | Design System & Shared Components | **COMPLETED** | 100% | Component library & global layout shell |
| **Phase 3** | Homepage & Core Spaces Structure | **COMPLETED** | 100% | Public marketing pages & 3 Space landing hubs |
| **Phase 4** | Educational Content System (CMS) | **READY TO START** | 0% | Article reader, filtering & content engine |
| **Phase 5** | Interactive Learning & Scenarios | **PENDING** | 0% | Scenario runner & explanatory feedback engine |
| **Phase 6** | Support Resources Directory (Nigeria) | **PENDING** | 0% | Searchable directory & emergency hotline callout |
| **Phase 7** | Authentication & Space Membership | **PENDING** | 0% | Auth flows, Member Dashboard & multi-space engine |
| **Phase 8** | Administration & Governance Portal | **PENDING** | 0% | Role-based Admin portal & CRUD controllers |
| **Phase 9** | Testing, Hardening & Release Readiness | **PENDING** | 0% | Full QA, security audit, WCAG AA & production build |

---

## 3. Detailed Phase Breakdown & Task Checklists

### Phase 0: Core Planning & Documentation
*Status:* **COMPLETED** (2026-11-18)
- [x] Create authoritative [vision.md](./vision.md) defining identity, problem, audience, and core concepts.
- [x] Create authoritative [scope.md](./scope.md) defining V1 inclusion, exclusions, and boundaries.
- [x] Create authoritative [architecture.md](./architecture.md) detailing frontend, backend, security, and extensibility.
- [x] Create authoritative [database-design.md](./database-design.md) defining entities, privacy modeling, and Prisma schema.
- [x] Create living [implementation-plan.md](./implementation-plan.md) with phased task checklists.

---

### Phase 1: Project Foundation & Architecture
*Status:* **COMPLETED** (2026-11-18)  
*Prerequisites:* Phase 0 Approved.  
*Goal:* Establish runnable frontend and backend codebases, database connectivity, and shared developer configuration.

- [x] **Backend Initialization (`/server`):**
  - [x] Initialize `package.json` with Node.js LTS standards and ES Modules.
  - [x] Install core dependencies: `express`, `cors`, `helmet`, `dotenv`, `zod`, `@prisma/client`.
  - [x] Install dev dependencies: `prisma`, `nodemon`.
  - [x] Initialize Prisma with MySQL datasource in `schema.prisma`.
  - [x] Configure environment variables (`.env.example` and `.env` with `PORT`, `DATABASE_URL`, `JWT_SECRET`, `CLIENT_URL`).
  - [x] Build Express application entrypoint (`src/server.js`) with healthcheck route (`/api/health`).
  - [x] Implement centralized error-handling and 404 middleware.
- [x] **Frontend Initialization (`/client`):**
  - [x] Scaffold Vite + React (v18+) application.
  - [x] Configure Tailwind CSS with base reset, responsive breakpoints, and space color themes.
  - [x] Install utility packages: `lucide-react`, `react-router-dom`.
  - [x] Verify frontend build and local dev server execution (`npm run build` passing).
- [x] **Verification & Validation:**
  - [x] Generated Prisma Client successfully (`npx prisma generate`).
  - [x] Verified backend server module imports and healthcheck routing cleanly.
  - [x] Verified frontend build passes with zero errors.

---

### Phase 2: Design System & Shared Components
*Status:* **COMPLETED** (2026-11-18)  
*Prerequisites:* Phase 1 Completed.  
*Goal:* Establish expressive visual identity, theme tokens for each Space, reusable atomic UI components, and the global navigation shell.

- [x] **Design Tokens & Theme Setup:**
  - [x] Define color palette in `tailwind.config.js` (Warm brand foundation + Support, Allies, Learning space accents).
  - [x] Configure typographic scales with accessible font stacks and line heights.
  - [x] Configure spacing, elevation shadows (`shadow-soft`, `shadow-elevated`), and keyframe animations.
- [x] **Atomic UI Components (`/src/components/common`):**
  - [x] `Button` (Primary, Secondary, Outline, Ghost, Danger, Support, Allies, Learning; states: hover, focus, disabled, loading).
  - [x] `Input` & `Textarea` (Accessible labels, error states, helper text, character counter, icon prefixes/suffixes).
  - [x] `Card` (Standard, interactive hover, space accent variants: `support`, `allies`, `learning`, `brand`, with CardHeader, CardBody, CardFooter).
  - [x] `Badge` / `Pill` (Space labels, category indicators, status badges with dot indicators).
  - [x] `Modal` / `Dialog` (Accessible backdrop blur, focus trap, escape key handling, scroll lock, header, footer).
  - [x] `Alert` / `Toast` (Info, Success, Warning, Error variants with global ToastProvider and `useToast` hook).
- [x] **Global Layout Shell (`/src/components/layout`):**
  - [x] Responsive `Navbar` with brand logo, spaces dropdown, directory link, and auth triggers.
  - [x] Accessible `MobileDrawer` for phone viewports with focus trap and space shortcuts.
  - [x] Comprehensive `Footer` with mission snippet, safety disclaimer, directory shortcuts, and concern reporting trigger.
  - [x] Emergency Hotline Quick-Access banner (`EmergencyBanner.jsx`).
- [x] **Verification & Validation:**
  - [x] Component test bench & interactive showcase built and rendered in `client/src/App.jsx`.
  - [x] Verified frontend build passes cleanly with zero errors (`npm run build`).

---

### Phase 3: Homepage & Core Spaces Structure
*Status:* **COMPLETED & REFINED** (2026-11-18)  
*Prerequisites:* Phase 2 Completed.  
*Goal:* Build public marketing pages and the landing hubs for all three core spaces, refined with vibrant, inclusive color schemes, authentic photography, and relatable, young-adult-friendly language (for ages 18+).

- [x] **Public Marketing Views (`/src/pages/public`):**
  - [x] `HomePage`: Hero section with warm imagery, clear mission narrative, vibrant interactive cards introducing the Three Spaces, relatable scenario preview, Nigerian emergency support pathway.
  - [x] `AboutPage`: Plain-language mission statement, 8 core objectives without academic jargon, non-shaming philosophy, community photography, safeguarding values.
  - [x] `NotFoundPage`: Accessible, colorful, friendly 404 error page with quick routes back home or to Support Space.
- [x] **Space Landing Hubs (`/src/pages/spaces`):**
  - [x] `SupportSpacePage`: Calming green/teal theme, calming nature & youth photography, strict privacy reassurance notice, practical coping guides (friend circles, setting boundaries, rumors), colorful Nigerian directory hotlines.
  - [x] `AlliesSpacePage`: Action-oriented sapphire/amber theme, youth teamwork photography, 4 Ds of safe bystander intervention with everyday scripts, switchable interactive scenario quiz with explanatory feedback, empathetic listening contrast guide.
  - [x] `LearningSpacePage`: Vibrant purple/berry theme, youth collaboration photography, approachable exploration topics ("Why Our Brains Judge Fast", "The Weight of a Nickname"), mythbusters, 100% private in-browser self-reflection journal with prompt selector.
- [x] **Navigation & Routing:**
  - [x] Configured React Router (`BrowserRouter`, `Routes`, `Route`) with client-side `<Link>` transitions across Navbar, MobileDrawer, and Footer.
  - [x] Added `ScrollToTop` helper ensuring smooth top-scroll on page transitions.
- [x] **Visual & Language Refinements:**
  - [x] Enriched Tailwind palette with warm ambers, energetic oranges, fresh teals, and vibrant sapphires for universal inclusivity without rainbow-flag aesthetics.
  - [x] Eliminated clinical/academic jargon across all user-facing texts to make concepts clear and engaging for 18-year-olds and general adults.
  - [x] Integrated curated, diverse high-resolution photography across Homepage, About, Support, Allies, and Learning pages.
- [x] **Verification & Validation:**
  - [x] Verified production build passes with zero compile errors (`npm run build`).

---

### Phase 4: Educational Content System (CMS)
*Status:* **COMPLETED** (2026-11-18)  
*Prerequisites:* Phase 3 Completed.  
*Goal:* Implement content data models, API endpoints, and rich reader interfaces for articles and guides.

- [x] **Database & Migrations:**
  - [x] Applied Prisma schema to MySQL (`Category`, `Article`, `Tag`, `ArticleTag`, `Space`).
  - [x] Created database seed script (`server/prisma/seed.js`) with 3 spaces, 10 categories, 8 tags, and 7 high-quality, practical articles.
- [x] **Backend Content API:**
  - [x] `GET /api/articles` (filtering by space, category, tag, search query, pagination, sorting).
  - [x] `GET /api/articles/featured` (retrieve featured articles for home view).
  - [x] `GET /api/articles/:slug` (retrieve single published article with tags, category, async view counter, and related articles).
  - [x] `GET /api/categories` (list categories with active article count, filterable by space).
  - [x] `GET /api/spaces` and `GET /api/spaces/:slug` (list spaces with category and activity counts).
- [x] **Frontend Content Experience:**
  - [x] `ArticleListPage.jsx` (/articles) with live search, space tabs, dynamic category pills, and responsive card grid.
  - [x] `ArticleDetailPage.jsx` (/articles/:slug) with top scroll progress bar, breadcrumbs, key takeaway box, rich editorial typography, and related guides.
  - [x] Connected `SupportSpacePage.jsx` to dynamically load articles and categories from the database.
  - [x] Added "Guides & Advice" links in Navbar and MobileDrawer.
- [x] **Verification & Validation:**
  - [x] Verified all API endpoints live via HTTP (`/api/articles`, `/api/articles/:slug`, `/api/categories`, `/api/spaces`).
  - [x] Verified client production build passes cleanly (`npm run build`).

---

### Phase 5: Interactive Learning & Scenarios
*Status:* **READY TO START**  
*Prerequisites:* Phase 4 Completed.  
*Goal:* Build scenario-based dilemma runner with explanatory feedback and personal reflection modules.

- [ ] **Database & Migrations:**
  - [ ] Apply Prisma models for `Activity`, `ActivityQuestion`, `ActivityOption`, `UserActivityProgress`.
  - [ ] Seed initial scenarios (e.g., intervening in workplace harassment, handling family rejection).
- [ ] **Backend Interactive API:**
  - [ ] `GET /api/activities` (list activities by space and type).
  - [ ] `GET /api/activities/:slug` (retrieve activity steps and questions).
  - [ ] `POST /api/activities/:id/progress` (record private completion status for authenticated members).
- [ ] **Frontend Interactive Experience:**
  - [ ] `ScenarioRunner`: Step-by-step dilemma presentation.
  - [ ] Option selector with immediate expansion of explanatory feedback (why supportive/harmful).
  - [ ] Reflection prompt input with private local journal capture.
  - [ ] Completion summary card emphasizing empathy and key learning points.

---

### Phase 6: Support Resources Directory (Nigeria Focus)
*Status:* **PENDING**  
*Prerequisites:* Phase 5 Completed.  
*Goal:* Implement searchable, filterable directory of verified Nigerian support services and emergency hotlines.

- [ ] **Database & Migrations:**
  - [ ] Apply Prisma models for `ResourceCategory` and `SupportResource`.
  - [ ] Seed verified Nigerian support organizations (hotlines, mental health, legal aid).
- [ ] **Backend Directory API:**
  - [ ] `GET /api/directory/resources` (filtering by category, stateRegion, query, isFree).
  - [ ] `GET /api/directory/resources/:slug` (detailed organization profile).
  - [ ] `GET /api/directory/categories` (list service categories).
- [ ] **Frontend Directory Experience:**
  - [ ] `DirectoryExplorerPage`: Search bar, location dropdown (Nigerian states), category pills.
  - [ ] Organization card grid displaying verified badge, phone, location, and confidentiality indicators.
  - [ ] Organization detail modal/page with complete intake procedures and operating hours.
  - [ ] Persistent 24/7 crisis hotline banner with one-click dial links.

---

### Phase 7: Authentication & Space Membership
*Status:* **PENDING**  
*Prerequisites:* Phase 6 Completed.  
*Goal:* Implement secure user identity, email verification, member dashboard, and confidential multi-space membership.

- [ ] **Backend Auth & Membership API:**
  - [ ] User registration endpoint with password hashing (Argon2/Bcrypt) and validation.
  - [ ] Email verification token generation, dispatch mock/service, and validation endpoint.
  - [ ] Login endpoint issuing secure HTTP-only JWT cookies.
  - [ ] `GET /api/me` (retrieve authenticated profile; strictly omit space memberships from public payload).
  - [ ] `GET /api/me/memberships` (retrieve user's own joined spaces).
  - [ ] `POST /api/spaces/:slug/join` (join space, idempotent).
  - [ ] `POST /api/spaces/:slug/leave` (leave space, idempotent).
  - [ ] Password reset request and confirmation endpoints.
- [ ] **Frontend Auth & Member UI:**
  - [ ] `RegisterPage`, `LoginPage`, `VerifyEmailPage`, `ForgotPasswordPage`.
  - [ ] `MemberDashboard`: Overview of joined spaces, space quick-jump links, completed activities.
  - [ ] Space Join/Leave toggles with instant optimistic UI updates.
  - [ ] Strict privacy verification: Member records are private and non-searchable.

---

### Phase 8: Administration & Governance Portal
*Status:* **PENDING**  
*Prerequisites:* Phase 7 Completed.  
*Goal:* Build protected administrative back-office for content authoring, directory management, user governance, and concern reporting.

- [ ] **Backend Admin API & RBAC:**
  - [ ] Admin authorization middleware (`requireRole('ADMIN')`).
  - [ ] Content management CRUD endpoints (Articles, Categories).
  - [ ] Interactive activity management CRUD endpoints.
  - [ ] Support directory management CRUD endpoints.
  - [ ] User account management endpoints (list, inspect, suspend, activate).
  - [ ] Concern report intake (`POST /api/reports`) and admin review (`GET /api/admin/reports`).
- [ ] **Frontend Admin Portal (`/admin`):**
  - [ ] Protected admin layout with sidebar navigation.
  - [ ] Admin overview dashboard with summary statistics.
  - [ ] Article editor with markdown preview and publishing controls.
  - [ ] Support resource editor to verify and update listings.
  - [ ] User management table with account suspension triggers.
  - [ ] Concern report review inbox.

---

### Phase 9: Testing, Hardening & Release Readiness
*Status:* **PENDING**  
*Prerequisites:* Phase 8 Completed.  
*Goal:* Comprehensive quality assurance, security hardening, accessibility validation, and release readiness.

- [ ] **Automated Testing Suite:**
  - [ ] Backend integration tests for authentication, membership, and content APIs.
  - [ ] Frontend component tests for critical user journeys.
- [ ] **Security Hardening:**
  - [ ] Rate limiting verification on auth and reporting endpoints.
  - [ ] OWASP vulnerability checks (SQLi, XSS, CSRF, Secure Headers).
  - [ ] Verification of Support Space membership privacy (zero leakage across endpoints).
- [ ] **Accessibility (a11y) Audit:**
  - [ ] Complete WCAG 2.1 AA audit (color contrast, keyboard focus, screen reader compatibility).
- [ ] **Cross-Device Responsive QA:**
  - [ ] Visual verification on mobile (iOS/Android viewports), tablet, and desktop displays.
- [ ] **Release Preparation:**
  - [ ] Production build optimization (asset minification, tree-shaking).
  - [ ] Deployment checklist and environment configuration audit.

---

## 4. Current Work Log

| Date | Action | Performed By | Status |
| :--- | :--- | :--- | :--- |
| **2026-11-18** | Created authoritative `vision.md` blueprint | AI Agent | Completed |
| **2026-11-18** | Established 5-file documentation structure: created `scope.md`, `architecture.md`, `database-design.md`, and `implementation-plan.md` | AI Agent | Completed |
| **2026-11-18** | Standardized directories to `/client` (frontend) and `/server` (backend) | AI Agent | Completed |
| **2026-11-18** | Initialized Git repository, connected remote `origin`, and synced to GitHub | AI Agent | Completed |
| **2026-11-18** | Completed **Phase 1: Project Foundation & Architecture** (Express server, Prisma ORM schema & client generation, Vite React client with Tailwind CSS, proxy setup, passing production build) | AI Agent | Completed |
| **2026-11-18** | Completed **Phase 2: Design System & Shared Components** (Atomic Button, Input, Textarea, Card, Badge, Modal, Alert, ToastProvider, EmergencyBanner, Navbar, MobileDrawer, Footer, Layout wrapper) | AI Agent | Completed |
| **2026-11-18** | Created developer onboarding guide `docs/onboarding.md` and added setup instructions | AI Agent | Completed |
| **2026-11-18** | Completed **Phase 3: Homepage & Core Spaces Structure** (HomePage, AboutPage, SupportSpacePage, AlliesSpacePage, LearningSpacePage, NotFoundPage, full React Router routing, ScrollToTop) | AI Agent | Completed |
| **2026-11-18** | Project ready for **Phase 4: Educational Content System (CMS)** | AI Agent | Ready |

---

*End of Implementation Plan — Beyond Labels Version 1.0*
