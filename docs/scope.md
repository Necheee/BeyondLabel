# Beyond Labels — Scope & Boundaries Specification

**Document Status:** Approved Central Reference  
**Parent Document:** [vision.md](./vision.md)  
**Related Documents:** [architecture.md](./architecture.md) | [database-design.md](./database-design.md) | [implementation-plan.md](./implementation-plan.md)  

---

## 1. Document Purpose & Scope Governance

This document establishes the authoritative boundaries of **what Beyond Labels is and is not building** for Version 1.0 (V1). Its primary objective is to prevent scope creep, ensure predictable delivery, protect user safety and privacy, and provide clear decision-making criteria for any proposed feature or technical component.

### 1.1 Scope Enforcement Principles
1. **Zero Unapproved Additions:** Features not explicitly enumerated in the "Included in Version 1" section are out of scope.
2. **Strict Future Release Isolation:** Features earmarked for Version 2 or beyond must not be prototyped or partially implemented in Version 1.
3. **No Unilateral De-scoping:** Core features agreed for Version 1 (all three spaces, interactive activities, Nigerian directory, accounts, memberships, and administration) cannot be deferred or dropped without formal stakeholder consensus.
4. **Permanent Invalidation:** Features marked as "Permanently Excluded" are incompatible with the platform's ethical mission and must never be built in any release.

---

## 2. Version 1 — Included Functionality (What We Are Building)

Version 1 is a functional, complete, and robust release. It is organized into eight primary operational domains:

```
+-----------------------------------------------------------------------------------+
|                           VERSION 1 SCOPE OVERVIEW                                |
+-----------------------------------------------------------------------------------+
|  1. Public Website & Navigation Hub                                               |
|  2. Three Core Spaces (Support, Allies, Learning & Change)                        |
|  3. Educational Content System (Articles, Guides, Categories, CMS)               |
|  4. Interactive Learning Engine (Scenarios, Decisions, Explanations)              |
|  5. Nigerian Support Directory (Verified Resources, Filtering, Detail Views)     |
|  6. User Accounts & Identity (Register, Verify Email, Login, Reset, Dashboard)   |
|  7. Multi-Space Membership System (Independent, Private, Join/Leave)              |
|  8. Administration & Governance Portal (Content, Activities, Resources, Users)    |
+-----------------------------------------------------------------------------------+
```

### 2.1 Public Website & Navigation Hub
- **Homepage:** Immersive welcome experience articulating the platform's purpose, introducing the three core spaces, featuring selected educational articles, and presenting rapid pathways to emergency support.
- **About & Mission Page:** Comprehensive presentation of the platform philosophy, ethical principles, problem statement, and organizational commitments.
- **Global Header & Navigation:** Responsive desktop navigation bar and mobile drawer providing clean access to all spaces, directory, public content, and authentication triggers.
- **Global Footer:** Informational links, Terms of Service, Privacy Policy, Concern Reporting trigger, and emergency crisis disclaimer.
- **Space Introductions:** Dedicated overview pages for each of the three spaces explaining their unique focus and offerings to visitors before they register or join.

### 2.2 The Three Core Spaces (All Mandatory in V1)
All three spaces must be launched together in Version 1 with distinct identities and curated content:

1. **Support Space:**
   - Designed for individuals experiencing bullying, rejection, discrimination, or social exclusion.
   - Coping strategies, boundary setting, self-advocacy guides, and emotional grounding materials.
   - Embedded access to the Nigerian Support Directory.
   - Non-judgmental, calming environment with zero disclosure pressure.
   - **Enforced Privacy:** Absolute privacy of membership status across the platform.

2. **Allies' Space:**
   - Designed for individuals seeking practical tools to support others and dismantle bias.
   - Active listening guides, safe bystander intervention protocols, and de-escalation techniques.
   - Pragmatic breakdowns distinguishing helpful vs. dismissive reactions.
   - Scenario-driven interactive case studies.

3. **Learning and Change Space:**
   - Designed for anyone interested in intellectual and emotional growth.
   - Deconstructive educational pieces on the origin and impact of social labels and stereotypes.
   - Explorations of cognitive bias, social conditioning, and systemic prejudice.
   - Reflective thought experiments and open-ended exploratory activities.

### 2.3 Educational Content System
- **Rich Article Reader:** Formatted text, callouts, key takeaways, and estimated reading time.
- **Practical Action Guides:** Action-oriented checklists and step-by-step navigational aids.
- **Categorization & Tagging:** Organized by Space, topic, and difficulty/emotional depth.
- **Search & Filter:** Keyword search and faceted filtering within and across spaces.
- **Administrative CMS:** Full editorial capabilities (Create, Read, Update, Archive, Publish) for articles and guides without code deployments.

### 2.4 Interactive Learning Engine
- **Scenario-Based Decision Modules:** Multi-step situational simulations where users evaluate real-world dilemmas.
- **Contextual Feedback & Explanations:** Explanations for *why* specific choices are supportive, dismissive, escalating, or constructive.
- **Reflection Modules:** Structured, guided self-inquiry prompts.
- **Non-Competitive Architecture:** Zero leaderboards, zero competitive point systems, zero public scores, and zero failure shaming.
- **Admin Activity Builder:** Administrative management of questions, options, and explanatory feedback payloads.

### 2.5 Support Resources Directory (Nigeria Focus)
- **Vetted Directory:** Curated database of verified Nigerian organizations, mental health clinics, legal aid centers, GBV shelters, and emergency hotlines.
- **Faceted Discovery:** Filtering by issue category, service delivery mode (hotline, walk-in clinic, virtual), geographic location (State/City), and fee structure (free, subsidized).
- **Organization Profile Cards & Views:** Verified contact numbers, physical addresses, operational hours, intake processes, emergency badges, and official links.
- **Emergency Hotline Callout:** Persistent, rapid-access emergency banner for immediate crisis assistance.
- **Admin Resource CRUD:** Back-office tools to add, verify, update, and deactivate directory entries.

### 2.6 User Accounts & Authentication
- **Secure Registration:** Email, password hashing (bcrypt/argon2), and optional display name.
- **Mandatory Email Verification:** Transactional verification token flow to validate ownership and mitigate automated bot spam.
- **Secure Login & Session Management:** Token-based session authentication with secure HTTP-only cookies and clean logout.
- **Account Self-Service:** Password change, password reset flow, and account deactivation/deletion requests.
- **Member Dashboard:** Private hub displaying joined spaces, bookmarked articles, and recent interactive activity history.

### 2.7 Multi-Space Membership Engine
- **Independent Many-to-Many Membership:** Users can join 1, 2, or all 3 spaces simultaneously with independent records.
- **Autonomy:** Frictionless joining and leaving of any space at any time via the Member Dashboard.
- **Zero Justification:** No mandatory intake questionnaires or disclosures required to join a space.
- **Privacy-by-Design:** Space memberships are private. No public profiles, member directories, or serialized membership badges visible to other users.

### 2.8 Administration & Platform Governance
- **Role-Based Access Control (RBAC):** Strict separation between Member and Administrator roles.
- **Admin Dashboard:** High-level platform health metrics (total verified users, content counts, active directory listings, reported concerns).
- **User Account Governance:** Administrative listing, search, status inspection, suspension, and deactivation for terms-of-service violations.
- **Concern & Feedback Reporting System:** Secure reporting inbox for users to flag content errors, directory updates, or platform issues.

---

## 3. Platform Limitations & Boundaries in Version 1

To guarantee operational feasibility and high quality, Version 1 operates under the following explicit constraints:

| Dimension | Version 1 Boundary | Rationale |
| :--- | :--- | :--- |
| **Target Age** | Adults aged 18 and older | Safeguarding protocols and legal consent frameworks are tailored to adult users in V1. Minor safeguarding requires separate legal and operational frameworks. |
| **Geographic Scope (Directory)** | Nigeria | High-quality vetting requires local verification. Directory architecture will support global expansion later. |
| **Language** | English | English is the primary administrative and lingua-franca language for the initial target user base. |
| **Platform Target** | Responsive Web (Mobile, Tablet, Desktop) | Maximum accessibility across all devices via standard modern browsers without app store distribution barriers. |
| **Data Collection** | Minimal Viable Personal Data | Minimizing stored personal data directly reduces safeguarding risks and data breach exposure. |

---

## 4. Excluded Features (What We Are NOT Building in V1)

The following features are **explicitly excluded** from the Version 1 scope. Contributors and agents must not build or lay prototype code for these items:

1. **No Open Member Forums:** No public discussion boards, comment sections, or unmoderated community bulletin boards.
2. **No User-Generated Blog Posts:** Members cannot publish self-authored articles or public posts.
3. **No Member-to-Member Direct Messaging:** No 1-on-1 private messaging, chat rooms, or contact forms between members (see Permanent Exclusion below).
4. **No Public Member Profiles:** No searchable user directories, public profile pages, follower systems, or activity feeds.
5. **No Gamified Leaderboards:** No competitive points, badges, rankings, or public achievement metrics.
6. **No Automated AI Chatbots:** No unvetted, generative conversational bots posing as crisis counselors or therapists.
7. **No Native Mobile Apps (iOS/Android):** Version 1 is delivered exclusively as a responsive web application.
8. **No Payment Processing or Subscriptions:** The platform in Version 1 is completely free to access and use; no billing engines or payment gateways.

---

## 5. Permanent Platform Exclusion: Direct Member Messaging

> ### ⛔ PERMANENT ARCHITECTURAL PROHIBITION
> **Private member-to-member direct messaging (DM / 1-on-1 chat) is PERMANENTLY EXCLUDED from the Beyond Labels platform across all versions (V1, V2, and all future releases).**

### Justification:
- **Vulnerability Protection:** Users visiting the Support Space are coping with bullying, trauma, rejection, and marginalization. Private messaging channels present unmanageable risks of predatory grooming, emotional exploitation, harassment, secondary trauma, and boundary violations.
- **Safeguarding Liability:** Meaningful safeguarding of private peer-to-peer chat requires 24/7 intrusive surveillance or extensive human moderation teams that conflict with user privacy and the platform's operational model.
- **Mission Focus:** Beyond Labels is an educational and supportive empowerment platform, not an unregulated dating or social networking site.

---

## 6. Version 2+ Scope Roadmap (Deferred Capabilities)

The following capabilities are recognized as valuable long-term opportunities, but are strictly deferred to **Version 2 or subsequent phases** following a dedicated safeguarding assessment:

```
+-------------------------------------------------------------------------+
|                       VERSION 2+ CANDIDATE ROADMAP                      |
+-------------------------------------------------------------------------+
|                                                                         |
|  1. Moderated Group Cohorts & Workshops (Synchronous / Facilitated)     |
|  2. Curated Member Contributions (Strictly Pre-Screened Editorial Flow) |
|  3. Geographic Directory Expansion (Pan-African & Global Locales)       |
|  4. Advanced Rich Media (Guided Audio Reflection, Illustrated Stories)  |
|  5. Advanced Safeguarding Tools (Automated Audit Trails, Flag Queues)   |
|  6. Multilingual Content Localizations                                  |
|                                                                         |
+-------------------------------------------------------------------------+
```

1. **Moderated Group Cohorts:** Structured, facilitator-led small group reflection sessions with active moderation and predetermined schedules.
2. **Curated Member Contributions:** A formal submission pipeline where members can submit anonymous personal reflections or art, which must pass editorial and safeguarding review before publication.
3. **Regional Directory Expansion:** Expanding the verified support directory to other African countries and international jurisdictions using the pre-structured geographic schema.
4. **Interactive Multimedia Modules:** Audio-guided mindfulness exercises, episodic video masterclasses, and graphic-novel style narrative walkthroughs.
5. **Multilingual Localizations:** Translating core articles and guides into major local languages (e.g., Yoruba, Igbo, Hausa, Pidgin).

---

## 7. Scope Creep Defense & Change Control

To ensure that the development team and AI agents adhere strictly to this blueprint, the following change-control protocol is enforced:

1. **The Vision Check:** Any proposed change must be evaluated against Section 13 of [vision.md](./vision.md).
2. **The "Out of Scope" Default:** If an agent or contributor is asked to implement a feature not listed in Section 2 of this document, they must identify it as an out-of-scope addition and pause for confirmation before proceeding.
3. **No Speculative Foundations:** Do not build database tables, API routes, or UI placeholders for V2 items under the guise of "getting ready early." Follow the principle: *Prepare data models through clean normalization; build functionality only for V1.*

---

*End of Scope Specification — Beyond Labels Version 1.0*
