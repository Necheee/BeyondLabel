# Beyond Labels

> **An inclusive educational and support platform designed to address bullying, rejection, discrimination, harmful stereotypes, social exclusion, and the negative effects of labels.**

---

## 🌟 About Beyond Labels

**Beyond Labels** is a digital platform built to:
- **Support** people experiencing bullying, rejection, discrimination, and social exclusion.
- **Educate** people on harmful labels, stereotypes, unconscious bias, and social attitudes.
- **Equip Allies** with practical tools to listen constructively, intervene safely, and support others.
- **Inspire Reflection & Change** by challenging assumptions and promoting positive social attitudes.
- **Connect Users with Help** through a curated directory of verified support services and emergency hotlines (initially focused on Nigeria).

The platform educates without shaming, supports without pressuring, and encourages change without making users feel attacked.

---

## 🏛️ The Three Core Spaces

Beyond Labels is architected around three dedicated, interconnected spaces within a single unified web application:

| Space | Target Audience | Primary Focus |
| :--- | :--- | :--- |
| **Support Space** | People experiencing bullying, rejection, or exclusion | Coping strategies, boundary setting, self-advocacy guides, Nigerian support directory, and **enforced privacy by default**. |
| **Allies' Space** | People who want to support others | Active listening, safe bystander intervention, de-escalation, and real-world scenario practice. |
| **Learning & Change Space** | Anyone seeking growth & perspective | Deconstructing stereotypes, cognitive bias exploration, and reflective thought exercises. |

---

## 🔒 Safety & Boundary Commitments

- **Privacy by Default:** Membership in the Support Space is confidential and never publicly displayed.
- **Permanent Direct Messaging Prohibition:** Private 1-on-1 member-to-member direct messaging is permanently excluded from the platform across all releases to protect vulnerable users from harassment, grooming, or secondary trauma.
- **Open Public Access:** Public visitors can access public articles and the support directory without registering.

---

## 📚 Central Documentation Suite

The complete architectural and operational blueprint is documented in the [`docs/`](./docs) directory:

1. 📖 **[Vision & Identity](./docs/vision.md)** — Project identity, problem statement, target audience, 3 spaces concept, design direction, and ethical commitments.
2. 🎯 **[Scope & Boundaries](./docs/scope.md)** — What we are and aren't building in Version 1, platform limitations, permanent exclusions, and change control.
3. 🏗️ **[System Architecture](./docs/architecture.md)** — Frontend/backend structure, REST API contracts, security hardening, and future extensibility.
4. 🗄️ **[Database Design](./docs/database-design.md)** — Data dictionary, entity-relationship models, privacy design, and authoritative Prisma schema.
5. 📋 **[Implementation Plan & Tracker](./docs/implementation-plan.md)** — 9-phase sequential roadmap, task checklists, and live development tracker.
6. 🚀 **[Developer Onboarding & Quick-Start](./docs/onboarding.md)** — Step-by-step local setup, environment configuration, and verification guide.

---

## 🛠️ Technology Stack & Structure

- **Frontend (`client/`):** React (v18+), Vite, Tailwind CSS, Lucide React
- **Backend (`server/`):** Node.js (LTS), Express.js, Zod
- **Database & ORM:** MySQL 8.0+, Prisma ORM
- **Documentation (`docs/`):** Authoritative project blueprints and trackers
- **Authentication:** Token-based session management, secure HTTP-only cookies, Argon2/Bcrypt hashing

---

## 🚦 Project Status

- **Phase 0 (Core Planning & Documentation):** ✅ **COMPLETED**
- **Phase 1 (Project Foundation & Architecture):** ⏳ **READY TO START**
