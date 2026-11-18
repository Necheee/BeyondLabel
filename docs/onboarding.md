# Beyond Labels — Developer Onboarding & Quick-Start Guide

**Document Status:** Official Developer Reference  
**Parent Suite:** [vision.md](./vision.md) | [scope.md](./scope.md) | [architecture.md](./architecture.md) | [database-design.md](./database-design.md) | [implementation-plan.md](./implementation-plan.md)  

---

## 1. Welcome to Beyond Labels

Welcome to the **Beyond Labels** development team! 

Beyond Labels is an inclusive educational and support platform designed to address bullying, rejection, discrimination, harmful stereotypes, social exclusion, and the negative consequences of reductive labelling.

The platform is structured into **Three Core Spaces**:
- **Support Space:** A private, compassionate sanctuary for coping guidance, boundaries education, and verified Nigerian support resources (enforced **strict privacy by default**).
- **Allies' Space:** Practical frameworks, de-escalation guides, and scenario-based decision making for constructive bystander intervention.
- **Learning & Change Space:** An engaging, thought-provoking space to deconstruct stereotypes, examine cognitive bias, and foster empathy without shaming.

---

## 2. Project Architecture at a Glance

The project is structured as a decoupled full-stack web application:

```
BeyondLabel/
├── client/              # Frontend Application (React 18+, Vite, Tailwind CSS, Lucide Icons)
├── server/              # Backend REST API (Node.js, Express.js, Prisma ORM, MySQL)
├── docs/                # Central Architectural Specifications & Blueprints
│   ├── vision.md        # Identity, purpose & core space definitions
│   ├── scope.md         # V1 feature boundaries, exclusions & limitations
│   ├── architecture.md  # System layers, REST contracts & security
│   ├── database-design.md # Entity data dictionary & Prisma schema
│   ├── implementation-plan.md # 9-phase progress tracker
│   └── onboarding.md    # Developer setup guide (this document)
├── README.md            # Repository overview & quick links
└── .gitignore           # Global git ignore configuration
```

---

## 3. Prerequisites & System Requirements

Before running the project, ensure you have the following installed on your machine:

| Requirement | Minimum Version | Recommended Tool / Distribution |
| :--- | :--- | :--- |
| **Node.js** | v18.0.0+ | [nodejs.org](https://nodejs.org/) (Active LTS or v20+) |
| **Package Manager** | npm v9.0+ | Bundled with Node.js |
| **Database** | MySQL v8.0+ | [XAMPP](https://www.apachefriends.org/) (Apache + MySQL), MySQL Community Server, or Docker |
| **Version Control** | Git 2.30+ | [git-scm.com](https://git-scm.com/) |
| **Web Browser** | Latest modern | Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari |

---

## 4. Step-by-Step Setup Guide

### Step 1: Clone the Repository
```bash
git clone https://github.com/Necheee/BeyondLabel.git
cd BeyondLabel
```

---

### Step 2: Server Setup & Configuration

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Copy `.env.example` to create your local `.env` file:
     ```bash
     # On Windows (PowerShell)
     Copy-Item .env.example .env

     # On macOS/Linux
     cp .env.example .env
     ```
   - Verify the `.env` settings:
     ```env
     PORT=5000
     NODE_ENV=development
     DATABASE_URL="mysql://root:@localhost:3306/beyond_labels"
     JWT_SECRET="beyond-labels-dev-super-secret-jwt-key-replace-in-production"
     JWT_EXPIRES_IN="7d"
     CLIENT_URL="http://localhost:5173"
     ```

4. **Start your MySQL Database:**
   - **Using XAMPP:** Open the **XAMPP Control Panel** and click **Start** next to **MySQL**.
   - **Using MySQL Service:** Ensure your local MySQL service is running on port `3306`.
   - **Create the database (optional):** Open phpMyAdmin (`http://localhost/phpmyadmin`) or your MySQL client and create a database named `beyond_labels` (with collation `utf8mb4_unicode_ci`).

5. **Generate the Prisma Client:**
   ```bash
   npx prisma generate
   ```

6. **Push the database schema (optional during setup):**
   ```bash
   npx prisma db push
   ```

7. **Start the Backend API Server:**
   ```bash
   npm run dev
   ```
   *The server will start at:* **`http://localhost:5000`**  
   *Verify by visiting:* **`http://localhost:5000/api/health`** in your browser.

---

### Step 3: Client (Frontend) Setup

1. **Open a new terminal window and navigate to the client folder:**
   ```bash
   cd BeyondLabel/client
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Start the Frontend Vite Development Server:**
   ```bash
   npm run dev
   ```
   *The client will start at:* **`http://localhost:5173`**

---

## 5. Viewing and Interacting With the Application

Once both servers are running:

1. Open your web browser and navigate to:
   👉 **[http://localhost:5173](http://localhost:5173)**

2. **What You Can See & Test Right Now (Phase 2):**
   - **Emergency Crisis Banner:** Persistent top banner with direct click-to-call link for Nigeria Emergency (112) and expandable local crisis hotlines.
   - **Global Responsive Navbar:** Brand identity, space dropdown links, directory shortcut, and authentication triggers.
   - **Three Core Spaces Overview:** Cards introducing Support Space, Allies' Space, and Learning & Change Space with their distinct color tokens.
   - **Interactive UI Design System Gallery:**
     - **Buttons:** Test all 8 space variants (`primary`, `secondary`, `outline`, `ghost`, `danger`, `support`, `allies`, `learning`), loading spinners, and icon slots.
     - **Badges:** Space badges, dot indicator badges, and status pills.
     - **Form Controls:** Text inputs with labels, icon prefixes, validation errors, and character-counted textareas.
     - **Contextual Alerts:** Dismissible info, success, warning, and error banners.
     - **Interactive Modal Dialog:** Click *"Open Preview Modal"* or *"Sign In"* / *"Get Started"* in the navbar to test accessible WAI-ARIA dialogs with backdrop blur and escape key closure.
     - **Toast Notifications:** Click *"Trigger Toast"* to test ephemeral slide-up alerts.
     - **Live Backend Diagnostic:** Click *"Ping Server"* on the dark diagnostic widget to verify active communication between the client and Express backend on `/api/health`.
   - **Responsive Mobile Drawer:** Resize your browser to mobile width and click the hamburger menu to test the slide-out navigation.

---

## 6. Common Development Commands

### Server Commands (`/server`)
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts server in watch mode via `nodemon` on `http://localhost:5000` |
| `npm start` | Starts server in production mode using `node src/server.js` |
| `npx prisma generate` | Regenerates the Prisma Client after schema edits |
| `npx prisma db push` | Pushes schema changes directly to the MySQL database |
| `npx prisma studio` | Opens Prisma Studio (web GUI database browser) on `http://localhost:5555` |

### Client Commands (`/client`)
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite local dev server with HMR on `http://localhost:5173` |
| `npm run build` | Compiles production assets into `client/dist/` |
| `npm run preview` | Previews the compiled production build locally |

---

## 7. Troubleshooting & Frequently Asked Questions

### Q1: "File npm.ps1 cannot be loaded because running scripts is disabled on this system"
* **Cause:** Windows PowerShell ExecutionPolicy restriction.
* **Fix:** Use `npm.cmd` instead of `npm`, or run commands in standard Command Prompt (`cmd.exe`), or run:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

### Q2: Port 5000 or Port 5173 is already in use
* **Server Port 5000:** Change `PORT=5001` in `server/.env`.
* **Client Port 5173:** Vite will automatically suggest the next available port (e.g. `5174`). Update `proxy` in `client/vite.config.js` if the server port changes.

### Q3: Backend healthcheck shows "Backend offline" on the client
* **Check:** Ensure the server is actively running (`cd server; npm run dev`).
* **Check:** Verify that `http://localhost:5000/api/health` opens in a browser tab.
* **Check:** If using XAMPP, make sure MySQL is started and running on port 3306.

### Q4: Database connection failed in Prisma
* **Check:** Ensure MySQL is started in XAMPP.
* **Check:** If your root user has a password, update `DATABASE_URL` in `server/.env`:
  ```env
  DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/beyond_labels"
  ```

---

## 8. Coding Standards & Ground Rules

1. **Strict Privacy First:** Support Space membership is confidential. Never expose space membership in public user serialization.
2. **Permanent Direct-Messaging Ban:** Private 1-on-1 member-to-member messaging is permanently excluded from all releases.
3. **Keep Design System Consistent:** When building new views, use the atomic components from `client/src/components/common/` (`Button`, `Card`, `Badge`, `Input`, `Alert`, `Modal`).
4. **Follow the Roadmap:** Work sequentially according to the phases defined in [implementation-plan.md](./implementation-plan.md).

Happy building! 🚀
