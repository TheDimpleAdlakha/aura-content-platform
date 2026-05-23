# AURA // Premium Full-Stack Blog & Content Platform

A high-end, responsive Blog and Content Platform built with a **React (Vite modern SPA) Frontend** and an **Enterprise-grade Java Spring Boot REST API Backend**.

---

## 🎨 Premium Visual Experience

Aura is crafted with a state-of-the-art visual aesthetic designed to wow users at first glance:
* **Organic Dark Theme**: Tailored HSL color coordinates (`hsl(224, 71%, 4%)`) paired with custom translucent panel styling.
* **Futuristic Glassmorphism**: Dense blur panels (`backdrop-filter: blur(16px)`) with gradient light-refracting borders and glowing backdrops.
* **Fluid Micro-Animations**: Smooth, hardware-accelerated transitions on clicks, hover scaling, scroll movements, and floating alerts.
* **Interactive Data Layouts**: Tailored inline SVG charts (views traffic distributions and category pie charts) that render analytics in real-time.
* **Markdown-Enabled Editor**: Creation form with a side-by-side live HTML visual rendering screen.

---

## ⚙️ Architecture & Directory Map

```
c:\Users\jC\Downloads\content\
├── README.md                           # This document (setup & guide)
├── package.json                        # Root helper script manager
│
├── frontend/                           # React SPA (Vite)
│   ├── index.html                      # HTML entrypoint (Outfit & Inter fonts)
│   ├── vite.config.js                  # Dev server on port 5173
│   └── src/
│       ├── config.js                   # API Client Toggle (Mock vs. Spring Boot)
│       ├── App.jsx                     # Layout Manager & View Router
│       ├── context/
│       │   └── BlogContext.jsx         # State & dual client API logic
│       ├── styles/
│       │   ├── variables.css           # CSS design system variable tokens
│       │   ├── global.css              # Reset, animations, and custom scrollbars
│       │   ├── glassmorphism.css       # Core glass class properties
│       │   └── components.css          # View layouts, editor, and charts styles
│       └── components/
│           ├── Navigation.jsx          # Floating navigation bar
│           ├── FeaturedPost.jsx        # Grand Hero showcased post
│           ├── BlogGrid.jsx            # Category filterable grids & search inputs
│           ├── BlogReader.jsx          # Typographically polished post viewer
│           ├── CommentSection.jsx      # Discussions container with letter-avatars
│           ├── BlogEditor.jsx          # Split-view markdown text compiler
│           ├── AnalyticsDashboard.jsx  # SVG dashboards & table manager
│           └── Toast.jsx               # Floating success/error feedback alerts
│
└── backend-spring-boot/                # Spring Boot REST API
    ├── pom.xml                         # Maven project dependencies
    └── src/main/
        ├── java/com/blog/platform/
        │   ├── BlogPlatformApplication.java # Spring Boot entry bootstrap
        │   ├── model/                  # JPA Database Entities
        │   │   ├── BlogPost.java       # Blog schema (tags mapping, comments cascades)
        │   │   ├── Comment.java        # Discussion remarks schema
        │   │   └── Category.java       # Categories Enum (TECH, DESIGN, LIFESTYLE)
        │   ├── repository/             # JPA Query Interfaces
        │   │   ├── BlogPostRepository.java
        │   │   └── CommentRepository.java
        │   ├── service/                # Business & Seeding Logic
        │   │   ├── BlogService.java    # Seeds H2, increments traffic views
        │   │   └── CommentService.java # Processes comment upvotes
        │   ├── dto/                    # Decoupled Data Transfer Objects
        │   │   ├── BlogPostDTO.java
        │   │   ├── CommentDTO.java
        │   │   └── DashboardStatsDTO.java
        │   └── exception/              # Structured Rest Exception Mappers
        │       ├── ResourceNotFoundException.java
        │       └── GlobalExceptionHandler.java
        └── resources/
            └── application.properties  # Database, console routes, logging & CORS
```

---

## 🚀 Setting Up & Running the Platform

To make your experience seamless, the platform is designed with a **dual-mode API client layer**. 

You can run the React frontend **instantly** without any Java setup because it operates with a pre-configured, persistent LocalStorage layer. When you are ready, you can compile and boot the Java backend in your IDE and toggle the API switch.

### Phase 1: Booting the React Frontend SPA (Instant Execution)

1. Open your terminal at the root workspace: `c:\Users\jC\Downloads\content`.
2. Install dependencies:
   ```bash
   npm run install:frontend
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev:frontend
   ```
4. Open **`http://localhost:5173`** in your browser!
   * *Out-of-the-box, the app runs client-side. You can write blogs, delete them, upvote comments, save drafts, and view interactive SVG charts. Everything will persist in your browser's LocalStorage!*

---

### Phase 2: Running the Java Spring Boot Backend

The backend is built as a standard Maven project, which compiles and runs instantly on H2 in-memory tables (no database installation required!).

#### Method A: Using an IDE (Recommended)
1. Launch **IntelliJ IDEA** or **Eclipse**.
2. Select **Open** or **Import**, and choose the **`backend-spring-boot`** directory.
3. The IDE will read the `pom.xml` and automatically download all Maven dependencies.
4. Locate `BlogPlatformApplication.java` inside `src/main/java/com/blog/platform/` and click the **Run** button!

#### Method B: Command Line (if Maven and Java are in your PATH)
1. Navigate into the backend directory: `cd backend-spring-boot`
2. Compile and run:
   ```bash
   mvn spring-boot:run
   ```

*Once running:*
* The server boots up on **`http://localhost:8080`**.
* The REST endpoints become active (CORS permissions are pre-configured to receive connections from React's default port `5173`).
* You can access the H2 Web Database console at **`http://localhost:8080/h2-console`** (JDBC URL: `jdbc:h2:mem:blogdb`, Username: `sa`, Password: leave blank) to view your tables!
* The database is pre-seeded on startup with the default creative articles.

---

### Phase 3: Linking the React SPA to your Java API

Once your Spring Boot backend is active, connecting them is a simple one-character toggle:

1. Open the file **`frontend/src/config.js`** in your editor.
2. Change **`USE_MOCK_API: true`** to **`USE_MOCK_API: false`**:
   ```javascript
   export const CONFIG = {
     USE_MOCK_API: false, // Now fetching from your live Spring Boot server!
     API_BASE_URL: 'http://localhost:8080/api'
   };
   ```
3. Refresh your browser at `http://localhost:5173`. 
   * *The React frontend will now automatically fetch, publish, and delete stories directly on your live Java Spring Boot API, storing them in your database!*
