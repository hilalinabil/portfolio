# 📖 Portfolio Manual Maintenance & Synchronization Guide

This comprehensive guide explains step-by-step how to manually update, maintain, and synchronize your web portfolio (`index.html`, `script.js`, `style.css`) and project data (`skills/portfolio_projects_merged.json`, `skills/experience.json`) without relying on AI tools.

---

## 📁 Architectural Overview

Your portfolio relies on two primary data structures:
1. **Source of Truth Files (`skills/` directory)**:
   - `skills/portfolio_projects_merged.json`: Stores detailed JSON metadata for all 18+ projects.
   - `skills/experience.json`: Stores career and internship history.
2. **Frontend Engine (`script.js`)**:
   - `skillsData`: Global list of 35+ skills rendered in the Skills section.
   - `portfolioData`: Central bilingual (`en` and `fr`) object containing profile stats, projects, experiences, education, and certifications.
   - `categoryTranslations`: Maps skill category identifiers (`backend`, `observability`, `security`, `architecture`, `ai`, etc.) to human-readable labels.
   - `translations`: Stores bilingual text dictionary for HTML elements with `data-i18n`.

---

## 🛠️ Step-by-Step Manual Synchronization Workflows

---

### Scenario 1: Adding a New Portfolio Project

When you build a new project and want to feature it on your website, follow these 3 steps:

#### Step 1.1: Add Project Image Asset
1. Place a high-resolution screenshot or mockup banner image (`.png` or `.jpg`) inside the `assets/` directory.
2. Example path: `assets/project19.png`.

#### Step 1.2: Update `skills/portfolio_projects_merged.json`
Open `skills/portfolio_projects_merged.json` and append a new JSON object under `portfolio.projects`:

```json
{
  "id": "proj_my_new_awesome_project",
  "title": "My New Project Title",
  "category": "Full Stack",
  "context": "Enterprise / Personal",
  "domains": ["Web Development", "Cloud Architecture"],
  "tech_stack": [
    "Java 21",
    "Spring Boot 3",
    "React",
    "Docker"
  ],
  "skills": [
    "Java 21 & Spring Boot 3",
    "React.js & TypeScript",
    "Docker & Docker Compose",
    "RESTful API Design"
  ],
  "bullets": [
    {
      "text": "Architected high-throughput REST API using Spring Boot 3.",
      "tags": ["Spring Boot", "REST API"],
      "metrics": "Handled 5,000+ requests/sec."
    }
  ],
  "github_url": "https://github.com/hilalinabil/my-new-project-repo"
}
```

#### Step 1.3: Update `script.js` (`portfolioData`)
Open `script.js`, locate `const portfolioData = { ... }`, and add your new project object to **both** the `en.projects` array and the `fr.projects` array.

**English Entry (`portfolioData.en.projects`)**:
```javascript
{
    "title": "My New Project Title",
    "category": "Full Stack",
    "description": "Production-ready enterprise web application featuring Spring Boot 3, React, and Docker containerization.",
    "technologies": ["Java 21", "Spring Boot 3", "React.js", "TypeScript", "Docker"],
    "features": [
        "Architected high-throughput REST API using Spring Boot 3",
        "Built responsive SPA frontend with React & TypeScript",
        "Containerized multi-service stack with Docker Compose"
    ],
    "github": "https://github.com/hilalinabil/my-new-project-repo",
    "demo": "#",
    "image": "assets/project19.png"
}
```

**French Entry (`portfolioData.fr.projects`)**:
```javascript
{
    "title": "Titre de mon Nouveau Projet",
    "category": "Full Stack",
    "description": "Application web d'entreprise prête pour la production avec Spring Boot 3, React et conteneurisation Docker.",
    "technologies": ["Java 21", "Spring Boot 3", "React.js", "TypeScript", "Docker"],
    "features": [
        "Architecture d'API REST haute performance avec Spring Boot 3",
        "Interface SPA réactive avec React et TypeScript",
        "Déploiement conteneurisé avec Docker Compose"
    ],
    "github": "https://github.com/hilalinabil/my-new-project-repo",
    "demo": "#",
    "image": "assets/project19.png"
}
```

---

### Scenario 2: Modifying an Existing Project

If you update a GitHub repository URL, change project details, or swap out a thumbnail:

1. **Update `skills/portfolio_projects_merged.json`**:
   - Locate the project by its `"id"` (e.g., `proj_enterprise_transport_management_system`).
   - Modify the `"github_url"`, `"skills"`, or `"bullets"`.
2. **Update `script.js`**:
   - Locate the project inside `portfolioData.en.projects` and `portfolioData.fr.projects`.
   - Update `title`, `description`, `technologies`, `features`, `github`, or `image`.

---

### Scenario 3: Adding New Skills or Skill Categories

When you learn a new technology (e.g., Kubernetes, Kafka) or want to add a new category:

#### Step 3.1: Add Skill Object to `skillsData` and `portfolioData` in `script.js`
Add the new skill object to `const skillsData = [...]` and to `portfolioData.en.skills` and `portfolioData.fr.skills`:

```javascript
{
    "name": "Kubernetes Orchestration",
    "category": "DevOps",
    "level": 82,
    "icon": "box"
}
```
*Note: Choose valid Lucide icon names (e.g., `box`, `server`, `activity`, `lock`, `cpu`, `terminal`, `database`, `shield`, `git-branch`, `code-2`, `layers`).*

#### Step 3.2: Creating a Brand New Skill Category (e.g., "Messaging & Queues")

1. **Update `index.html`**:
   Inside `<div class="skills-tabs" id="skills-tabs">`, add a new filter button:
   ```html
   <button class="skills-tab-btn" data-category="messaging" data-i18n="skills-tab-messaging">Messaging</button>
   ```

2. **Update `categoryTranslations` in `script.js`**:
   ```javascript
   const categoryTranslations = {
       en: {
           ...
           messaging: "Messaging & Queues"
       },
       fr: {
           ...
           messaging: "Messagerie & Files"
       }
   };
   ```

3. **Update `translations` object in `script.js`**:
   - Under `en`: `"skills-tab-messaging": "Messaging"`
   - Under `fr`: `"skills-tab-messaging": "Messagerie"`

---

### Scenario 4: Updating Professional Experience

When starting or completing an internship or job position:

#### Step 4.1: Update `skills/experience.json`
Add or update the position details:

```json
{
  "company": "Nour Focus",
  "company_link": "https://nourfocus.com/?lang=en",
  "role": "Full Stack & DevOps Developer Intern",
  "period": "Jul 2026 - Aug 2026",
  "description": "Architected and developed an enterprise Transport Management System (TMS)...",
  "achievements": [
    "Developed modular monolith architecture (Spring Boot 3, Java 21)...",
    "Built responsive web interface (React, TypeScript, Material UI)..."
  ]
}
```

#### Step 4.2: Update `script.js` (`portfolioData.en.experiences` and `portfolioData.fr.experiences`)

**English (`portfolioData.en.experiences`)**:
```javascript
{
    "position": "Full Stack & DevOps Developer Intern",
    "company": "Nour Focus",
    "companyLink": "https://nourfocus.com/?lang=en",
    "duration": "Jul 2026 - Aug 2026",
    "description": "Architected and developed an enterprise Transport Management System (TMS) platform...",
    "achievements": [
        "Developed modular monolith architecture (Spring Boot 3, Java 21)...",
        "Built responsive web interface (React, TypeScript, Material UI)...",
        "Orchestrated containerized infrastructure (Docker Compose, Nginx)..."
    ]
}
```

**French (`portfolioData.fr.experiences`)**:
```javascript
{
    "position": "Stagiaire Développeur Full Stack & DevOps",
    "company": "Nour Focus",
    "companyLink": "https://nourfocus.com/?lang=en",
    "duration": "Juil 2026 - Août 2026",
    "description": "Conception et développement d'une plateforme d'entreprise pour la gestion du transport...",
    "achievements": [
        "Implémentation d'une architecture monolithique modulaire (Spring Boot 3, Java 21)...",
        "Développement d'une interface web réactive (React, TypeScript, Material UI)...",
        "Mise en place d'une infrastructure conteneurisée (Docker Compose, Nginx)..."
    ]
}
```

---

## 🔍 Validation & Verification Commands

Always run these two terminal commands after making manual edits to verify syntax and preview changes live:

### 1. Validate JavaScript Syntax
Before running the site, make sure `script.js` has zero syntax errors:
```bash
node -c script.js
```
*If this command completes with no output, your syntax is 100% valid.*

### 2. Launch Local Server & Visualize Changes
Run Python's HTTP server in your terminal:
```bash
python3 -m http.server 8080
```
Open your browser and navigate to:
👉 **`http://localhost:8080`**

---

## 📋 Checklist for Manual Updates

- [ ] Added asset image to `assets/` (if adding a new project).
- [ ] Updated `skills/portfolio_projects_merged.json` with new project/skills metadata.
- [ ] Updated `script.js` -> `portfolioData.en.projects` (English).
- [ ] Updated `script.js` -> `portfolioData.fr.projects` (French).
- [ ] Added new skills to `skillsData` and `portfolioData.*.skills` (if adding new technologies).
- [ ] Validated JS syntax with `node -c script.js`.
- [ ] Tested live on `http://localhost:8080`.
