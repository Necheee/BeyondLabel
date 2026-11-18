# Beyond Labels — Database Design & Schema Specification

**Document Status:** Approved Central Reference  
**Parent Document:** [vision.md](./vision.md)  
**Related Documents:** [scope.md](./scope.md) | [architecture.md](./architecture.md) | [implementation-plan.md](./implementation-plan.md)  

---

## 1. Overview & Data Design Principles

The Beyond Labels database schema is designed to be **secure, privacy-centric, normalized, maintainable, and extensible**. It powers the application using **MySQL 8.0+** managed through **Prisma ORM**.

### Core Data Principles
1. **Data Minimization:** We collect only what is strictly necessary for identity, session integrity, and content organization. We do not store sensitive personal trauma histories, psychiatric data, or real-world identity verifications.
2. **Confidentiality of Space Membership:** Memberships—particularly within the Support Space—are modeled independently and isolated from general public queries to prevent accidental leakage.
3. **Referential Integrity:** Enforce data validity using explicit foreign keys, cascading deletions where appropriate, and unique constraints on identifiers.
4. **International UTF-8 Support:** Configured for `utf8mb4` character encoding to guarantee seamless support for international characters, diverse names, and emojis across all text columns.
5. **Future-Ready Schema:** Incorporate geographic categorization (`countryCode`, `stateRegion`) and extensible activity definitions without creating dead tables or speculative complexity.

---

## 2. Entity-Relationship Overview

```
                      +-------------------+
                      |       User        |
                      +---------+---------+
                                | 1
        +-----------------------+-----------------------+
        | 1                     | 1                     | 1..*
+-------v-------+       +-------v-------+       +-------v---------------+
| EmailVerify   |       | PasswordReset |       | UserSpaceMembership   |
| Token         |       | Token         |       +-------+---------------+
+---------------+       +---------------+               | *
                                                        |
                                                +-------v-------+
                                                |     Space     |
                                                +-------+-------+
                                                        | 1
                        +-------------------------------+-------------------------------+
                        | 1..*                                                          | 1..*
                +-------v-------+                                               +-------v-------+
                |   Category    |                                               |   Activity    |
                +-------+-------+                                               +-------+-------+
                        | 1                                                             | 1
                +-------v-------+                                               +-------v-------+
                |    Article    |<--[ArticleTag]--> Tag                         |ActivityQuest. |
                +---------------+                                               +-------+-------+
                                                                                        | 1
+--------------------+                                                          +-------v-------+
|  ResourceCategory  |                                                          |ActivityOption |
+---------+----------+                                                          +---------------+
          | 1
+---------v----------+
|  SupportResource   |                          +-------------------+
+--------------------+                          |   ConcernReport   |
                                                +-------------------+
```

---

## 3. Data Dictionary & Entity Definitions

### 3.1 Identity & Authentication

#### `User`
Stores account credentials, status, and system roles.
- `id` (String, UUID/CUID, Primary Key)
- `email` (String, Unique, Indexed)
- `passwordHash` (String, Secure hash via Argon2 or Bcrypt)
- `displayName` (String, Optional pseudonym or nickname)
- `role` (Enum: `MEMBER`, `ADMIN` — defaults to `MEMBER`)
- `status` (Enum: `ACTIVE`, `SUSPENDED`, `DEACTIVATED` — defaults to `ACTIVE`)
- `isEmailVerified` (Boolean, defaults to `false`)
- `createdAt` (DateTime, auto-now)
- `updatedAt` (DateTime, auto-update)

#### `EmailVerificationToken`
Manages one-time tokens for account email verification.
- `id` (String, Primary Key)
- `userId` (String, Foreign Key -> `User.id`, Cascade Delete)
- `token` (String, Unique, Indexed)
- `expiresAt` (DateTime)
- `createdAt` (DateTime)

#### `PasswordResetToken`
Manages secure tokens for password recovery workflows.
- `id` (String, Primary Key)
- `userId` (String, Foreign Key -> `User.id`, Cascade Delete)
- `token` (String, Unique, Indexed)
- `expiresAt` (DateTime)
- `createdAt` (DateTime)

---

### 3.2 Spaces & Memberships

#### `Space`
Represents the three core platform spaces (Support, Allies, Learning & Change).
- `id` (String, Primary Key)
- `slug` (String, Unique: `'support'`, `'allies'`, `'learning-and-change'`)
- `name` (String: e.g., "Support Space")
- `tagline` (String, Short descriptive subtitle)
- `description` (Text, Comprehensive space overview)
- `orderIndex` (Int, Display sort order)
- `isActive` (Boolean, defaults to `true`)
- `createdAt`, `updatedAt` (DateTime)

#### `UserSpaceMembership`
Models the many-to-many relationship allowing users to join multiple spaces independently.
- `id` (String, Primary Key)
- `userId` (String, Foreign Key -> `User.id`, Cascade Delete)
- `spaceId` (String, Foreign Key -> `Space.id`, Cascade Delete)
- `joinedAt` (DateTime, auto-now)
- `isActive` (Boolean, defaults to `true`)
- *Constraints:* Unique constraint on `[userId, spaceId]` ensuring a user has only one membership record per space.

---

### 3.3 Educational Content System

#### `Category`
Organizes educational content within a specific space.
- `id` (String, Primary Key)
- `spaceId` (String, Foreign Key -> `Space.id`, Cascade Delete)
- `name` (String, e.g., "Boundary Setting", "Bystander Intervention")
- `slug` (String)
- `description` (Text, Optional)
- `orderIndex` (Int, Display ordering)
- *Constraints:* Unique constraint on `[spaceId, slug]`.

#### `Article`
Stores educational articles, situational guides, and self-help material.
- `id` (String, Primary Key)
- `spaceId` (String, Foreign Key -> `Space.id`, Restrict Delete)
- `categoryId` (String, Foreign Key -> `Category.id`, Restrict Delete)
- `slug` (String, Unique, Indexed)
- `title` (String)
- `summary` (Text, Brief abstract for cards and SEO)
- `content` (MediumText, Full Markdown or rich text payload)
- `contentType` (Enum: `ARTICLE`, `PRACTICAL_GUIDE`)
- `readTimeMinutes` (Int, Estimated reading duration)
- `isFeatured` (Boolean, defaults to `false`)
- `isPublished` (Boolean, defaults to `false`, Indexed)
- `publishedAt` (DateTime, Nullable)
- `createdAt`, `updatedAt` (DateTime)

#### `Tag` & `ArticleTag`
Facilitates cross-cutting discovery across themes (e.g., "workplace", "family", "mental-health").
- `Tag`: `id`, `name`, `slug` (Unique).
- `ArticleTag`: `articleId`, `tagId` (Composite Primary Key).

---

### 3.4 Interactive Learning Engine

#### `Activity`
Represents an interactive scenario, decision dilemma, or reflection exercise.
- `id` (String, Primary Key)
- `spaceId` (String, Foreign Key -> `Space.id`, Restrict Delete)
- `slug` (String, Unique, Indexed)
- `title` (String)
- `description` (Text)
- `activityType` (Enum: `SCENARIO`, `DECISION_PRACTICE`, `REFLECTION`)
- `estimatedMinutes` (Int)
- `isPublished` (Boolean, defaults to `false`)
- `createdAt`, `updatedAt` (DateTime)

#### `ActivityQuestion`
An individual step, scenario dilemma, or reflective prompt within an activity.
- `id` (String, Primary Key)
- `activityId` (String, Foreign Key -> `Activity.id`, Cascade Delete)
- `prompt` (Text, The central dilemma or question)
- `contextNarrative` (Text, Optional scenario backstory or narrative setup)
- `orderIndex` (Int, Step ordering)

#### `ActivityOption`
An action choice available to the user for a question, paired with deep explanatory feedback.
- `id` (String, Primary Key)
- `questionId` (String, Foreign Key -> `ActivityQuestion.id`, Cascade Delete)
- `optionText` (Text, The choice presented to the user)
- `feedbackExplanation` (Text, Detailed explanation of the consequences and reasons behind this choice)
- `effectType` (Enum: `SUPPORTIVE`, `DISMISSIVE`, `HARMFUL`, `INAPPROPRIATE`, `NEUTRAL`)
- `orderIndex` (Int, Display order)

#### `UserActivityProgress`
Privately tracks a member's completion of activities for their personal dashboard.
- `id` (String, Primary Key)
- `userId` (String, Foreign Key -> `User.id`, Cascade Delete)
- `activityId` (String, Foreign Key -> `Activity.id`, Cascade Delete)
- `isCompleted` (Boolean, defaults to `false`)
- `completedAt` (DateTime, Nullable)
- *Constraints:* Unique constraint on `[userId, activityId]`.

---

### 3.5 Support Resources Directory (Nigeria Focus)

#### `ResourceCategory`
Classifies support providers (e.g., "Mental Health & Counseling", "Legal Aid", "GBV Support", "Crisis Helplines").
- `id` (String, Primary Key)
- `name` (String)
- `slug` (String, Unique)
- `description` (Text, Optional)
- `orderIndex` (Int)

#### `SupportResource`
Verified organization or service entity.
- `id` (String, Primary Key)
- `categoryId` (String, Foreign Key -> `ResourceCategory.id`, Restrict Delete)
- `name` (String, Organization name)
- `slug` (String, Unique, Indexed)
- `description` (Text, Detailed service offering)
- `countryCode` (String, ISO-2, defaults to `'NG'`, Indexed)
- `stateRegion` (String, e.g., 'Lagos', 'Abuja FCT', 'Rivers', Indexed)
- `city` (String, e.g., 'Ikeja', 'Maitama')
- `address` (String, Optional physical address)
- `phone` (String, Primary contact number)
- `emergencyPhone` (String, Optional 24/7 crisis hotline)
- `email` (String, Optional contact email)
- `websiteUrl` (String, Optional official web portal)
- `operationalHours` (String, e.g., "Mon-Fri 8am-5pm", "24/7")
- `intakeProcedure` (Text, Instructions on how to access services)
- `isConfidential` (Boolean, defaults to `true`)
- `isFree` (Boolean, defaults to `true`)
- `isVerified` (Boolean, defaults to `false`, requires admin verification)
- `isActive` (Boolean, defaults to `true`, Indexed)
- `createdAt`, `updatedAt` (DateTime)

---

### 3.6 Safeguarding, Feedback & Concern Reporting

#### `ConcernReport`
Allows public visitors and members to submit alerts regarding content accuracy, safety issues, or directory corrections.
- `id` (String, Primary Key)
- `reporterEmail` (String, Optional for anonymous or authenticated reporting)
- `concernType` (Enum: `CONTENT_INACCURACY`, `DIRECTORY_OUTDATED`, `SAFETY_CONCERN`, `TECHNICAL_BUG`, `OTHER`)
- `targetType` (String, e.g., 'ARTICLE', 'RESOURCE', 'ACTIVITY', 'GENERAL')
- `targetId` (String, Optional identifier of the reported entity)
- `description` (Text, Detailed explanation of the issue)
- `status` (Enum: `PENDING`, `IN_REVIEW`, `RESOLVED`, `DISMISSED` — defaults to `PENDING`)
- `adminNotes` (Text, Internal moderation/resolution commentary)
- `createdAt`, `updatedAt` (DateTime)

---

## 4. Prisma Schema Reference (`schema.prisma`)

Below is the definitive Prisma ORM schema blueprint:

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  MEMBER
  ADMIN
}

enum UserStatus {
  ACTIVE
  SUSPENDED
  DEACTIVATED
}

enum ContentType {
  ARTICLE
  PRACTICAL_GUIDE
}

enum ActivityType {
  SCENARIO
  DECISION_PRACTICE
  REFLECTION
}

enum EffectType {
  SUPPORTIVE
  DISMISSIVE
  HARMFUL
  INAPPROPRIATE
  NEUTRAL
}

enum ConcernType {
  CONTENT_INACCURACY
  DIRECTORY_OUTDATED
  SAFETY_CONCERN
  TECHNICAL_BUG
  OTHER
}

enum ReportStatus {
  PENDING
  IN_REVIEW
  RESOLVED
  DISMISSED
}

model User {
  id               String                 @id @default(uuid())
  email            String                 @unique
  passwordHash     String
  displayName      String?
  role             Role                   @default(MEMBER)
  status           UserStatus             @default(ACTIVE)
  isEmailVerified  Boolean                @default(false)
  createdAt        DateTime               @default(now())
  updatedAt        DateTime               @updatedAt

  emailTokens      EmailVerificationToken[]
  passwordTokens   PasswordResetToken[]
  memberships      UserSpaceMembership[]
  activityProgress UserActivityProgress[]

  @@map("users")
}

model EmailVerificationToken {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("email_verification_tokens")
}

model PasswordResetToken {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("password_reset_tokens")
}

model Space {
  id          String                 @id @default(uuid())
  slug        String                 @unique
  name        String
  tagline     String
  description String                 @db.Text
  orderIndex  Int                    @default(0)
  isActive    Boolean                @default(true)
  createdAt   DateTime               @default(now())
  updatedAt   DateTime               @updatedAt

  memberships UserSpaceMembership[]
  categories  Category[]
  articles    Article[]
  activities  Activity[]

  @@map("spaces")
}

model UserSpaceMembership {
  id        String   @id @default(uuid())
  userId    String
  spaceId   String
  joinedAt  DateTime @default(now())
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  space     Space    @relation(fields: [spaceId], references: [id], onDelete: Cascade)

  @@unique([userId, spaceId])
  @@map("user_space_memberships")
}

model Category {
  id          String    @id @default(uuid())
  spaceId     String
  name        String
  slug        String
  description String?   @db.Text
  orderIndex  Int       @default(0)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  space       Space     @relation(fields: [spaceId], references: [id], onDelete: Cascade)
  articles    Article[]

  @@unique([spaceId, slug])
  @@map("categories")
}

model Article {
  id              String       @id @default(uuid())
  spaceId         String
  categoryId      String
  slug            String       @unique
  title           String
  summary         String       @db.Text
  content         String       @db.MediumText
  contentType     ContentType  @default(ARTICLE)
  readTimeMinutes Int          @default(5)
  isFeatured      Boolean      @default(false)
  isPublished     Boolean      @default(false)
  publishedAt     DateTime?
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt

  space           Space        @relation(fields: [spaceId], references: [id], onDelete: Restrict)
  category        Category     @relation(fields: [categoryId], references: [id], onDelete: Restrict)
  tags            ArticleTag[]

  @@index([spaceId, isPublished])
  @@map("articles")
}

model Tag {
  id        String       @id @default(uuid())
  name      String       @unique
  slug      String       @unique
  createdAt DateTime     @default(now())

  articles  ArticleTag[]

  @@map("tags")
}

model ArticleTag {
  articleId String
  tagId     String

  article   Article @relation(fields: [articleId], references: [id], onDelete: Cascade)
  tag       Tag     @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@id([articleId, tagId])
  @@map("article_tags")
}

model Activity {
  id               String                 @id @default(uuid())
  spaceId          String
  slug             String                 @unique
  title            String
  description      String                 @db.Text
  activityType     ActivityType           @default(SCENARIO)
  estimatedMinutes Int                    @default(10)
  isPublished      Boolean                @default(false)
  createdAt        DateTime               @default(now())
  updatedAt        DateTime               @updatedAt

  space            Space                  @relation(fields: [spaceId], references: [id], onDelete: Restrict)
  questions        ActivityQuestion[]
  userProgress     UserActivityProgress[]

  @@map("activities")
}

model ActivityQuestion {
  id               String           @id @default(uuid())
  activityId       String
  prompt           String           @db.Text
  contextNarrative String?          @db.Text
  orderIndex       Int              @default(0)
  createdAt        DateTime         @default(now())
  updatedAt        DateTime         @updatedAt

  activity         Activity         @relation(fields: [activityId], references: [id], onDelete: Cascade)
  options          ActivityOption[]

  @@map("activity_questions")
}

model ActivityOption {
  id                  String           @id @default(uuid())
  questionId          String
  optionText          String           @db.Text
  feedbackExplanation String           @db.Text
  effectType          EffectType       @default(NEUTRAL)
  orderIndex          Int              @default(0)

  question            ActivityQuestion @relation(fields: [questionId], references: [id], onDelete: Cascade)

  @@map("activity_options")
}

model UserActivityProgress {
  id          String    @id @default(uuid())
  userId      String
  activityId  String
  isCompleted Boolean   @default(false)
  completedAt DateTime?

  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  activity    Activity  @relation(fields: [activityId], references: [id], onDelete: Cascade)

  @@unique([userId, activityId])
  @@map("user_activity_progress")
}

model ResourceCategory {
  id          String            @id @default(uuid())
  name        String            @unique
  slug        String            @unique
  description String?           @db.Text
  orderIndex  Int               @default(0)

  resources   SupportResource[]

  @@map("resource_categories")
}

model SupportResource {
  id               String           @id @default(uuid())
  categoryId       String
  name             String
  slug             String           @unique
  description      String           @db.Text
  countryCode      String           @default("NG")
  stateRegion      String
  city             String
  address          String?
  phone            String
  emergencyPhone   String?
  email            String?
  websiteUrl       String?
  operationalHours String?
  intakeProcedure  String?          @db.Text
  isConfidential   Boolean          @default(true)
  isFree           Boolean          @default(true)
  isVerified       Boolean          @default(false)
  isActive         Boolean          @default(true)
  createdAt        DateTime         @default(now())
  updatedAt        DateTime         @updatedAt

  category         ResourceCategory @relation(fields: [categoryId], references: [id], onDelete: Restrict)

  @@index([countryCode, stateRegion, isActive])
  @@map("support_resources")
}

model ConcernReport {
  id            String       @id @default(uuid())
  reporterEmail String?
  concernType   ConcernType  @default(OTHER)
  targetType    String?
  targetId      String?
  description   String       @db.Text
  status        ReportStatus @default(PENDING)
  adminNotes    String?      @db.Text
  createdAt     DateTime     @default(now())
  updatedAt     DateTime     @updatedAt

  @@map("concern_reports")
}
```

---

*End of Database Design Specification — Beyond Labels Version 1.0*
