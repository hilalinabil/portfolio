/**
 * ==========================================================================
 * PORTFOLIO DATA OBJECT
 * The entire website dynamically renders from this configuration object.
 * To update the portfolio details, modify this object.
 * ==========================================================================
 */
const categoryTranslations = {
    en: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Database",
        cloud: "Cloud",
        devops: "DevOps",
        tools: "Tools",
        observability: "Observability",
        security: "Security",
        architecture: "Architecture",
        ai: "AI & ML"
    },
    fr: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Bases de données",
        cloud: "Cloud",
        devops: "DevOps",
        tools: "Outils",
        observability: "Observabilité",
        security: "Sécurité",
        architecture: "Architecture",
        ai: "IA & ML"
    }
};

const skillsData = [
    {
        "name": "Prometheus & Grafana Telemetry",
        "category": "Observability",
        "level": 90,
        "icon": "activity"
    },
    {
        "name": "Node Exporter & System Metrics",
        "category": "Observability",
        "level": 85,
        "icon": "cpu"
    },
    {
        "name": "Spring Boot Actuator & Health Probes",
        "category": "Observability",
        "level": 88,
        "icon": "shield-check"
    },
    {
        "name": "Docker & Docker Compose",
        "category": "DevOps",
        "level": 90,
        "icon": "box"
    },
    {
        "name": "Nginx Reverse Proxy",
        "category": "DevOps",
        "level": 82,
        "icon": "shuffle"
    },
    {
        "name": "Unix & Bash Shell Scripting",
        "category": "DevOps",
        "level": 85,
        "icon": "terminal"
    },
    {
        "name": "Spring Security & JWT Stateless Auth",
        "category": "Security",
        "level": 90,
        "icon": "lock"
    },
    {
        "name": "Role-Based Access Control (RBAC)",
        "category": "Security",
        "level": 92,
        "icon": "shield"
    },
    {
        "name": "Helmet & OWASP Security Hardening",
        "category": "Security",
        "level": 85,
        "icon": "key"
    },
    {
        "name": "express-validator & Zod Schemas",
        "category": "Security",
        "level": 88,
        "icon": "check-circle"
    },
    {
        "name": "Clean Architecture (4-Tier)",
        "category": "Architecture",
        "level": 90,
        "icon": "layers"
    },
    {
        "name": "Hexagonal Architecture (Ports & Adapters)",
        "category": "Architecture",
        "level": 88,
        "icon": "cpu"
    },
    {
        "name": "Domain-Driven Design (DDD)",
        "category": "Architecture",
        "level": 85,
        "icon": "git-branch"
    },
    {
        "name": "Modular Monolith & Microservices",
        "category": "Architecture",
        "level": 88,
        "icon": "boxes"
    },
    {
        "name": "Java 21 & Spring Boot 3",
        "category": "Backend",
        "level": 92,
        "icon": "server"
    },
    {
        "name": "Node.js & Express.js (Layered API)",
        "category": "Backend",
        "level": 88,
        "icon": "cpu"
    },
    {
        "name": "Python 3 & FastAPI",
        "category": "Backend",
        "level": 84,
        "icon": "terminal"
    },
    {
        "name": "PHP 8.2 & Symfony 7",
        "category": "Backend",
        "level": 80,
        "icon": "globe"
    },
    {
        "name": "C++ (OOP & System Programming)",
        "category": "Backend",
        "level": 82,
        "icon": "code"
    },
    {
        "name": "Socket.IO & WebSockets",
        "category": "Backend",
        "level": 85,
        "icon": "radio"
    },
    {
        "name": "Q-Learning Reinforcement Learning",
        "category": "AI",
        "level": 85,
        "icon": "brain"
    },
    {
        "name": "OpenAI GPT-4o-mini API Integration",
        "category": "AI",
        "level": 88,
        "icon": "sparkles"
    },
    {
        "name": "AI Vector Skill Matching",
        "category": "AI",
        "level": 82,
        "icon": "zap"
    },
    {
        "name": "Prompt Engineering & Architecture",
        "category": "AI",
        "level": 92,
        "icon": "message-square"
    },
    {
        "name": "React.js & TypeScript",
        "category": "Frontend",
        "level": 88,
        "icon": "code-2"
    },
    {
        "name": "Leaflet GIS & OpenStreetMap",
        "category": "Frontend",
        "level": 86,
        "icon": "map-pin"
    },
    {
        "name": "Material UI & Tailwind CSS 4",
        "category": "Frontend",
        "level": 88,
        "icon": "palette"
    },
    {
        "name": "HTML5, CSS3 & Glassmorphism UI",
        "category": "Frontend",
        "level": 92,
        "icon": "layers"
    },
    {
        "name": "PyQt5 (Desktop GUI Development)",
        "category": "Frontend",
        "level": 82,
        "icon": "monitor"
    },
    {
        "name": "MySQL 8 & PostgreSQL",
        "category": "Database",
        "level": 86,
        "icon": "database"
    },
    {
        "name": "MongoDB & Mongoose (NoSQL)",
        "category": "Database",
        "level": 88,
        "icon": "database"
    },
    {
        "name": "Hibernate ORM & Spring Data JPA",
        "category": "Database",
        "level": 90,
        "icon": "layers"
    },
    {
        "name": "Git, GitHub & CI/CD Pipelines",
        "category": "Tools",
        "level": 92,
        "icon": "git-branch"
    },
    {
        "name": "Maven / Composer / npm",
        "category": "Tools",
        "level": 85,
        "icon": "package"
    },
    {
        "name": "Insomnia / Postman API Testing",
        "category": "Tools",
        "level": 88,
        "icon": "check-circle"
    }
];

const portfolioData = {
    "en": {
        "fullName": "Nabil Hilali",
        "title": "Software Engineer & Full Stack Developer",
        "email": "hilali.nabil.pro@gmail.com",
        "phone": "+212 649 348 337",
        "github": "https://github.com/hilalinabil",
        "linkedin": "https://linkedin.com/in/hilali-nabil-127639355",
        "location": "Casablanca, Morocco",
        "bio": "Software Engineering student specializing in backend architecture, full-stack web development, DevOps containerization, and prompt engineering.",
        "stats": [
            {
                "label": "Years Experience",
                "value": "2+"
            },
            {
                "label": "Projects Completed",
                "value": "20+"
            },
            {
                "label": "Certifications",
                "value": "7"
            },
            {
                "label": "Core Technologies",
                "value": "15+"
            }
        ],
        "skills": [
            {
                "name": "Prometheus & Grafana Telemetry",
                "category": "Observability",
                "level": 90,
                "icon": "activity"
            },
            {
                "name": "Node Exporter & System Metrics",
                "category": "Observability",
                "level": 85,
                "icon": "cpu"
            },
            {
                "name": "Spring Boot Actuator & Health Probes",
                "category": "Observability",
                "level": 88,
                "icon": "shield-check"
            },
            {
                "name": "Docker & Docker Compose",
                "category": "DevOps",
                "level": 90,
                "icon": "box"
            },
            {
                "name": "Nginx Reverse Proxy",
                "category": "DevOps",
                "level": 82,
                "icon": "shuffle"
            },
            {
                "name": "Unix & Bash Shell Scripting",
                "category": "DevOps",
                "level": 85,
                "icon": "terminal"
            },
            {
                "name": "Spring Security & JWT Stateless Auth",
                "category": "Security",
                "level": 90,
                "icon": "lock"
            },
            {
                "name": "Role-Based Access Control (RBAC)",
                "category": "Security",
                "level": 92,
                "icon": "shield"
            },
            {
                "name": "Helmet & OWASP Security Hardening",
                "category": "Security",
                "level": 85,
                "icon": "key"
            },
            {
                "name": "express-validator & Zod Schemas",
                "category": "Security",
                "level": 88,
                "icon": "check-circle"
            },
            {
                "name": "Clean Architecture (4-Tier)",
                "category": "Architecture",
                "level": 90,
                "icon": "layers"
            },
            {
                "name": "Hexagonal Architecture (Ports & Adapters)",
                "category": "Architecture",
                "level": 88,
                "icon": "cpu"
            },
            {
                "name": "Domain-Driven Design (DDD)",
                "category": "Architecture",
                "level": 85,
                "icon": "git-branch"
            },
            {
                "name": "Modular Monolith & Microservices",
                "category": "Architecture",
                "level": 88,
                "icon": "boxes"
            },
            {
                "name": "Java 21 & Spring Boot 3",
                "category": "Backend",
                "level": 92,
                "icon": "server"
            },
            {
                "name": "Node.js & Express.js (Layered API)",
                "category": "Backend",
                "level": 88,
                "icon": "cpu"
            },
            {
                "name": "Python 3 & FastAPI",
                "category": "Backend",
                "level": 84,
                "icon": "terminal"
            },
            {
                "name": "PHP 8.2 & Symfony 7",
                "category": "Backend",
                "level": 80,
                "icon": "globe"
            },
            {
                "name": "C++ (OOP & System Programming)",
                "category": "Backend",
                "level": 82,
                "icon": "code"
            },
            {
                "name": "Socket.IO & WebSockets",
                "category": "Backend",
                "level": 85,
                "icon": "radio"
            },
            {
                "name": "Q-Learning Reinforcement Learning",
                "category": "AI",
                "level": 85,
                "icon": "brain"
            },
            {
                "name": "OpenAI GPT-4o-mini API Integration",
                "category": "AI",
                "level": 88,
                "icon": "sparkles"
            },
            {
                "name": "AI Vector Skill Matching",
                "category": "AI",
                "level": 82,
                "icon": "zap"
            },
            {
                "name": "Prompt Engineering & Architecture",
                "category": "AI",
                "level": 92,
                "icon": "message-square"
            },
            {
                "name": "React.js & TypeScript",
                "category": "Frontend",
                "level": 88,
                "icon": "code-2"
            },
            {
                "name": "Leaflet GIS & OpenStreetMap",
                "category": "Frontend",
                "level": 86,
                "icon": "map-pin"
            },
            {
                "name": "Material UI & Tailwind CSS 4",
                "category": "Frontend",
                "level": 88,
                "icon": "palette"
            },
            {
                "name": "HTML5, CSS3 & Glassmorphism UI",
                "category": "Frontend",
                "level": 92,
                "icon": "layers"
            },
            {
                "name": "PyQt5 (Desktop GUI Development)",
                "category": "Frontend",
                "level": 82,
                "icon": "monitor"
            },
            {
                "name": "MySQL 8 & PostgreSQL",
                "category": "Database",
                "level": 86,
                "icon": "database"
            },
            {
                "name": "MongoDB & Mongoose (NoSQL)",
                "category": "Database",
                "level": 88,
                "icon": "database"
            },
            {
                "name": "Hibernate ORM & Spring Data JPA",
                "category": "Database",
                "level": 90,
                "icon": "layers"
            },
            {
                "name": "Git, GitHub & CI/CD Pipelines",
                "category": "Tools",
                "level": 92,
                "icon": "git-branch"
            },
            {
                "name": "Maven / Composer / npm",
                "category": "Tools",
                "level": 85,
                "icon": "package"
            },
            {
                "name": "Insomnia / Postman API Testing",
                "category": "Tools",
                "level": 88,
                "icon": "check-circle"
            }
        ],
        "projects": [
            {
                "title": "Intelligent University Knowledge & Service Platform",
                "category": "Full Stack",
                "description": "Containerized university platform built as Spring Boot 4 / Spring Cloud microservices with Kafka event-driven workflows, a Python RAG assistant (LangChain + pgvector + Ollama) that answers with citations from only the documents each user may read, and an Angular 21 front end.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 4",
                    "Spring Cloud",
                    "Apache Kafka",
                    "Python / FastAPI",
                    "LangChain",
                    "pgvector",
                    "Ollama",
                    "Angular 21",
                    "PostgreSQL 17",
                    "Docker Compose",
                    "Prometheus / Grafana"
                ],
                "features": [
                    "8 Spring Boot business services behind Nginx and Spring Cloud Gateway, with Eureka discovery, Config Server and a database per service",
                    "RS256 JWT with dynamic, department-scoped RBAC enforced in every service, refresh token rotation and login lockout",
                    "Reliable Kafka messaging: transactional outbox, idempotent consumers, dead-letter topics and a replay tool",
                    "Access-filtered RAG assistant with citations: 100% fact accuracy and 0 access leaks on a 33-question benchmark",
                    "Layered tests (JUnit + Testcontainers, pytest, Vitest, browser e2e) run in GitHub Actions on every push"
                ],
                "github": "https://github.com/hilalinabil/pfa-smart-school-plat",
                "demo": "#",
                "image": "assets/project21.svg"
            },
            {
                "title": "Agentic Pharmacology Research Assistant",
                "category": "Full Stack",
                "description": "Tool-calling RAG agent that answers pharmacology questions strictly from FDA DailyMed and MedlinePlus sources, with a planner → researcher → writer → critic pipeline and line-level citations that are validated in code.",
                "technologies": [
                    "Python 3.13",
                    "FastAPI",
                    "OpenAI Function Calling",
                    "Embeddings / RAG",
                    "NumPy",
                    "Pydantic v2",
                    "React 18",
                    "Vite",
                    "pytest",
                    "Docker"
                ],
                "features": [
                    "5-stage agentic pipeline: LLM planner, tool-calling research loop, grounded answer writer, critic review and one revision",
                    "Evidence ledger that accepts a [file.md:Lx-Ly] citation only if it matches a passage the agent actually retrieved",
                    "Hybrid critic combining deterministic checks with an LLM claim-by-claim review of unsupported claims and missing coverage",
                    "FastAPI service with a React UI showing the agent trace, fully offline tests and a versioned evaluation harness"
                ],
                "github": "https://github.com/hilalinabil/agentic-research-assistant-assigment",
                "demo": "#",
                "image": "assets/project19.svg"
            },
            {
                "title": "TicketFlow: Spring Cloud Microservices",
                "category": "Backend",
                "description": "Event ticketing backend built as 7 Spring Boot 4 / Spring Cloud microservices with an API gateway, Eureka discovery, Git-backed Config Server, OpenFeign calls protected by Resilience4j and Kafka domain events.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 4",
                    "Spring Cloud Gateway",
                    "Eureka",
                    "Config Server",
                    "OpenFeign",
                    "Resilience4j",
                    "Apache Kafka",
                    "MySQL",
                    "Docker Compose"
                ],
                "features": [
                    "Gateway, Eureka and Config Server plus customer, event, booking and notification services, each with its own database",
                    "Booking orchestration over OpenFeign with atomic seat reservation and compensation when the booking save fails",
                    "One Resilience4j circuit breaker per dependency, with a custom Actuator health indicator for Spring Boot 4",
                    "Kafka KRaft events consumed idempotently, with tests running without Docker and CI on GitHub Actions"
                ],
                "github": "https://github.com/hilalinabil/project_spring_DSI_G1",
                "demo": "#",
                "image": "assets/project20.svg"
            },
            {
                "title": "Enterprise Transport Management System (TMS)",
                "category": "Full Stack",
                "description": "Production-ready enterprise transport and fleet management system built with Spring Boot 3, Java 21, React, and TypeScript featuring real-time tracking, RBAC security, and an observability stack.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 3",
                    "React.js",
                    "TypeScript",
                    "Docker Compose",
                    "Prometheus",
                    "Grafana",
                    "Leaflet",
                    "MySQL",
                    "JWT"
                ],
                "features": [
                    "Modular monolith core (Spring Boot 3 / Java 21) with autonomous authentication & notification microservices",
                    "Interactive live fleet & mission map integration powered by Leaflet & TypeScript UI",
                    "Enterprise RBAC security layer with JWT tokens and granular role-based access",
                    "Full containerized deployment with Docker Compose, Nginx, Prometheus, and Grafana monitoring"
                ],
                "github": "https://github.com/hilalinabil/TransportMangingSystem-TMS-",
                "demo": "#",
                "image": "assets/project16.png"
            },
            {
                "title": "Secure Task Management System & DevOps Stack",
                "category": "Full Stack",
                "description": "Containerized task management system designed with layered architecture, express-validator, JWT security, Docker isolation, and Prometheus monitoring.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MySQL 8",
                    "Docker",
                    "Nginx",
                    "Prometheus",
                    "Node Exporter",
                    "JWT",
                    "Helmet"
                ],
                "features": [
                    "Layered Node.js / Express architecture with MySQL 8 persistence and schema validation",
                    "Hardened application security using Helmet headers, bcryptjs, express-validator, and JWT authentication",
                    "Production-grade Docker Compose setup with Nginx reverse proxy and custom health checks",
                    "Prometheus & Node Exporter monitoring integration for real-time infrastructure metrics"
                ],
                "github": "https://github.com/hilalinabil/devops-task-manager",
                "demo": "#",
                "image": "assets/project17.png"
            },
            {
                "title": "GIS Fiber Optic Network Management",
                "category": "Full Stack",
                "description": "A secure, role-based live geographic topology platform and analytical dashboard for managing enterprise telecom infrastructure.",
                "technologies": [
                    "Spring Boot 3",
                    "MongoDB",
                    "React.js",
                    "Leaflet",
                    "Tailwind CSS 4",
                    "Docker"
                ],
                "features": [
                    "GIS mapping using Leaflet & OpenStreetMap for real-time SVG status-glow nodes",
                    "Stateful RBAC security layer using Spring Security and JSON Web Tokens (JWT)",
                    "Live network analytics dashboard using Recharts for utilization and capacity distribution",
                    "Persistent administrative audit log for field activities and fiber cuts"
                ],
                "github": "https://github.com/hilalinabil/telecom_application",
                "demo": "#",
                "image": "assets/project1.png"
            },
            {
                "title": "Clean Architecture E-Commerce Core",
                "category": "Backend",
                "description": "An enterprise-ready backend REST API for an e-commerce platform built strictly following Clean Architecture and DDD principles.",
                "technologies": [
                    "Spring Boot 3",
                    "Java 17",
                    "Spring Security",
                    "JWT",
                    "Spring Data JPA",
                    "MySQL",
                    "H2",
                    "Maven"
                ],
                "features": [
                    "Decoupled 4-tier Clean Architecture (Domain, Use Cases, Infrastructure, Presentation)",
                    "JWT Authentication & Authorization with granular Role-Based Access Control",
                    "Order state machine management with dynamic catalog querying",
                    "Dual persistence profile support for H2 in-memory testing and MySQL production"
                ],
                "github": "https://github.com/hilalinabil/realPrjt_backend",
                "demo": "#",
                "image": "assets/project2.png"
            },
            {
                "title": "AI-Powered Freelance Marketplace",
                "category": "Full Stack",
                "description": "A modern job-matching platform connecting clients with freelancers featuring AI matching scoring and glassmorphic UI.",
                "technologies": [
                    "Spring Boot 3",
                    "FastAPI",
                    "Python",
                    "MySQL",
                    "Bootstrap 5",
                    "Thymeleaf",
                    "JavaScript"
                ],
                "features": [
                    "Polyglot backend architecture combining Spring Boot business logic with FastAPI AI service",
                    "AI recommendation engine evaluating candidate-job skill vector similarity",
                    "Responsive Glassmorphic web UI built with Thymeleaf, Bootstrap 5 and CSS custom properties",
                    "Role-based dashboards for Client job postings and Freelancer proposal submissions"
                ],
                "github": "https://github.com/hilalinabil/freelance_Plat",
                "demo": "#",
                "image": "assets/project3.png"
            },
            {
                "title": "Hexagonal Invoice Management Engine",
                "category": "Backend",
                "description": "A domain-driven billing & invoicing engine built using Hexagonal Architecture (Ports and Adapters) for financial operations.",
                "technologies": [
                    "Spring Boot 3",
                    "Java 17",
                    "Spring Data JPA",
                    "H2 Database",
                    "REST API",
                    "Maven"
                ],
                "features": [
                    "Hexagonal Architecture isolating core domain logic from external frameworks via Ports & Adapters",
                    "Automated PDF invoice generation and tax calculation engines",
                    "Comprehensive RESTful API for invoice lifecycle management (Draft, Sent, Paid, Overdue)",
                    "Unit & Integration test coverage for domain rules and adapter persistence"
                ],
                "github": "https://github.com/hilalinabil/invoice_management",
                "demo": "#",
                "image": "assets/project4.png"
            },
            {
                "title": "AI-Powered Task Management API",
                "category": "Backend",
                "description": "RESTful API with OpenAI GPT-4o-mini integration for automated task categorization, priority estimation, and smart subtask breakdown.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "OpenAI API",
                    "JWT",
                    "ES6 Modules"
                ],
                "features": [
                    "Integration with OpenAI GPT-4o-mini for intelligent task summarization and auto-tagging",
                    "JWT-authenticated user sessions with password encryption via bcrypt",
                    "MongoDB Mongoose models with validation and index optimization",
                    "Modular controller-service-repository pattern with global error handling"
                ],
                "github": "https://github.com/hilalinabil/task_manager_AI",
                "demo": "#",
                "image": "assets/project5.png"
            },
            {
                "title": "Task Manager REST API with JWT Auth",
                "category": "Backend",
                "description": "Robust backend API using Node.js, Express, and MongoDB with secure token-based user authentication and task CRUD endpoints.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcryptjs",
                    "CORS",
                    "dotenv"
                ],
                "features": [
                    "Token-based user registration and login workflows using JWT and bcrypt password hashing",
                    "MongoDB Mongoose schema models for decoupled user task ownership",
                    "Protected RESTful endpoints with custom authentication middleware",
                    "Comprehensive Postman/Insomnia testing suite for validation"
                ],
                "github": "https://github.com/hilalinabil/task_manager_backend",
                "demo": "#",
                "image": "assets/project18.png"
            },
            {
                "title": "Intelligent Warehouse Route Optimizer",
                "category": "Full Stack",
                "description": "Desktop warehouse management application featuring Q-Learning reinforcement learning to compute optimal picking routes and lower logistics costs.",
                "technologies": [
                    "Python 3",
                    "PyQt5",
                    "Q-Learning AI",
                    "SQLite",
                    "MongoDB",
                    "PostgreSQL",
                    "Pandas"
                ],
                "features": [
                    "Q-Learning agent calculating shortest picker traversal paths in complex warehouse grids",
                    "PyQt5 desktop application supporting dynamic multi-database connections via Factory pattern",
                    "Background threading with QThread to prevent UI freezing during AI route computation",
                    "Export and analytics pipeline integrating Pandas and Excel file generation"
                ],
                "github": "https://github.com/hilalinabil/stage",
                "demo": "#",
                "image": "assets/project6.png"
            },
            {
                "title": "Hospital Management Desktop App",
                "category": "Full Stack",
                "description": "Desktop management system for healthcare institutions covering patient records, appointment scheduling, and doctor dispatch.",
                "technologies": [
                    "Java",
                    "JavaFX",
                    "Hibernate ORM",
                    "JPA",
                    "MySQL",
                    "Maven",
                    "Lombok"
                ],
                "features": [
                    "Rich JavaFX desktop GUI with CSS custom styling and responsive navigation",
                    "Hibernate ORM persistence layer with automatic schema migration and transaction management",
                    "Complete patient medical record tracking, prescription logging, and appointment scheduling",
                    "Role-based staff authentication for Doctors, Nurses, and Administrative staff"
                ],
                "github": "https://github.com/hilalinabil/Javafx",
                "demo": "#",
                "image": "assets/project7.png"
            },
            {
                "title": "Real-Time Chat App Backend",
                "category": "Backend",
                "description": "Scalable backend service enabling instant messaging, room subscriptions, online presence tracking, and message history persistence.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "Socket.IO",
                    "MongoDB",
                    "Mongoose",
                    "Zod",
                    "JWT"
                ],
                "features": [
                    "Bidirectional WebSocket communication using Socket.IO for zero-latency messaging",
                    "Zod schema validation ensuring type-safe incoming payload parsing",
                    "MongoDB persistent store for conversation history and user messaging indexes",
                    "JWT socket authentication middleware securing connection handshakes"
                ],
                "github": "https://github.com/hilalinabil/chat_backend",
                "demo": "#",
                "image": "assets/project8.png"
            },
            {
                "title": "Interactive Mermaid Diagram Viewer",
                "category": "Frontend",
                "description": "Interactive web viewer rendering complex architectural diagrams, warehouse schemas, and flowcharts dynamically using Mermaid.js.",
                "technologies": [
                    "JavaScript (ES6+)",
                    "Mermaid.js",
                    "HTML5",
                    "CSS3",
                    "Intersection Observer"
                ],
                "features": [
                    "Dynamic client-side rendering of Mermaid syntax into interactive SVG diagrams",
                    "Zoom, pan, and search controls for complex system topology exploration",
                    "Theme switching support (Dark / Light mode) with responsive layout scaling",
                    "Zero-dependency vanilla JavaScript DOM manipulation engine"
                ],
                "github": "https://github.com/hilalinabil/Diagrams_repo",
                "demo": "#",
                "image": "assets/project9.png"
            },
            {
                "title": "E-Commerce REST API Core",
                "category": "Backend",
                "description": "Full-featured Node.js REST API providing product catalog browsing, cart management, checkout processing, and user authorization.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcryptjs"
                ],
                "features": [
                    "RESTful endpoints for Products, Categories, Shopping Carts, and Customer Orders",
                    "Bcrypt password hashing and JWT token generation for customer accounts",
                    "MongoDB aggregation pipelines for dynamic price filtering and category counts",
                    "Sanitized input handling and standardized JSON response structures"
                ],
                "github": "https://github.com/hilalinabil/E-commerce",
                "demo": "#",
                "image": "assets/project10.png"
            },
            {
                "title": "React Task Manager App",
                "category": "Frontend",
                "description": "A modern, responsive task management application built with React featuring state persistence, filtering, and productivity analytics.",
                "technologies": [
                    "React.js",
                    "JavaScript (ES6+)",
                    "CSS3",
                    "HTML5",
                    "localStorage API"
                ],
                "features": [
                    "React Hooks state architecture (useState, useEffect, useMemo) for optimal render cycles",
                    "Automatic localStorage sync ensuring seamless offline data persistence",
                    "Real-time task completion statistics and category breakdown visualizers",
                    "Dark mode aesthetic with smooth drag/hover transition micro-interactions"
                ],
                "github": "https://github.com/hilalinabil/frontend_task_manager",
                "demo": "#",
                "image": "assets/project11.png"
            },
            {
                "title": "Symfony Product Management System",
                "category": "Full Stack",
                "description": "Enterprise PHP web application for product inventory management built with Symfony 7, Doctrine ORM, and Twig templating.",
                "technologies": [
                    "PHP 8.2",
                    "Symfony 7",
                    "Doctrine ORM",
                    "Twig",
                    "MySQL",
                    "Composer"
                ],
                "features": [
                    "Symfony 7 MVC framework implementation with clean route attribute mappings",
                    "Doctrine ORM entity relations with database migration scripts",
                    "Twig template views with server-side form validation and flash feedback messages",
                    "CRUD operations for products, inventory stock levels, and supplier records"
                ],
                "github": "https://github.com/hilalinabil/Prodprjt",
                "demo": "#",
                "image": "assets/project12.png"
            },
            {
                "title": "Spring Boot Task Management API",
                "category": "Backend",
                "description": "Lightweight, high-performance REST API built with Spring Boot and Spring Data JPA for enterprise task tracking.",
                "technologies": [
                    "Java 17",
                    "Spring Boot 3",
                    "Spring Data JPA",
                    "Hibernate",
                    "H2 / MySQL",
                    "Maven"
                ],
                "features": [
                    "Spring Boot 3 microservice foundation with Spring Data JPA repository abstractions",
                    "UUID entity identification ensuring distributed system compatibility",
                    "RESTful endpoints supporting pagination, sorting, and status filtering",
                    "Comprehensive exception handling with standardized ErrorDetails payloads"
                ],
                "github": "https://github.com/hilalinabil/Spring_prjt",
                "demo": "#",
                "image": "assets/project13.png"
            },
            {
                "title": "Object-Oriented Banking System",
                "category": "Backend",
                "description": "C++ console application demonstrating core Object-Oriented Programming (OOP) concepts for banking transactions and account management.",
                "technologies": [
                    "C++",
                    "Visual Studio",
                    "OOP Principles",
                    "File I/O"
                ],
                "features": [
                    "OOP design implementing Encapsulation, Inheritance, Polymorphism, and Abstraction",
                    "Account management (Savings & Checking) with deposit, withdrawal, and transfer logic",
                    "File-based persistence engine for customer profiles and transaction ledger",
                    "Robust input validation preventing overflow errors and illegal transactions"
                ],
                "github": "https://github.com/hilalinabil/OOP_BANK",
                "demo": "#",
                "image": "assets/project14.png"
            },
            {
                "title": "Node.js RESTful CRUD API",
                "category": "Backend",
                "description": "Clean Node.js & Express REST API starter implementing complete CRUD operations and MongoDB integration.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JavaScript (ES6+)"
                ],
                "features": [
                    "Express 5 router setup with modular controller architecture",
                    "Mongoose schema definitions with strict type validation",
                    "Environment variable configuration for secret and database string management",
                    "Tested with Insomnia and Postman collection suites"
                ],
                "github": "https://github.com/hilalinabil/crud_api",
                "demo": "#",
                "image": "assets/project15.png"
            }
        ],
        "experiences": [
            {
                "position": "Full Stack & DevOps Developer Intern",
                "company": "Nour Focus",
                "companyLink": "https://nourfocus.com/?lang=en",
                "duration": "Jul 2026 - Aug 2026",
                "description": "Architected and developed an enterprise Transport Management System (TMS) platform for logistics centralization, fleet tracking, driver assignments, and observability.",
                "achievements": [
                    "Developed modular monolith architecture (Spring Boot 3, Java 21) paired with decoupled authentication (JWT/RBAC) and notification microservices.",
                    "Built responsive web interface (React, TypeScript, Material UI) integrating interactive Leaflet maps for real-time fleet & mission tracking.",
                    "Orchestrated containerized infrastructure (Docker Compose, Nginx) and integrated full observability stack (Prometheus, Grafana, Spring Actuator)."
                ]
            },
            {
                "position": "Prompt Engineer (Freelance)",
                "company": "Self-Employed / Remote",
                "duration": "Oct 2024 - Jan 2025",
                "description": "Designed, engineered, and evaluated high-fidelity prompt architectures and system instructions to elicit structured JSON payloads from Large Language Models (LLMs).",
                "achievements": [
                    "Engineered highly structured, production-grade prompts using advanced methodologies (Few-Shot, Chain-of-Thought, and role-based constraints) to consistently yield high-value, deterministic LLM outputs.",
                    "Designed and validated complex JSON schema specifications for model inputs/outputs, establishing seamless parsing pipelines and minimizing runtime deserialization errors.",
                    "Conducted rigorous qualitative and quantitative evaluations of model responses, establishing benchmark parameters to significantly reduce hallucination rates and output latency.",
                    "Optimized token consumption and context window allocation through prompt chaining, system prompt tuning, and structured formatting."
                ]
            },
            {
                "position": "Software Engineering Intern",
                "company": "Entreprise de Transport",
                "duration": "Jul 2024 - Sep 2024",
                "description": "Developed an intelligent desktop application for warehouse management and route optimization to reduce logistics costs.",
                "achievements": [
                    "Designed and implemented a PyQt5 desktop dashboard supporting SQLite, MongoDB, MySQL, and PostgreSQL databases using the factory design pattern.",
                    "Integrated Q-Learning reinforcement learning algorithms for automated warehouse route optimization, reducing picker travel distance.",
                    "Implemented background worker threads using QThread to ensure a non-blocking, responsive GUI during intensive calculations."
                ]
            }
        ],
        "education": [
            {
                "degree": "Diplôme d'Ingénieur en Informatique et Génie Logiciel",
                "university": "École Marocaine des Sciences de l'Ingénieur (EMSI), Casablanca",
                "duration": "2024 - Present",
                "coursework": [
                    "Software Engineering",
                    "Full-Stack Development",
                    "Databases & ORM",
                    "Clean Architecture",
                    "Systems Design"
                ]
            },
            {
                "degree": "Génie Systèmes Énergétiques",
                "university": "École Nationale Supérieure d'Arts et Métiers (ENSAM), Rabat",
                "duration": "2022 - 2024",
                "coursework": [
                    "Systems Engineering",
                    "Mathematical Modeling",
                    "Thermodynamics",
                    "Numerical Analysis",
                    "Control Systems"
                ]
            },
            {
                "degree": "Classes Préparatoires aux Grandes Écoles (CPGE) - PSI",
                "university": "Lycée Mohammed V, Casablanca",
                "duration": "2019 - 2022",
                "coursework": [
                    "Advanced Mathematics",
                    "Physics & Chemistry",
                    "Engineering Sciences",
                    "Computer Science Foundations"
                ]
            },
            {
                "degree": "Baccalauréat en Sciences Mathématiques-A (Mention: Bien)",
                "university": "Lycée JAFAAR EL FASSI EL FIHRI, Casablanca",
                "duration": "2019",
                "coursework": [
                    "Advanced Mathematics",
                    "Physics & Chemistry",
                    "French & English"
                ]
            }
        ],
        "certifications": [
            {
                "title": "Python for Data Science, AI & Development",
                "issuer": "IBM (Coursera)",
                "date": "Dec 2023",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_python_ds_ibm"
            },
            {
                "title": "Interactivity with JavaScript",
                "issuer": "University of Michigan (Coursera)",
                "date": "Jan 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_js_interactivity_michigan"
            },
            {
                "title": "The Unix Workbench",
                "issuer": "Johns Hopkins University (Coursera)",
                "date": "Jan 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_unix_workbench_jhu"
            },
            {
                "title": "Introduction à la programmation orientée objet (en C++)",
                "issuer": "EPFL (Coursera)",
                "date": "Jan 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_cpp_oop_epfl"
            },
            {
                "title": "Introduction to Big Data",
                "issuer": "University of California San Diego (Coursera)",
                "date": "Jun 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_intro_big_data_ucsd"
            },
            {
                "title": "Agile Project Management",
                "issuer": "Google (Coursera)",
                "date": "Jun 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_project_managementt"
            },
            {
                "title": "Introduction to Red Hat Enterprise Linux Administration",
                "issuer": "Red Hat (Coursera)",
                "date": "Oct 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_Linux_Admn"
            }
        ]
    },
    "fr": {
        "fullName": "Nabil Hilali",
        "title": "Ingénieur Logiciel & Développeur Full Stack",
        "email": "hilali.nabil.pro@gmail.com",
        "phone": "+212 649 348 337",
        "github": "https://github.com/hilalinabil",
        "linkedin": "https://linkedin.com/in/hilali-nabil-127639355",
        "location": "Casablanca, Maroc",
        "bio": "Étudiant ingénieur en génie informatique spécialisé en génie logiciel, développement web full-stack, conteneurisation DevOps et ingénierie de prompt.",
        "stats": [
            {
                "label": "Années d'Expérience",
                "value": "2+"
            },
            {
                "label": "Projets Réalisés",
                "value": "20+"
            },
            {
                "label": "Certifications",
                "value": "7"
            },
            {
                "label": "Technologies Clés",
                "value": "15+"
            }
        ],
        "skills": [
            {
                "name": "Prometheus & Grafana Telemetry",
                "category": "Observability",
                "level": 90,
                "icon": "activity"
            },
            {
                "name": "Node Exporter & System Metrics",
                "category": "Observability",
                "level": 85,
                "icon": "cpu"
            },
            {
                "name": "Spring Boot Actuator & Health Probes",
                "category": "Observability",
                "level": 88,
                "icon": "shield-check"
            },
            {
                "name": "Docker & Docker Compose",
                "category": "DevOps",
                "level": 90,
                "icon": "box"
            },
            {
                "name": "Nginx Reverse Proxy",
                "category": "DevOps",
                "level": 82,
                "icon": "shuffle"
            },
            {
                "name": "Unix & Bash Shell Scripting",
                "category": "DevOps",
                "level": 85,
                "icon": "terminal"
            },
            {
                "name": "Spring Security & JWT Stateless Auth",
                "category": "Security",
                "level": 90,
                "icon": "lock"
            },
            {
                "name": "Role-Based Access Control (RBAC)",
                "category": "Security",
                "level": 92,
                "icon": "shield"
            },
            {
                "name": "Helmet & OWASP Security Hardening",
                "category": "Security",
                "level": 85,
                "icon": "key"
            },
            {
                "name": "express-validator & Zod Schemas",
                "category": "Security",
                "level": 88,
                "icon": "check-circle"
            },
            {
                "name": "Clean Architecture (4-Tier)",
                "category": "Architecture",
                "level": 90,
                "icon": "layers"
            },
            {
                "name": "Hexagonal Architecture (Ports & Adapters)",
                "category": "Architecture",
                "level": 88,
                "icon": "cpu"
            },
            {
                "name": "Domain-Driven Design (DDD)",
                "category": "Architecture",
                "level": 85,
                "icon": "git-branch"
            },
            {
                "name": "Modular Monolith & Microservices",
                "category": "Architecture",
                "level": 88,
                "icon": "boxes"
            },
            {
                "name": "Java 21 & Spring Boot 3",
                "category": "Backend",
                "level": 92,
                "icon": "server"
            },
            {
                "name": "Node.js & Express.js (Layered API)",
                "category": "Backend",
                "level": 88,
                "icon": "cpu"
            },
            {
                "name": "Python 3 & FastAPI",
                "category": "Backend",
                "level": 84,
                "icon": "terminal"
            },
            {
                "name": "PHP 8.2 & Symfony 7",
                "category": "Backend",
                "level": 80,
                "icon": "globe"
            },
            {
                "name": "C++ (OOP & System Programming)",
                "category": "Backend",
                "level": 82,
                "icon": "code"
            },
            {
                "name": "Socket.IO & WebSockets",
                "category": "Backend",
                "level": 85,
                "icon": "radio"
            },
            {
                "name": "Q-Learning Reinforcement Learning",
                "category": "AI",
                "level": 85,
                "icon": "brain"
            },
            {
                "name": "OpenAI GPT-4o-mini API Integration",
                "category": "AI",
                "level": 88,
                "icon": "sparkles"
            },
            {
                "name": "AI Vector Skill Matching",
                "category": "AI",
                "level": 82,
                "icon": "zap"
            },
            {
                "name": "Prompt Engineering & Architecture",
                "category": "AI",
                "level": 92,
                "icon": "message-square"
            },
            {
                "name": "React.js & TypeScript",
                "category": "Frontend",
                "level": 88,
                "icon": "code-2"
            },
            {
                "name": "Leaflet GIS & OpenStreetMap",
                "category": "Frontend",
                "level": 86,
                "icon": "map-pin"
            },
            {
                "name": "Material UI & Tailwind CSS 4",
                "category": "Frontend",
                "level": 88,
                "icon": "palette"
            },
            {
                "name": "HTML5, CSS3 & Glassmorphism UI",
                "category": "Frontend",
                "level": 92,
                "icon": "layers"
            },
            {
                "name": "PyQt5 (Desktop GUI Development)",
                "category": "Frontend",
                "level": 82,
                "icon": "monitor"
            },
            {
                "name": "MySQL 8 & PostgreSQL",
                "category": "Database",
                "level": 86,
                "icon": "database"
            },
            {
                "name": "MongoDB & Mongoose (NoSQL)",
                "category": "Database",
                "level": 88,
                "icon": "database"
            },
            {
                "name": "Hibernate ORM & Spring Data JPA",
                "category": "Database",
                "level": 90,
                "icon": "layers"
            },
            {
                "name": "Git, GitHub & CI/CD Pipelines",
                "category": "Tools",
                "level": 92,
                "icon": "git-branch"
            },
            {
                "name": "Maven / Composer / npm",
                "category": "Tools",
                "level": 85,
                "icon": "package"
            },
            {
                "name": "Insomnia / Postman API Testing",
                "category": "Tools",
                "level": 88,
                "icon": "check-circle"
            }
        ],
        "projects": [
            {
                "title": "Plateforme Universitaire Intelligente de Connaissances et de Services",
                "category": "Full Stack",
                "description": "Plateforme universitaire conteneurisée en microservices Spring Boot 4 / Spring Cloud, avec des workflows événementiels Kafka, un assistant RAG en Python (LangChain + pgvector + Ollama) qui répond avec des citations issues uniquement des documents accessibles à chaque utilisateur, et un front-end Angular 21.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 4",
                    "Spring Cloud",
                    "Apache Kafka",
                    "Python / FastAPI",
                    "LangChain",
                    "pgvector",
                    "Ollama",
                    "Angular 21",
                    "PostgreSQL 17",
                    "Docker Compose",
                    "Prometheus / Grafana"
                ],
                "features": [
                    "8 services métier Spring Boot derrière Nginx et Spring Cloud Gateway, avec découverte Eureka, Config Server et une base par service",
                    "JWT RS256 avec RBAC dynamique par département appliqué dans chaque service, rotation des refresh tokens et verrouillage de connexion",
                    "Messagerie Kafka fiable : transactional outbox, consommateurs idempotents, topics de lettres mortes et outil de rejeu",
                    "Assistant RAG filtré par droits d'accès avec citations : 100 % d'exactitude factuelle et 0 fuite d'accès sur un banc de 33 questions",
                    "Tests en couches (JUnit + Testcontainers, pytest, Vitest, e2e navigateur) exécutés sur GitHub Actions à chaque push"
                ],
                "github": "https://github.com/hilalinabil/pfa-smart-school-plat",
                "demo": "#",
                "image": "assets/project21.svg"
            },
            {
                "title": "Assistant de Recherche Pharmacologique Agentique",
                "category": "Full Stack",
                "description": "Agent RAG à appels d'outils qui répond aux questions de pharmacologie uniquement à partir de sources FDA DailyMed et MedlinePlus, avec un pipeline planificateur → chercheur → rédacteur → critique et des citations à la ligne près validées par le code.",
                "technologies": [
                    "Python 3.13",
                    "FastAPI",
                    "OpenAI Function Calling",
                    "Embeddings / RAG",
                    "NumPy",
                    "Pydantic v2",
                    "React 18",
                    "Vite",
                    "pytest",
                    "Docker"
                ],
                "features": [
                    "Pipeline agentique en 5 étapes : planificateur LLM, boucle de recherche par appels d'outils, rédaction ancrée, revue critique et une révision",
                    "Registre de preuves qui n'accepte une citation [fichier.md:Lx-Ly] que si elle correspond à un passage réellement récupéré",
                    "Critique hybride combinant des contrôles déterministes et une revue LLM affirmation par affirmation",
                    "Service FastAPI avec interface React affichant la trace de l'agent, tests entièrement hors ligne et banc d'évaluation versionné"
                ],
                "github": "https://github.com/hilalinabil/agentic-research-assistant-assigment",
                "demo": "#",
                "image": "assets/project19.svg"
            },
            {
                "title": "TicketFlow : Microservices Spring Cloud",
                "category": "Backend",
                "description": "Backend de billetterie d'événements composé de 7 microservices Spring Boot 4 / Spring Cloud avec passerelle API, découverte Eureka, Config Server adossé à Git, appels OpenFeign protégés par Resilience4j et événements Kafka.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 4",
                    "Spring Cloud Gateway",
                    "Eureka",
                    "Config Server",
                    "OpenFeign",
                    "Resilience4j",
                    "Apache Kafka",
                    "MySQL",
                    "Docker Compose"
                ],
                "features": [
                    "Gateway, Eureka et Config Server plus services client, événement, réservation et notification, chacun avec sa propre base",
                    "Orchestration des réservations via OpenFeign avec réservation atomique des places et compensation en cas d'échec",
                    "Un circuit breaker Resilience4j par dépendance, avec un indicateur de santé Actuator personnalisé pour Spring Boot 4",
                    "Événements Kafka (KRaft) consommés de façon idempotente, tests sans Docker et CI sur GitHub Actions"
                ],
                "github": "https://github.com/hilalinabil/project_spring_DSI_G1",
                "demo": "#",
                "image": "assets/project20.svg"
            },
            {
                "title": "Système de Gestion du Transport d'Entreprise (TMS)",
                "category": "Full Stack",
                "description": "Plateforme d'entreprise pour la gestion du transport et de la logistique avec architecture Spring Boot 3, Java 21, React, TypeScript, suivi temps réel et observabilité complète.",
                "technologies": [
                    "Java 21",
                    "Spring Boot 3",
                    "React.js",
                    "TypeScript",
                    "Docker Compose",
                    "Prometheus",
                    "Grafana",
                    "Leaflet",
                    "MySQL",
                    "JWT"
                ],
                "features": [
                    "Architecture monolithique modulaire (Spring Boot 3 / Java 21) avec microservices autonomes d'authentification et notification",
                    "Carte interactive de suivi des véhicules et missions en temps réel avec Leaflet et UI TypeScript",
                    "Sécurité d'entreprise RBAC avec jetons JWT et accès granulaire par rôles",
                    "Déploiement conteneurisé complet avec Docker Compose, Nginx, Prometheus et Grafana"
                ],
                "github": "https://github.com/hilalinabil/TransportMangingSystem-TMS-",
                "demo": "#",
                "image": "assets/project16.png"
            },
            {
                "title": "Système de Gestion de Tâches Sécurisé & Observabilité DevOps",
                "category": "Full Stack",
                "description": "Système de gestion de tâches conteneurisé avec architecture en couches, sécurité JWT/Helmet, isolation Docker et observabilité Prometheus.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MySQL 8",
                    "Docker",
                    "Nginx",
                    "Prometheus",
                    "Node Exporter",
                    "JWT",
                    "Helmet"
                ],
                "features": [
                    "Architecture Node.js / Express en couches avec persistance MySQL 8 et validation de schéma",
                    "Sécurité applicative renforcée via Helmet, bcryptjs, express-validator et authentification JWT",
                    "Configuration Docker Compose de production avec reverse proxy Nginx et tests de santé",
                    "Observabilité Prometheus & Node Exporter pour le suivi des métriques d'infrastructure"
                ],
                "github": "https://github.com/hilalinabil/devops-task-manager",
                "demo": "#",
                "image": "assets/project17.png"
            },
            {
                "title": "Gestion de Réseau de Fibre Optique SIG",
                "category": "Full Stack",
                "description": "Une plateforme sécurisée de topologie géographique en temps réel avec contrôle d'accès basé sur les rôles et tableau de bord analytique pour la gestion des infrastructures télécom.",
                "technologies": [
                    "Spring Boot 3",
                    "MongoDB",
                    "React.js",
                    "Leaflet",
                    "Tailwind CSS 4",
                    "Docker"
                ],
                "features": [
                    "Cartographie SIG utilisant Leaflet et OpenStreetMap avec des nœuds lumineux SVG en temps réel",
                    "Couche de sécurité RBAC à base d'états avec Spring Security et JSON Web Tokens (JWT)",
                    "Tableau de bord d'analyse réseau en temps réel utilisant Recharts pour le suivi de l'utilisation et de la capacité",
                    "Journal d'audit administratif persistant pour le suivi des activités de terrain et des coupures de fibre"
                ],
                "github": "https://github.com/hilalinabil/telecom_application",
                "demo": "#",
                "image": "assets/project1.png"
            },
            {
                "title": "Cœur E-Commerce Clean Architecture",
                "category": "Backend",
                "description": "Une API REST backend d'entreprise pour une plateforme e-commerce conçue selon les principes de Clean Architecture et DDD.",
                "technologies": [
                    "Spring Boot 3",
                    "Java 17",
                    "Spring Security",
                    "JWT",
                    "Spring Data JPA",
                    "MySQL",
                    "H2",
                    "Maven"
                ],
                "features": [
                    "Clean Architecture à 4 couches indépendantes (Domaine, Cas d'utilisation, Infrastructure, Présentation)",
                    "Authentification et autorisation JWT avec contrôle d'accès granulaire basé sur les rôles",
                    "Gestion de machine à états pour les commandes avec requêtes de catalogue dynamiques",
                    "Support de double profil de persistance pour les tests H2 et la production MySQL"
                ],
                "github": "https://github.com/hilalinabil/realPrjt_backend",
                "demo": "#",
                "image": "assets/project2.png"
            },
            {
                "title": "Plateforme Freelance Propulsée par l'IA",
                "category": "Full Stack",
                "description": "Une plateforme moderne de mise en relation de freelances et clients intégrant un algorithme de matching IA et une interface glassmorphic.",
                "technologies": [
                    "Spring Boot 3",
                    "FastAPI",
                    "Python",
                    "MySQL",
                    "Bootstrap 5",
                    "Thymeleaf",
                    "JavaScript"
                ],
                "features": [
                    "Architecture backend polyglotte combinant la logique métier Spring Boot et le service IA FastAPI",
                    "Moteur de recommandation IA évaluant la similarité vectorielle des compétences",
                    "Interface web responsive en style Glassmorphism avec Thymeleaf et Bootstrap 5",
                    "Tableaux de bord dédiés pour les publications de projets et la soumission de propositions"
                ],
                "github": "https://github.com/hilalinabil/freelance_Plat",
                "demo": "#",
                "image": "assets/project3.png"
            },
            {
                "title": "Moteur de Facturation à Architecture Hexagonale",
                "category": "Backend",
                "description": "Moteur de facturation axé sur le domaine conçu avec l'Architecture Hexagonale (Ports et Adaptateurs) pour les opérations financières.",
                "technologies": [
                    "Spring Boot 3",
                    "Java 17",
                    "Spring Data JPA",
                    "H2 Database",
                    "REST API",
                    "Maven"
                ],
                "features": [
                    "Architecture Hexagonale isolant le domaine des frameworks externes via Ports & Adaptateurs",
                    "Moteurs automatisés de génération de factures PDF et de calcul de taxes",
                    "API RESTful complète pour le cycle de vie des factures (Brouillon, Envoyée, Payée, En retard)",
                    "Couverture de tests unitaires et d'intégration pour les règles métier"
                ],
                "github": "https://github.com/hilalinabil/invoice_management",
                "demo": "#",
                "image": "assets/project4.png"
            },
            {
                "title": "API de Gestion de Tâches Améliorée par l'IA",
                "category": "Backend",
                "description": "API RESTful intégrant OpenAI GPT-4o-mini pour la catégorisation automatique, l'estimation de priorité et la décomposition intelligente de tâches.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "OpenAI API",
                    "JWT",
                    "ES6 Modules"
                ],
                "features": [
                    "Intégration d'OpenAI GPT-4o-mini pour le résumé intelligent et le tagging automatique",
                    "Sessions utilisateur authentifiées par JWT avec chiffrement des mots de passe bcrypt",
                    "Modèles Mongoose MongoDB avec validation et optimisation des index",
                    "Pattern modulaire contrôleur-service-dépôt avec gestion globale des erreurs"
                ],
                "github": "https://github.com/hilalinabil/task_manager_AI",
                "demo": "#",
                "image": "assets/project5.png"
            },
            {
                "title": "API REST de Gestion de Tâches avec JWT",
                "category": "Backend",
                "description": "API backend robuste sous Node.js, Express et MongoDB avec authentification sécurisée par jetons JWT et opérations CRUD.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcryptjs",
                    "CORS",
                    "dotenv"
                ],
                "features": [
                    "Workflows d'inscription et de connexion sécurisés avec jetons JWT et hachage bcrypt",
                    "Modèles de schéma Mongoose MongoDB avec dissociation des tâches par utilisateur",
                    "Endpoints RESTful protégés via middlewares d'authentification personnalisés",
                    "Suite de tests complète sous Postman/Insomnia pour validation"
                ],
                "github": "https://github.com/hilalinabil/task_manager_backend",
                "demo": "#",
                "image": "assets/project18.png"
            },
            {
                "title": "Optimiseur de Trajets d'Entrepôt Intelligent (Q-Learning)",
                "category": "Full Stack",
                "description": "Application de bureau de gestion d'entrepôt intégrant l'apprentissage par renforcement Q-Learning pour calculer des itinéraires d'extraction optimaux.",
                "technologies": [
                    "Python 3",
                    "PyQt5",
                    "Q-Learning AI",
                    "SQLite",
                    "MongoDB",
                    "PostgreSQL",
                    "Pandas"
                ],
                "features": [
                    "Agent Q-Learning calculant les chemins les plus courts dans une grille d'entrepôt complexe",
                    "Application de bureau PyQt5 supportant des connexions multi-bases de données via le pattern Factory",
                    "Exécution en arrière-plan avec QThread pour éviter tout blocage de l'interface",
                    "Pipeline d'analyse et d'exportation avec Pandas et génération de fichiers Excel"
                ],
                "github": "https://github.com/hilalinabil/stage",
                "demo": "#",
                "image": "assets/project6.png"
            },
            {
                "title": "Application de Bureau de Gestion Hospitalière",
                "category": "Full Stack",
                "description": "Système de gestion de bureau pour établissements de santé couvrant le suivi des patients, la prise de rendez-vous et la planification des médecins.",
                "technologies": [
                    "Java",
                    "JavaFX",
                    "Hibernate ORM",
                    "JPA",
                    "MySQL",
                    "Maven",
                    "Lombok"
                ],
                "features": [
                    "Interface graphique JavaFX moderne avec styles personnalisés et navigation fluide",
                    "Couche de persistance Hibernate ORM avec migration automatique et gestion des transactions",
                    "Suivi complet des dossiers médicaux, ordonnances et rendez-vous des patients",
                    "Authentification basée sur les rôles pour Médecins, Infirmiers et Administrateurs"
                ],
                "github": "https://github.com/hilalinabil/Javafx",
                "demo": "#",
                "image": "assets/project7.png"
            },
            {
                "title": "Backend d'Application de Chat Temps Réel",
                "category": "Backend",
                "description": "Service backend évolutif permettant la messagerie instantanée, la souscription aux salons, le suivi de présence et l'historique des messages.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "Socket.IO",
                    "MongoDB",
                    "Mongoose",
                    "Zod",
                    "JWT"
                ],
                "features": [
                    "Communication WebSocket bidirectionnelle avec Socket.IO pour une latence zéro",
                    "Validation de schéma Zod garantissant l'intégrité des types de données entrantes",
                    "Stockage persistant MongoDB pour l'historique des conversations et les index",
                    "Middleware d'authentification JWT sécurisant la poignée de main des sockets"
                ],
                "github": "https://github.com/hilalinabil/chat_backend",
                "demo": "#",
                "image": "assets/project8.png"
            },
            {
                "title": "Visualiseur Interactif de Diagrammes Mermaid",
                "category": "Frontend",
                "description": "Visualiseur web interactif affichant dynamiquement des diagrammes d'architecture complexes, des schémas d'entrepôt et des flux de travail via Mermaid.js.",
                "technologies": [
                    "JavaScript (ES6+)",
                    "Mermaid.js",
                    "HTML5",
                    "CSS3",
                    "Intersection Observer"
                ],
                "features": [
                    "Rendu dynamique côté client de la syntaxe Mermaid en diagrammes SVG interactifs",
                    "Contrôles de zoom, de déplacement et de recherche pour l'exploration topologique",
                    "Support du changement de thème (Mode Sombre / Clair) avec redimensionnement adaptatif",
                    "Moteur de manipulation DOM sans dépendance externe en JavaScript pur"
                ],
                "github": "https://github.com/hilalinabil/Diagrams_repo",
                "demo": "#",
                "image": "assets/project9.png"
            },
            {
                "title": "Cœur d'API REST E-Commerce",
                "category": "Backend",
                "description": "API REST Node.js complète assurant la navigation dans le catalogue, la gestion du panier, le processus de commande et l'autorisation utilisateur.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JWT",
                    "bcryptjs"
                ],
                "features": [
                    "Endpoints RESTful pour Produits, Catégories, Paniers et Commandes Clients",
                    "Hachage de mot de passe Bcrypt et génération de jetons JWT pour les comptes clients",
                    "Pipelines d'agrégation MongoDB pour le filtrage dynamique des prix et catégories",
                    "Validation stricte des entrées et réponses JSON standardisées"
                ],
                "github": "https://github.com/hilalinabil/E-commerce",
                "demo": "#",
                "image": "assets/project10.png"
            },
            {
                "title": "Application Gestionnaire de Tâches React",
                "category": "Frontend",
                "description": "Une application moderne de gestion de tâches construite avec React, offrant la persistance des données, le filtrage et des statistiques de productivité.",
                "technologies": [
                    "React.js",
                    "JavaScript (ES6+)",
                    "CSS3",
                    "HTML5",
                    "localStorage API"
                ],
                "features": [
                    "Architecture d'état basée sur les Hooks React (useState, useEffect, useMemo) pour un rendu optimal",
                    "Synchronisation automatique localStorage assurant la conservation des données hors ligne",
                    "Statistiques de complétion en temps réel et visualisateurs par catégorie",
                    "Esthétique sombre avec animations fluides et micro-interactions"
                ],
                "github": "https://github.com/hilalinabil/frontend_task_manager",
                "demo": "#",
                "image": "assets/project11.png"
            },
            {
                "title": "Système de Gestion de Produits Symfony",
                "category": "Full Stack",
                "description": "Application web PHP d'entreprise pour la gestion de stock de produits développée avec Symfony 7, Doctrine ORM et Twig.",
                "technologies": [
                    "PHP 8.2",
                    "Symfony 7",
                    "Doctrine ORM",
                    "Twig",
                    "MySQL",
                    "Composer"
                ],
                "features": [
                    "Mise en œuvre du pattern MVC avec Symfony 7 et attributs de routage explicites",
                    "Relations d'entités Doctrine ORM avec scripts de migration de base de données",
                    "Vues Twig avec validation de formulaire côté serveur et messages flash",
                    "Opérations CRUD pour les produits, niveaux de stock et fournisseurs"
                ],
                "github": "https://github.com/hilalinabil/Prodprjt",
                "demo": "#",
                "image": "assets/project12.png"
            },
            {
                "title": "API de Gestion de Tâches Spring Boot",
                "category": "Backend",
                "description": "API REST légère et très performante développée avec Spring Boot et Spring Data JPA pour le suivi de tâches.",
                "technologies": [
                    "Java 17",
                    "Spring Boot 3",
                    "Spring Data JPA",
                    "Hibernate",
                    "H2 / MySQL",
                    "Maven"
                ],
                "features": [
                    "Fondation microservice Spring Boot 3 avec abstractions de dépôts Spring Data JPA",
                    "Identifiants d'entités UUID garantissant la compatibilité avec les systèmes distribués",
                    "Endpoints RESTful supportant la pagination, le tri et le filtrage par statut",
                    "Gestion complète des exceptions avec réponses d'erreur ErrorDetails"
                ],
                "github": "https://github.com/hilalinabil/Spring_prjt",
                "demo": "#",
                "image": "assets/project13.png"
            },
            {
                "title": "Système Bancaire Orienté Objet",
                "category": "Backend",
                "description": "Application console C++ illustrant les concepts fondamentaux de la Programmation Orientée Objet (POO) pour les opérations bancaires.",
                "technologies": [
                    "C++",
                    "Visual Studio",
                    "Principes POO",
                    "E/S Fichiers"
                ],
                "features": [
                    "Conception POO appliquant Encapsulation, Héritage, Polymorphisme et Abstraction",
                    "Gestion des comptes (Épargne & Courant) avec logique de dépôt, retrait et virement",
                    "Moteur de persistance basé sur fichiers pour les profils clients et journaux",
                    "Validation stricte des entrées évitant les erreurs de dépassement et transactions illégales"
                ],
                "github": "https://github.com/hilalinabil/OOP_BANK",
                "demo": "#",
                "image": "assets/project14.png"
            },
            {
                "title": "API RESTful CRUD Node.js",
                "category": "Backend",
                "description": "Structure de départ propre pour API REST Node.js & Express réalisant les opérations CRUD complètes avec intégration MongoDB.",
                "technologies": [
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "Mongoose",
                    "JavaScript (ES6+)"
                ],
                "features": [
                    "Configuration Express 5 avec architecture modulaire par contrôleurs",
                    "Définition de schémas Mongoose avec validation stricte de types",
                    "Configuration des variables d'environnement pour la sécurité des clés et URL de base de données",
                    "Validé avec les suites de collections Insomnia et Postman"
                ],
                "github": "https://github.com/hilalinabil/crud_api",
                "demo": "#",
                "image": "assets/project15.png"
            }
        ],
        "experiences": [
            {
                "position": "Stagiaire Développeur Full Stack & DevOps",
                "company": "Nour Focus",
                "companyLink": "https://nourfocus.com/?lang=en",
                "duration": "Juil 2026 - Août 2026",
                "description": "Conception et développement d'une plateforme d'entreprise pour la gestion du transport et de la logistique (TMS) permettant la centralisation de la flotte, des chauffeurs et des missions.",
                "achievements": [
                    "Implémentation d'une architecture monolithique modulaire (Spring Boot 3, Java 21) couplée à des microservices autonomes d'authentification (JWT/RBAC) et de notifications.",
                    "Développement d'une interface web réactive (React, TypeScript, Material UI) avec intégration de cartes interactives (Leaflet) pour le suivi des véhicules et missions en temps réel.",
                    "Mise en place d'une infrastructure conteneurisée (Docker Compose, Nginx) et intégration d'une pile d'observabilité complète (Prometheus, Grafana, Spring Actuator)."
                ]
            },
            {
                "position": "Ingénieur Prompt (Freelance)",
                "company": "Indépendant / À distance",
                "duration": "Oct 2024 - Janv 2025",
                "description": "Conception, structuration et évaluation d'architectures de prompts et d'instructions système complexes pour générer des données structurées au format JSON via des modèles de langage (LLM).",
                "achievements": [
                    "Création de prompts de production hautement structurés en appliquant des techniques avancées (Few-Shot learning, Chain-of-Thought, contraintes système) pour garantir des sorties déterministes et de haute qualité.",
                    "Définition et validation de schémas JSON stricts pour les entrées et sorties des modèles, assurant l'intégrité des données et éliminant les erreurs de parsing en production.",
                    "Évaluation rigoureuse des réponses des modèles à travers l'analyse de métriques de performance, réduisant de manière significative le taux d'hallucinations et la latence.",
                    "Optimisation de la consommation de tokens et de la fenêtre de contexte grâce à l'enchaînement de prompts (prompt chaining) et au réglage fin des instructions système."
                ]
            },
            {
                "position": "Stagiaire en Ingénierie Logicielle",
                "company": "Entreprise de Transport",
                "duration": "Juil 2024 - Sept 2024",
                "description": "Développement d'une application de bureau intelligente pour la gestion d'entrepôt et l'optimisation des trajets afin de réduire les coûts logistiques.",
                "achievements": [
                    "Conception et implémentation d'un tableau de bord de bureau PyQt5 supportant SQLite, MongoDB, MySQL et PostgreSQL via le pattern Factory.",
                    "Intégration d'algorithmes d'apprentissage par renforcement Q-Learning pour l'optimisation des trajets, réduisant la distance parcourue.",
                    "Mise en œuvre de threads de travail en arrière-plan avec QThread pour assurer une interface graphique réactive lors de calculs lourds."
                ]
            }
        ],
        "education": [
            {
                "degree": "Diplôme d'Ingénieur en Informatique et Génie Logiciel",
                "university": "École Marocaine des Sciences de l'Ingénieur (EMSI), Casablanca",
                "duration": "2024 - Présent",
                "coursework": [
                    "Génie Logiciel",
                    "Développement Full-Stack",
                    "Bases de Données & ORM",
                    "Architecture Propre",
                    "Conception Système"
                ]
            },
            {
                "degree": "Génie Systèmes Énergétiques",
                "university": "École Nationale Supérieure d'Arts et Métiers (ENSAM), Rabat",
                "duration": "2022 - 2024",
                "coursework": [
                    "Ingénierie des Systèmes",
                    "Modélisation Mathématique",
                    "Thermodynamique",
                    "Analyse Numérique",
                    "Systèmes de Contrôle"
                ]
            },
            {
                "degree": "Classes Préparatoires aux Grandes Écoles (CPGE) - PSI",
                "university": "Lycée Mohammed V, Casablanca",
                "duration": "2019 - 2022",
                "coursework": [
                    "Mathématiques Approfondies",
                    "Physique & Chimie",
                    "Sciences de l'Ingénieur",
                    "Bases de l'Informatique"
                ]
            },
            {
                "degree": "Baccalauréat en Sciences Mathématiques-A (Mention: Bien)",
                "university": "Lycée JAFAAR EL FASSI EL FIHRI, Casablanca",
                "duration": "2019",
                "coursework": [
                    "Mathématiques Approfondies",
                    "Physique & Chimie",
                    "Français & Anglais"
                ]
            }
        ],
        "certifications": [
            {
                "title": "Python for Data Science, AI & Development",
                "issuer": "IBM (Coursera)",
                "date": "Déc 2023",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_python_ds_ibm"
            },
            {
                "title": "Interactivity with JavaScript",
                "issuer": "University of Michigan (Coursera)",
                "date": "Janv 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_js_interactivity_michigan"
            },
            {
                "title": "The Unix Workbench",
                "issuer": "Johns Hopkins University (Coursera)",
                "date": "Janv 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_unix_workbench_jhu"
            },
            {
                "title": "Introduction à la programmation orientée objet (en C++)",
                "issuer": "EPFL (Coursera)",
                "date": "Janv 2025",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_cpp_oop_epfl"
            },
            {
                "title": "Introduction to Big Data",
                "issuer": "University of California San Diego (Coursera)",
                "date": "Juin 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_intro_big_data_ucsd"
            },
            {
                "title": "Agile Project Management",
                "issuer": "Google (Coursera)",
                "date": "Juin 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_project_managementt"
            },
            {
                "title": "Introduction to Red Hat Enterprise Linux Administration",
                "issuer": "Red Hat (Coursera)",
                "date": "Oct 2026",
                "link": "https://www.coursera.org/account/accomplishments/verify/cert_Linux_Admn"
            }
        ]
    }
};

const uiTranslations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-skills": "Skills",
        "nav-experience": "Experience",
        "nav-projects": "Projects",
        "nav-education": "Education",
        "nav-certifications": "Certifications",
        "nav-achievements": "Achievements",
        "nav-contact": "Contact",
        "hero-availability": "Available for Select Opportunities",
        "hero-greeting": "Hello, I'm",
        "hero-contact-btn": "Contact Me",
        "hero-projects-btn": "View Projects",
        "about-title": "About Me",
        "about-subtitle": "Biography & Core Competency Metrics",
        "about-lead": "Who I am & What I do",
        "about-bio-secondary": "With an engineering background in Informatique et Génie Logiciel from EMSI Casablanca, I have completed software engineering internships and projects where I designed database architectures and implemented Q-learning optimization solvers. I am passionate about applying clean code principles, Hexagonal Architecture, and Domain-Driven Design to build robust enterprise-grade applications.",
        "skills-title": "My Skills",
        "skills-subtitle": "Core technical stack categorized by domain expertise",
        "skills-tab-all": "All Skills",
        "skills-tab-frontend": "Frontend",
        "skills-tab-backend": "Backend",
        "skills-tab-database": "Database",
        "skills-tab-cloud": "Cloud",
        "skills-tab-devops": "DevOps",
        "skills-tab-observability": "Observability",
        "skills-tab-security": "Security",
        "skills-tab-architecture": "Architecture",
        "skills-tab-ai": "AI & ML",
        "skills-tab-tools": "Tools",
        "experience-title": "Professional Experience",
        "experience-subtitle": "My professional career path and key contributions",
        "projects-title": "Featured Projects",
        "projects-subtitle": "A curated collection of my recent software and open-source work",
        "projects-filter-all": "All",
        "projects-filter-frontend": "Frontend",
        "projects-filter-backend": "Backend",
        "projects-filter-fullstack": "Full Stack",
        "education-title": "Education",
        "education-subtitle": "Academic foundations and credentials",
        "certifications-title": "Certifications",
        "certifications-subtitle": "Professional credentials and specializations",
        "achievements-title": "Achievements",
        "achievements-subtitle": "Awards, hackathons, and global highlights",
        "contact-title": "Contact Me",
        "contact-subtitle": "Let's discuss new projects, collaboration, or select positions",
        "contact-connect": "Let's Connect",
        "contact-desc": "Feel free to reach out. I will respond within 24 business hours to discuss your engineering goals or project scope.",
        "contact-email-label": "Email",
        "contact-phone-label": "Phone",
        "contact-location-label": "Location",
        "contact-social-label": "Find me on",
        "contact-success-title": "Message Sent Successfully!",
        "contact-success-desc": "Thank you. Your message has been transmitted and I will review it shortly.",
        "form-label-name": "Full Name",
        "form-placeholder-name": "Sarah Jenkins",
        "form-error-name": "Please provide your full name.",
        "form-label-email": "Email Address",
        "form-placeholder-email": "sarah@company.com",
        "form-error-email": "Please provide a valid email address.",
        "form-label-subject": "Subject",
        "form-placeholder-subject": "Select Project Discussion",
        "form-error-subject": "Please enter a message subject.",
        "form-label-message": "Message",
        "form-placeholder-message": "Hi Nabil, I'd love to chat about...",
        "form-error-message": "Please write a message content.",
        "form-submit-btn": "Send Message",
        "footer-rights": "All Rights Reserved."
    },
    fr: {
        "nav-home": "Accueil",
        "nav-about": "À propos",
        "nav-skills": "Compétences",
        "nav-experience": "Expérience",
        "nav-projects": "Projets",
        "nav-education": "Éducation",
        "nav-certifications": "Certifications",
        "nav-achievements": "Distinctions",
        "nav-contact": "Contact",
        "hero-availability": "Disponible pour de nouvelles opportunités",
        "hero-greeting": "Bonjour, je suis",
        "hero-contact-btn": "Contactez-moi",
        "hero-projects-btn": "Voir mes projets",
        "about-title": "À propos de moi",
        "about-subtitle": "Biographie et indicateurs de compétences clés",
        "about-lead": "Qui je suis et ce que je fais",
        "about-bio-secondary": "Diplômé en Informatique et Génie Logiciel de l'EMSI Casablanca, j'ai réalisé des projets et stages en ingénierie logicielle où j'ai conçu des architectures de bases de données et implémenté des solveurs d'optimisation par Q-learning. Je suis passionné par l'application des principes de code propre, de l'architecture hexagonale et de la conception guidée par le domaine (DDD) pour concevoir des applications d'entreprise robustes.",
        "skills-title": "Mes compétences",
        "skills-subtitle": "Stack technique principale catégorisée par domaine d'expertise",
        "skills-tab-all": "Toutes",
        "skills-tab-frontend": "Frontend",
        "skills-tab-backend": "Backend",
        "skills-tab-database": "Bases de données",
        "skills-tab-cloud": "Cloud",
        "skills-tab-devops": "DevOps",
        "skills-tab-observability": "Observabilité",
        "skills-tab-security": "Sécurité",
        "skills-tab-architecture": "Architecture",
        "skills-tab-ai": "IA & ML",
        "skills-tab-tools": "Outils",
        "experience-title": "Expérience professionnelle",
        "experience-subtitle": "Mon parcours professionnel et mes contributions clés",
        "projects-title": "Projets vedettes",
        "projects-subtitle": "Une sélection de mes travaux logiciels récents et open-source",
        "projects-filter-all": "Tout",
        "projects-filter-frontend": "Frontend",
        "projects-filter-backend": "Backend",
        "projects-filter-fullstack": "Full Stack",
        "education-title": "Éducation",
        "education-subtitle": "Parcours académique et diplômes",
        "certifications-title": "Certifications",
        "certifications-subtitle": "Titres professionnels et spécialisations",
        "achievements-title": "Distinctions",
        "achievements-subtitle": "Prix, hackathons et faits marquants",
        "contact-title": "Contactez-moi",
        "contact-subtitle": "Discutons de nouveaux projets, collaborations ou opportunités de poste",
        "contact-connect": "Connectons-nous",
        "contact-desc": "N'hésitez pas à me contacter. Je vous répondrai sous 24 heures pour discuter de vos objectifs d'ingénierie ou de la portée de votre projet.",
        "contact-email-label": "E-mail",
        "contact-phone-label": "Téléphone",
        "contact-location-label": "Localisation",
        "contact-social-label": "Retrouvez-moi sur",
        "contact-success-title": "Message envoyé avec succès !",
        "contact-success-desc": "Merci. Votre message a été transmis et je l'examinerai sous peu.",
        "form-label-name": "Nom complet",
        "form-placeholder-name": "Sarah Jenkins",
        "form-error-name": "Veuillez fournir votre nom complet.",
        "form-label-email": "Adresse e-mail",
        "form-placeholder-email": "sarah@entreprise.com",
        "form-error-email": "Veuillez fournir une adresse e-mail valide.",
        "form-label-subject": "Objet",
        "form-placeholder-subject": "Sujet de discussion du projet",
        "form-error-subject": "Veuillez saisir l'objet de votre message.",
        "form-label-message": "Message",
        "form-placeholder-message": "Bonjour Nabil, j'aimerais discuter de...",
        "form-error-message": "Veuillez rédiger le contenu de votre message.",
        "form-submit-btn": "Envoyer le message",
        "footer-rights": "Tous droits réservés."
    }
};

let currentLang = localStorage.getItem("portfolio-lang") || "en";

/**
 * ==========================================================================
 * APPLICATION LOGIC & DYNAMIC RENDERING
 * ==========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    // Initialize UI Interactions
    initParticlesBackground();
    initThemeSwitcher();
    initMobileNavigation();
    initHeaderScrollSpy();
    initScrollReveal();
    initSkillsFilter();
    initProjectsFilter();
    initTestimonialsSlider();
    initContactFormValidation();

    // Initialize Language Switcher listeners
    const langBtns = document.querySelectorAll(".lang-btn");
    langBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.getAttribute("data-lang");
            if (lang !== currentLang) {
                switchLanguage(lang);
            }
        });
    });

    // Bootstraps language on load
    switchLanguage(currentLang);
});

function translateUI(lang) {
    // Translate elements with data-i18n attribute
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (uiTranslations[lang] && uiTranslations[lang][key]) {
            el.innerHTML = uiTranslations[lang][key];
        }
    });

    // Translate input placeholders with data-i18n-placeholder attribute
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    placeholders.forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (uiTranslations[lang] && uiTranslations[lang][key]) {
            el.placeholder = uiTranslations[lang][key];
        }
    });
}

function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio-lang", lang);
    document.documentElement.setAttribute("lang", lang);

    // Render data structures
    renderPortfolioInfo();
    renderStats();
    renderSkills();
    renderTimeline();
    renderProjects();
    renderEducation();
    renderCertifications();
    renderAchievements();

    // Translate static UI elements
    translateUI(lang);

    // Update active class on segmented control switcher buttons
    const langBtns = document.querySelectorAll(".lang-btn");
    langBtns.forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    // Re-initialize Lucide icons on newly rendered dynamic content
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Apply current tab filters to the newly rendered items
    applyCurrentFilters();
}

function applyCurrentFilters() {
    // Skills filter apply
    const activeSkillTab = document.querySelector(".skills-tab-btn.active");
    if (activeSkillTab) {
        const filter = activeSkillTab.getAttribute("data-category");
        const skillCards = document.querySelectorAll(".skill-card");
        skillCards.forEach(card => {
            const category = card.getAttribute("data-skill-category");
            if (filter === "all" || filter === category) {
                card.style.display = "flex";
                card.style.opacity = "1";
                card.style.transform = "translateY(0) scale(1)";
            } else {
                card.style.display = "none";
                card.style.opacity = "0";
                card.style.transform = "translateY(15px) scale(0.95)";
            }
        });
    }

    // Projects filter apply
    const activeProjectFilter = document.querySelector(".project-filter-btn.active");
    if (activeProjectFilter) {
        const filterValue = activeProjectFilter.getAttribute("data-filter");
        const projectCards = document.querySelectorAll(".project-card");
        projectCards.forEach(card => {
            const cardCategory = card.getAttribute("data-project-category");
            if (filterValue === "all" || filterValue === cardCategory) {
                card.style.display = "flex";
                card.style.opacity = "1";
                card.style.transform = "translateY(0) scale(1)";
            } else {
                card.style.display = "none";
                card.style.opacity = "0";
                card.style.transform = "translateY(15px) scale(0.95)";
            }
        });
    }
}

/**
 * --------------------------------------------------------------------------
 * RENDER METADATA & PROFILE TEXTS
 * --------------------------------------------------------------------------
 */
function renderPortfolioInfo() {
    const data = portfolioData[currentLang];

    // Dynamic text injections
    document.title = `${data.fullName} | ${data.title}`;

    // Set meta tag details dynamically if elements exist
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.content = data.bio;

    // Header/Hero elements
    const heroName = document.getElementById("hero-name");
    const heroTitle = document.getElementById("hero-title");
    const heroBio = document.getElementById("hero-bio");

    if (heroName) heroName.textContent = data.fullName;
    if (heroTitle) heroTitle.textContent = data.title;
    if (heroBio) heroBio.textContent = data.bio;

    // About/Bio
    const aboutBio = document.getElementById("about-bio");
    if (aboutBio) aboutBio.textContent = data.bio;

    // Contact Panel info
    const contactEmail = document.getElementById("contact-email");
    const contactPhone = document.getElementById("contact-phone");
    const contactLocation = document.getElementById("contact-location");
    const contactGithub = document.getElementById("contact-github");
    const contactLinkedin = document.getElementById("contact-linkedin");

    if (contactEmail) {
        contactEmail.textContent = data.email;
        contactEmail.href = `mailto:${data.email}`;
    }
    if (contactPhone) {
        contactPhone.textContent = data.phone;
        contactPhone.href = `tel:${data.phone.replace(/[^+\d]/g, '')}`;
    }
    if (contactLocation) contactLocation.textContent = data.location;
    if (contactGithub) contactGithub.href = data.github;
    if (contactLinkedin) contactLinkedin.href = data.linkedin;

    // Footer
    const footerName = document.getElementById("footer-name");
    const footerYear = document.getElementById("footer-year");
    const footerGithub = document.getElementById("footer-github");
    const footerLinkedin = document.getElementById("footer-linkedin");

    if (footerName) footerName.textContent = data.fullName;
    if (footerYear) footerYear.textContent = new Date().getFullYear();
    if (footerGithub) footerGithub.href = data.github;
    if (footerLinkedin) footerLinkedin.href = data.linkedin;
}

/**
 * --------------------------------------------------------------------------
 * RENDER METRIC CARDS
 * --------------------------------------------------------------------------
 */
function renderStats() {
    const container = document.getElementById("stats-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.stats.map(stat => `
        <div class="stat-card">
            <div class="stat-value gradient-text">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER SKILLS SECTION
 * --------------------------------------------------------------------------
 */
function renderSkills() {
    const container = document.getElementById("skills-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.skills.map(skill => {
        const catKey = skill.category.toLowerCase();
        const displayCategory = categoryTranslations[currentLang][catKey] || skill.category;
        const displayProficiency = currentLang === 'fr' ? 'Maîtrise' : 'Proficiency';

        return `
            <div class="skill-card" data-skill-category="${skill.category.toLowerCase()}">
                <div class="skill-card-header">
                    <div class="skill-icon-wrapper">
                        <i data-lucide="${skill.icon || 'code-2'}"></i>
                    </div>
                    <div class="skill-name">${skill.name}</div>
                    <div class="skill-category">${displayCategory}</div>
                </div>
                <div class="skill-level-row">
                    <span>${displayProficiency}</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="skill-bar-outer">
                    <div class="skill-bar-inner" data-level="${skill.level}"></div>
                </div>
            </div>
        `;
    }).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER TIMELINE (EXPERIENCE)
 * --------------------------------------------------------------------------
 */
function renderTimeline() {
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.experiences.map((exp, index) => {
        const achievementsList = exp.achievements.map(ach => `<li>${ach}</li>`).join("");

        return `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <div class="timeline-header">
                        <div class="timeline-title-row">
                            <h4 class="timeline-role">${exp.position}</h4>
                            <span class="timeline-company">${exp.companyLink ? `<a href="${exp.companyLink}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline; text-underline-offset: 3px;">${exp.company}</a>` : exp.company}</span>
                        </div>
                        <span class="timeline-date">${exp.duration}</span>
                    </div>
                    <p class="timeline-desc">${exp.description}</p>
                    <ul class="timeline-achievements">
                        ${achievementsList}
                    </ul>
                </div>
            </div>
        `;
    }).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER FEATURED PROJECTS
 * --------------------------------------------------------------------------
 */
function renderProjects() {
    const container = document.getElementById("projects-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    const projCatTranslations = {
        en: { "Full Stack": "Full Stack", "Backend": "Backend", "Frontend": "Frontend" },
        fr: { "Full Stack": "Full Stack", "Backend": "Backend", "Frontend": "Frontend" }
    };

    container.innerHTML = data.projects.map(proj => {
        const tags = proj.technologies.map(tag => `<span class="tech-tag">${tag}</span>`).join("");
        const features = proj.features.map(f => `
            <li>
                <i data-lucide="check" class="icon-sm"></i>
                <span>${f}</span>
            </li>
        `).join("");

        const filterCategory = proj.category.toLowerCase().replace(/\s+/g, '');
        const displayProjCat = projCatTranslations[currentLang][proj.category] || proj.category;
        const liveDemoLabel = currentLang === 'fr' ? 'Démo Live' : 'Live Demo';

        return `
            <div class="project-card" data-project-category="${filterCategory}">
                <div class="project-image-container">
                    <span class="badge badge-glow project-category-badge">${displayProjCat}</span>
                    <img src="${proj.image}" alt="${proj.title}" class="project-img">
                </div>
                <div class="project-info">
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    
                    <ul class="project-features-list">
                        ${features}
                    </ul>
                    
                    <div class="project-tech-tags">
                        ${tags}
                    </div>
                    
                    <div class="project-actions">
                        <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-icon"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                            <span>GitHub</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER ACADEMIC DETAILS
 * --------------------------------------------------------------------------
 */
function renderEducation() {
    const container = document.getElementById("education-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.education.map(edu => {
        const courses = edu.coursework.map(c => `<span class="course-tag">${c}</span>`).join("");
        const courseworkTitle = currentLang === 'fr' ? 'Matières clés' : 'Key Coursework';

        return `
            <div class="education-card">
                <div class="edu-header">
                    <div>
                        <h3 class="edu-title">${edu.degree}</h3>
                        <div class="edu-university">${edu.university}</div>
                    </div>
                    <span class="edu-year">${edu.duration}</span>
                </div>
                <div class="edu-coursework-title">${courseworkTitle}</div>
                <div class="edu-coursework-list">
                    ${courses}
                </div>
            </div>
        `;
    }).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER CERTIFICATION CARDS
 * --------------------------------------------------------------------------
 */
function renderCertifications() {
    const container = document.getElementById("certifications-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.certifications.map(cert => {
        const dateLabel = currentLang === 'fr' ? 'Délivré :' : 'Issued:';
        const verifyLabel = currentLang === 'fr' ? 'Vérifier le diplôme' : 'Verify Credential';

        return `
            <div class="cert-card">
                <h3 class="cert-title">${cert.title}</h3>
                <div class="cert-issuer">${cert.issuer}</div>
                <div class="cert-date">${dateLabel} ${cert.date}</div>
                <a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="cert-link">
                    <span>${verifyLabel}</span>
                    <i data-lucide="external-link" class="icon-xs"></i>
                </a>
            </div>
        `;
    }).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER METRIC/ACHIEVEMENT CARDS
 * --------------------------------------------------------------------------
 */
function renderAchievements() {
    const container = document.getElementById("achievements-container");
    if (!container) return;

    const data = portfolioData[currentLang];
    container.innerHTML = data.achievements.map(ach => `
        <div class="achievement-card">
            <span class="achievement-badge">${ach.category}</span>
            <h3 class="achievement-title">${ach.title}</h3>
            <div class="achievement-detail">${ach.detail}</div>
            <p class="achievement-desc">${ach.description}</p>
        </div>
    `).join("");
}

/**
 * --------------------------------------------------------------------------
 * RENDER TESTIMONIAL SLIDES
 * --------------------------------------------------------------------------
 */
function renderTestimonials() {
    const container = document.getElementById("testimonial-slider");
    if (!container) return;

    const data = portfolioData[currentLang];
    if (!data.testimonials) return;

    container.innerHTML = data.testimonials.map((test, index) => `
        <div class="testimonial-slide ${index === 0 ? 'active' : ''}">
            <div class="testimonial-quote-icon">“</div>
            <p class="testimonial-text">${test.text}</p>
            <div class="testimonial-author">
                <div class="testimonial-author-name">${test.name}</div>
                <div class="testimonial-author-meta">${test.position} at ${test.company}</div>
            </div>
        </div>
    `).join("");
}

/**
 * --------------------------------------------------------------------------
 * CANVASPARTICLE BACKGROUND GENERATION
 * Creates interactive glowing particles linked by proximity grids.
 * --------------------------------------------------------------------------
 */
function initParticlesBackground() {
    const canvas = document.getElementById("particle-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId = null;

    // Mouse coordinates
    let mouse = { x: null, y: null, radius: 120 };

    // Scale canvas to display dimensions
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    class Particle {
        constructor(x, y, vx, vy, radius, color) {
            this.x = x;
            this.y = y;
            this.vx = vx;
            this.vy = vy;
            this.radius = radius;
            this.color = color;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            // Keep speed boundaries
            if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
                this.vx = -this.vx;
            }
            if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
                this.vy = -this.vy;
            }

            // Standard physics movement
            this.x += this.vx;
            this.y += this.vy;

            // Interactive attraction to cursor
            if (mouse.x !== null && mouse.y !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    // Pull particle slightly towards cursor
                    this.x += dx * 0.015;
                    this.y += dy * 0.015;
                }
            }

            this.draw();
        }
    }

    function initParticles() {
        particles = [];
        // Calculate density based on viewport area
        const area = canvas.width * canvas.height;
        const numberOfParticles = Math.min(Math.floor(area / 16000), 80);

        // Match theme accents (electric blue, cyan, slate)
        const isDark = document.documentElement.classList.contains("dark-theme");
        const particleColor = isDark ? "rgba(59, 130, 246, 0.25)" : "rgba(37, 99, 235, 0.12)";

        for (let i = 0; i < numberOfParticles; i++) {
            let radius = Math.random() * 2 + 1;
            let x = Math.random() * (canvas.width - radius * 2) + radius;
            let y = Math.random() * (canvas.height - radius * 2) + radius;
            let vx = (Math.random() - 0.5) * 0.4;
            let vy = (Math.random() - 0.5) * 0.4;

            particles.push(new Particle(x, y, vx, vy, radius, particleColor));
        }
    }

    // Connect particles near each other with lines
    function connectParticles() {
        const isDark = document.documentElement.classList.contains("dark-theme");
        const lineColor = isDark ? "59, 130, 246" : "37, 99, 235";
        const maxDist = 140;

        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    // Set opacity based on distance proximity
                    let opacity = (1 - (dist / maxDist)) * 0.15;
                    ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
        connectParticles();

        animationId = requestAnimationFrame(animate);
    }

    // Set boundaries
    window.addEventListener("resize", resizeCanvas);

    // Hover listeners
    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Theme changes updates color settings
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
        setTimeout(initParticles, 150); // Small timeout to wait for theme class swap
    });

    resizeCanvas();
    animate();
}

/**
 * --------------------------------------------------------------------------
 * DARK/LIGHT MODE SWITCHER
 * --------------------------------------------------------------------------
 */
function initThemeSwitcher() {
    const themeToggle = document.getElementById("theme-toggle");
    if (!themeToggle) return;

    themeToggle.addEventListener("click", () => {
        const isDark = document.documentElement.classList.contains("dark-theme");
        if (isDark) {
            document.documentElement.classList.remove("dark-theme");
            localStorage.setItem("portfolio-theme", "light");
        } else {
            document.documentElement.classList.add("dark-theme");
            localStorage.setItem("portfolio-theme", "dark");
        }
    });
}

/**
 * --------------------------------------------------------------------------
 * MOBILE HAMBURGER NAVIGATION
 * --------------------------------------------------------------------------
 */
function initMobileNavigation() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navMenu = document.getElementById("mobile-nav-menu");

    if (!menuBtn || !navMenu) return;

    // Toggle menu
    menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.contains("open");
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when links are clicked
    const mobileLinks = navMenu.querySelectorAll(".mobile-nav-link");
    mobileLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close on window resize (if tablet expands to desktop)
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && navMenu.classList.contains("open")) {
            closeMenu();
        }
    });

    function openMenu() {
        menuBtn.classList.add("active");
        navMenu.classList.add("open");
        menuBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    function closeMenu() {
        menuBtn.classList.remove("active");
        navMenu.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = ""; // Re-enable scroll
    }
}

/**
 * --------------------------------------------------------------------------
 * SCROLLSPY NAVIGATION & SCROLL GLOWS
 * --------------------------------------------------------------------------
 */
function initHeaderScrollSpy() {
    const header = document.querySelector(".glass-header");
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    // Add scroll border/shadow when scrolled down
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = "var(--shadow-md)";
            header.style.borderBottomColor = "var(--border-medium)";
        } else {
            header.style.boxShadow = "none";
            header.style.borderBottomColor = "var(--border-light)";
        }
    });

    // Scrollspy navigation highlight
    const observerOptions = {
        root: null,
        rootMargin: "-25% 0px -65% 0px", // Trigger when section occupies center window
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute("id");

                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${activeId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * --------------------------------------------------------------------------
 * SCROLL REVEAL & SKILLS PERCENT BAR ANIMATIONS
 * --------------------------------------------------------------------------
 */
function initScrollReveal() {
    const revealSections = document.querySelectorAll(".scroll-reveal-section");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // If it is the skills section, animate the level bars inside
                if (entry.target.getAttribute("id") === "skills") {
                    animateSkillsBars();
                }

                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        root: null,
        threshold: 0.12 // Reveal slightly after entering screen
    });

    revealSections.forEach(sec => revealObserver.observe(sec));

    function animateSkillsBars() {
        const bars = document.querySelectorAll(".skill-bar-inner");
        bars.forEach(bar => {
            const level = bar.getAttribute("data-level");
            bar.style.width = `${level}%`;
        });
    }
}

function initSkillsFilter() {
    const tabBtns = document.querySelectorAll(".skills-tab-btn");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Swap active class
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-category");
            const skillCards = document.querySelectorAll(".skill-card");

            skillCards.forEach(card => {
                const category = card.getAttribute("data-skill-category");

                if (filter === "all" || filter === category) {
                    card.style.display = "flex";
                    // Brief timeout to trigger slide fade in effect
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0) scale(1)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(15px) scale(0.95)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300); // Sync with CSS transition
                }
            });
        });
    });
}

function initProjectsFilter() {
    const filterBtns = document.querySelectorAll(".project-filter-btn");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Active swap
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");
            const projectCards = document.querySelectorAll(".project-card");

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute("data-project-category");

                if (filterValue === "all" || filterValue === cardCategory) {
                    card.style.display = "flex";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0) scale(1)";
                    }, 50);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "translateY(15px) scale(0.95)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300);
                }
            });
        });
    });
}

/**
 * --------------------------------------------------------------------------
 * TESTIMONIAL SLIDER IMPLEMENTATION (TOUCH & CONTROLS)
 * --------------------------------------------------------------------------
 */
function initTestimonialsSlider() {
    const slides = document.querySelectorAll(".testimonial-slide");
    const dotsContainer = document.getElementById("slider-dots");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");

    if (slides.length === 0 || !dotsContainer) return;

    let currentIdx = 0;
    let autoPlayInterval = null;

    // Create Navigation Dots
    dotsContainer.innerHTML = Array.from({ length: slides.length }).map((_, i) => `
        <button class="slider-dot ${i === 0 ? 'active' : ''}" data-slide-index="${i}" aria-label="Go to testimonial slide ${i + 1}"></button>
    `).join("");

    const dots = dotsContainer.querySelectorAll(".slider-dot");

    function goToSlide(index) {
        // Wrap index around constraints
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        currentIdx = index;

        // Toggle active slides
        slides.forEach((slide, idx) => {
            slide.classList.toggle("active", idx === currentIdx);
        });

        // Toggle active dot classes
        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIdx);
        });
    }

    function nextSlide() {
        goToSlide(currentIdx + 1);
    }

    function prevSlide() {
        goToSlide(currentIdx - 1);
    }

    // Button Events
    nextBtn?.addEventListener("click", () => {
        nextSlide();
        resetAutoPlay();
    });

    prevBtn?.addEventListener("click", () => {
        prevSlide();
        resetAutoPlay();
    });

    // Dot Events
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const index = parseInt(dot.getAttribute("data-slide-index"));
            goToSlide(index);
            resetAutoPlay();
        });
    });

    // Auto Play loop
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // Pause on hover
    const wrapper = document.querySelector(".testimonial-slider-wrapper");
    wrapper?.addEventListener("mouseenter", () => clearInterval(autoPlayInterval));
    wrapper?.addEventListener("mouseleave", startAutoPlay);

    // Touch Swipe Event Support
    let startX = 0;
    wrapper?.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    wrapper?.addEventListener("touchend", (e) => {
        let endX = e.changedTouches[0].clientX;
        let deltaX = endX - startX;

        if (Math.abs(deltaX) > 50) { // Swipe threshold
            if (deltaX > 0) {
                prevSlide(); // Swipe right -> previous
            } else {
                nextSlide(); // Swipe left -> next
            }
            resetAutoPlay();
        }
    }, { passive: true });

    startAutoPlay();
}

/**
 * --------------------------------------------------------------------------
 * CONTACT FORM VALIDATION & SUCCESS FEEDBACK STATES
 * --------------------------------------------------------------------------
 */
function initContactFormValidation() {
    const form = document.getElementById("contact-form");
    const successBanner = document.getElementById("form-success-banner");

    if (!form || !successBanner) return;

    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const subjectInput = document.getElementById("form-subject");
    const messageInput = document.getElementById("form-message");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;

        // 1. Validate name
        if (nameInput.value.trim() === "") {
            invalidateField(nameInput);
            isValid = false;
        } else {
            validateField(nameInput);
        }

        // 2. Validate email structure
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            invalidateField(emailInput);
            isValid = false;
        } else {
            validateField(emailInput);
        }

        // 3. Validate subject
        if (subjectInput.value.trim() === "") {
            invalidateField(subjectInput);
            isValid = false;
        } else {
            validateField(subjectInput);
        }

        // 4. Validate message
        if (messageInput.value.trim() === "") {
            invalidateField(messageInput);
            isValid = false;
        } else {
            validateField(messageInput);
        }

        // If form valid, mock submission success feedback
        if (isValid) {
            // Disable button, show loading animation
            const submitBtn = document.getElementById("submit-btn");
            const btnSpan = submitBtn.querySelector("span");
            const btnIcon = submitBtn.querySelector("i");

            if (submitBtn) {
                submitBtn.disabled = true;
                if (btnSpan) btnSpan.textContent = currentLang === "fr" ? "Envoi en cours..." : "Sending...";
            }

            // Simulate server network request delay
            setTimeout(() => {
                // Hide form content and show success state
                form.style.display = "none";
                successBanner.style.display = "flex";
                successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                // Reset inputs
                form.reset();

                // Re-enable form visibility after 6 seconds
                setTimeout(() => {
                    successBanner.style.display = "none";
                    form.style.display = "block";
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        if (btnSpan) btnSpan.textContent = uiTranslations[currentLang]["form-submit-btn"];
                    }
                }, 6000);

            }, 1200);
        }
    });

    // Helper functions to manage border styles on input nodes
    function invalidateField(inputElement) {
        const group = inputElement.closest(".form-control-group");
        if (group) group.classList.add("invalid");
    }

    function validateField(inputElement) {
        const group = inputElement.closest(".form-control-group");
        if (group) group.classList.remove("invalid");
    }

    // Input listeners to reset error highlights on focus typing
    const inputs = [nameInput, emailInput, subjectInput, messageInput];
    inputs.forEach(input => {
        input.addEventListener("input", () => validateField(input));
    });
}
