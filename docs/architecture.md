# Beyond Labels — System Architecture Specification

**Document Status:** Approved Central Reference  
**Parent Document:** [vision.md](./vision.md)  
**Related Documents:** [scope.md](./scope.md) | [database-design.md](./database-design.md) | [implementation-plan.md](./implementation-plan.md)  

---

## 1. Architectural Philosophy & Principles

The Beyond Labels system architecture is governed by five guiding principles:

1. **Separation of Concerns:** Clear demarcation between Presentation (React), Application/Business Logic (Express.js), and Persistence (MySQL via Prisma ORM).
2. **Build Now, Prepare Intelligently, Build Later:** Build only what is needed for Version 1, but model data and system boundaries so future capabilities (such as geographic directory expansion or moderated workshops) do not require architectural rewrites.
3. **Privacy-by-Design & Zero Trust Exposure:** Treat user space membership—especially in the Support Space—as confidential data. System serialization contracts must strictly prevent accidental exposure of user lists or sensitive associations.
4. **Predictable RESTful Contracts:** Explicit, versioned JSON communication over standard HTTP with consistent error and success payloads.
5. **Simplicity Over Overengineering:** Use standard, proven technologies (React, Express, Prisma, MySQL). Do not introduce microservices, message brokers, GraphQL, or distributed state stores where lightweight modular structures suffice.

---

## 2. High-Level System Architecture

Beyond Labels is architected as a **headless, decoupled client-server web application**:

```
+---------------------------------------------------------------------------------+
|                                 CLIENT LAYER                                    |
|                       React 18+  |  Vite  |  Tailwind CSS                      |
|                                                                                 |
|   +-------------------+  +--------------------+  +--------------------------+   |
|   |   Public Pages    |  |  Three Spaces UI   |  |   Member / Admin Portal  |   |
|   | (Home, About, Dir)|  | (Support, Allies,  |  |  (Dashboard, Memberships,|   |
|   |                   |  |   Learning Hubs)   |  |   Content / User Mgmt)   |   |
|   +-------------------+  +--------------------+  +--------------------------+   |
+---------------------------------------------------------------------------------+
                                         │
                               HTTPS / RESTful JSON
                                         │
+---------------------------------------------------------------------------------+
|                                APPLICATION LAYER                                |
|                              Node.js + Express.js                               |
|                                                                                 |
|   +-------------------------------------------------------------------------+   |
|   | Security & Gateway Middleware: Helmet, CORS, Rate Limiters, Body Parser |   |
|   +-------------------------------------------------------------------------+   |
|   | Authentication & Authorization Middleware: JWT Verification, RBAC Check |   |
|   +-------------------------------------------------------------------------+   |
|   | REST Controllers: Routes, Input Validation (Zod), Serialization         |   |
|   +-------------------------------------------------------------------------+   |
|   | Service Layer: Business Logic, State Transitions, Email Triggers        |   |
|   +-------------------------------------------------------------------------+   |
+---------------------------------------------------------------------------------+
                                         │
                               Prisma Client (ORM)
                                         │
+---------------------------------------------------------------------------------+
|                                PERSISTENCE LAYER                                |
|                                  MySQL 8.0+                                     |
|                                                                                 |
|   +-------------------+  +--------------------+  +--------------------------+   |
|   | Users & Auth      |  | Spaces & Membership|  | Articles, CMS & Tags     |   |
|   +-------------------+  +--------------------+  +--------------------------+   |
|   | Support Directory |  | Interactive Engine |  | Reports & Audit Logs     |   |
|   +-------------------+  +--------------------+  +--------------------------+   |
+---------------------------------------------------------------------------------+
```

---

## 3. Frontend Architecture (Client Layer)

### 3.1 Technology Foundation
- **Framework:** React (v18+) with functional components and modern hooks.
- **Build Tool:** Vite for lightning-fast bundling, local HMR (Hot Module Replacement), and optimized production assets.
- **Styling:** Tailwind CSS with custom theme extensions for the design system.
- **Icons:** Lucide React for consistent, lightweight, accessible iconography.
- **Routing:** React Router (v6+) for declarative client-side route management.

### 3.2 Directory Structure
```
frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── src/
    ├── assets/             # Brand logos, static illustrations
    ├── components/
    │   ├── common/         # Atomic UI: Button, Input, Modal, Card, Badge, Alert
    │   ├── layout/         # Header, Navbar, Footer, MobileNav, AdminLayout
    │   ├── spaces/         # Space-specific UI wrappers and theme headers
    │   ├── content/        # ArticleCard, GuideViewer, ReadingProgressBar
    │   ├── interactive/    # ScenarioRunner, QuestionCard, FeedbackDrawer
    │   └── directory/      # ResourceCard, FilterBar, EmergencyHotlineBanner
    ├── context/            # AuthContext, SpaceMembershipContext, ToastContext
    ├── hooks/              # useAuth, useSpaceMembership, useMediaQuery, useFetch
    ├── pages/
    │   ├── public/         # HomePage, AboutPage, DirectoryPage, SpaceIntroPages
    │   ├── spaces/         # SupportSpaceHome, AlliesSpaceHome, LearningSpaceHome
    │   ├── content/        # ArticleDetailPage, GuideDetailPage
    │   ├── auth/           # LoginPage, RegisterPage, VerifyEmailPage, ResetPassword
    │   ├── member/         # MemberDashboardPage, AccountSettingsPage
    │   └── admin/          # AdminDashboard, ArticleEditor, ActivityEditor, UserMgmt
    ├── services/           # Axios/Fetch API client modules (authApi, contentApi, etc.)
    └── utils/              # Formatters, validators, sanitizers, constants
```

### 3.3 State Management Strategy
- **Authentication State:** Centralized via `AuthContext`, retaining current authenticated user metadata, tokens, and verification status.
- **Space Membership State:** Managed via `SpaceMembershipContext` to provide instant reactivity when a user joins or leaves a space without requiring full-page reloads.
- **Server Cache & Async Data:** Encapsulated in custom hooks with loading, error, and data states, ensuring resilient UI transitions.
- **Local Component State:** Kept local using React `useState` and `useReducer` for UI controls (modals, accordions, form inputs).

### 3.4 Thematic Routing & Spaces Presentation
Each of the three core spaces has dedicated route trees while sharing global layout primitives:
- `/support` — Support Space hub and curated coping tools.
- `/allies` — Allies' Space hub, bystander guides, and scenario simulations.
- `/learning` — Learning & Change Space hub, bias deconstruction modules, and reflections.
- `/directory` — The Nigerian Support Directory explorer.
- `/dashboard` — Protected Member Dashboard.
- `/admin/*` — Protected Administration Management portal.

Space themes are applied via Tailwind contextual classes and CSS variables, providing each space with a distinct mood while maintaining visual unity under the parent brand.

---

## 4. Backend Architecture (Application Layer)

### 4.1 Technology Foundation
- **Runtime:** Node.js (Active LTS).
- **Framework:** Express.js for lightweight, unopinionated REST API service composition.
- **ORM / Query Builder:** Prisma ORM for type-safe database access, automated migrations, and schema validation.
- **Validation:** Zod for robust, runtime schema validation on all inbound request bodies and query parameters.
- **Authentication:** JSON Web Tokens (JWT) stored in secure, `HttpOnly`, `SameSite=Lax`, `Secure` cookies (or authorization headers), paired with Argon2 or Bcrypt password hashing.

### 4.2 Directory Structure
```
backend/
├── package.json
├── prisma/
│   ├── schema.prisma       # Authoritative database model definitions
│   └── migrations/         # Timestamped SQL migration history
└── src/
    ├── config/             # Environment variables, database client, constants
    ├── controllers/        # Express route handlers (input mapping, status codes)
    │   ├── authController.js
    │   ├── spaceController.js
    │   ├── articleController.js
    │   ├── activityController.js
    │   ├── directoryController.js
    │   ├── reportController.js
    │   └── adminController.js
    ├── middleware/         # Security, auth, validation, and error middlewares
    │   ├── authenticate.js # JWT validation & user injection
    │   ├── authorize.js    # Role-based access control (Admin check)
    │   ├── validate.js     # Zod payload validation middleware
    │   ├── rateLimiter.js  # Sensitive endpoint rate limiters
    │   └── errorHandler.js # Global error translation & response formatter
    ├── routes/             # Express router definitions
    ├── services/           # Core business logic decoupled from HTTP transport
    │   ├── authService.js
    │   ├── spaceService.js
    │   ├── articleService.js
    │   ├── activityService.js
    │   ├── directoryService.js
    │   └── emailService.js # Transactional email dispatch (verification, resets)
    └── utils/              # Token generation, logger, helper utilities
```

### 4.3 Layered Responsibility Pattern
The backend enforces a strict three-tier architecture:
1. **Controllers:** Strictly responsible for reading HTTP request parameters, passing validated payloads to services, and returning standard JSON envelopes with appropriate HTTP status codes.
2. **Services:** House all domain business logic, access control checks, business rules (e.g., verifying a user does not already belong to a space before joining), and transaction boundaries.
3. **Data Access (Prisma):** Handles all database queries, joins, and relational mapping. Controllers never invoke Prisma directly.

### 4.4 Standard API Response Contract
All API endpoints return a predictable JSON envelope:
```json
// Success Response
{
  "success": true,
  "data": { ... },
  "message": "Resource retrieved successfully"
}

// Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email address format",
    "details": [ ... ]
  }
}
```

---

## 5. Security, Privacy & Safeguarding Architecture

### 5.1 Privacy-by-Design for Space Memberships
To honor the mandatory requirement that membership in the Support Space remain completely confidential:
- The database schema decouples the public `User` record from `UserSpaceMembership`.
- Public-facing user queries (if any) and general account payloads **must never** eager-load or serialize space memberships.
- Space membership queries are accessible **only** to the authenticated owner of the account via the private `/api/me/memberships` endpoint.
- Administrator views of user accounts can inspect account status and flags, but space membership lists are not displayed on general user rosters.

### 5.2 Network & Transport Hardening
- **Helmet.js:** Automated security headers (Content Security Policy, X-Frame-Options, Strict-Transport-Security).
- **CORS:** Restricted strictly to verified client origins.
- **Rate Limiting:**
  - Strict limits on `/api/auth/login`, `/api/auth/register`, `/api/auth/forgot-password` (e.g., 5 attempts per 15 minutes).
  - General API limits to prevent abusive scrapers or DDoS attempts.
- **Input Sanitization:** Automated stripping of dangerous script tags and malicious inputs via Zod and sanitization helpers.

### 5.3 Authentication & Session Lifecycle
```
[User] ──(POST /auth/register)──► [Auth Controller] ──► [Auth Service]
                                                              │
                                                  1. Hash password (Argon2)
                                                  2. Create User (unverified)
                                                  3. Create Verification Token
                                                  4. Dispatch Verification Email
                                                              │
[User] ──(GET /auth/verify?token)─► [Auth Controller] ──► [Auth Service]
                                                              │
                                                  1. Validate Token & Expiry
                                                  2. Mark User isEmailVerified=true
                                                  3. Invalidate Token
                                                  4. Return Session Cookie / JWT
```

---

## 6. Persistence Architecture & Database Strategy

- **Database Engine:** MySQL 8.0+ configured with UTF8MB4 charset for full Unicode and emoji support.
- **Data Access:** Prisma Client with connection pooling and automated migration tracking.
- **Relational Integrity:** Foreign keys with `ON DELETE CASCADE` or `RESTRICT` depending on domain safety requirements (e.g., deleting a User cascades to their memberships; deleting a Category restricts deletion if articles exist).
- For full entity specifications, schema definitions, and index strategies, refer to [database-design.md](./database-design.md).

---

## 7. Extensibility: Preparing for Future Growth Without Overengineering

To adhere to the principle of "Prepare for the future without building it now," the architecture incorporates key structural affordances that require zero extra code today:

| Future Requirement (V2+) | Architectural Affordance in V1 |
| :--- | :--- |
| **Directory Expansion Beyond Nigeria** | The `SupportResource` model includes `countryCode` (defaulting to `"NG"`), `stateRegion`, and `city` columns. Expansion to Ghana, Kenya, or global locales requires no schema migration—only population of new location records. |
| **Moderated Cohorts & Workshops** | The `User` model includes an extensible `role` enum (`MEMBER`, `ADMIN`), with architecture prepared for `MODERATOR` or `FACILITATOR` roles without changing data structures. |
| **Curated Member Story Submissions** | Content models are separated into distinct author/source fields. A future submission queue service can feed directly into the existing `Article` table under a `PENDING_REVIEW` workflow. |
| **Branching Interactive Scenarios** | The `ActivityQuestion` and `ActivityOption` models use ordered indexes and effect types rather than hardcoded linear quizzes, allowing multi-step branching logic to be supported seamlessly. |

---

*End of System Architecture Specification — Beyond Labels Version 1.0*
