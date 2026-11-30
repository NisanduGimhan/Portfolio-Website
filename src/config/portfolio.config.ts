/**
 * =============================================================================
 * PORTFOLIO TEMPLATE CONFIGURATION
 * =============================================================================
 * 
 * Easily customize this entire portfolio by changing the values in this file!
 * All fields are strongly typed, so your IDE will provide autocomplete.
 * 
 * Sections included:
 * - siteConfig: Meta tags, site title, header branding
 * - navConfig: Header navigation links
 * - profileConfig: Name, avatar, bio tagline, resume link, socials
 * - employmentConfig: List of companies/roles (used in Home & Employment pages)
 * - projectsConfig: List of projects (used in Home & Projects pages)
 * - aboutConfig: Long-form bio, highlights, scuba/underwater photo gallery
 * - contactConfig: Email, payment options, and client portal info
 * - footerConfig: Footer links, copyright notice
 */

export interface NavItem {
    label: string;
    href: string;
    isExternal?: boolean;
    isButton?: boolean;
}

export interface SocialLinks {
    email?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
}

export interface EmploymentItem {
    id: string;
    company: string;
    slug: string;
    role: string;
    period: string;
    date: string;
    description: string;
    image: string;
    url?: string;
    featured?: boolean;
    fullContent?: {
        overview?: string;
        paragraphs?: string[];
        sourceLink?: string;
        images?: string[];
    };
}

export interface ProjectItem {
    id: string;
    title: string;
    slug: string;
    category?: string;
    date: string;
    description: string;
    image: string;
    featured?: boolean;
    url?: string;
    videoUrl?: string;
    fullContent?: {
        role?: string;
        overview?: string;
        paragraphs?: string[];
        sourceLink?: string;
        videoUrl?: string;
        images?: string[];
    };
}

export interface GalleryImage {
    src: string;
    alt: string;
    caption?: string;
}

export interface PortfolioConfig {
    site: {
        title: string;
        description: string;
        author: string;
        url: string;
    };
    navigation: NavItem[];
    profile: {
        name: string;
        tagline: string;
        homeAvatar: string;
        aboutAvatar: string;
        resumeUrl: string;
        socials: SocialLinks;
    };
    employment: EmploymentItem[];
    projects: ProjectItem[];
    about: {
        heading: string;
        paragraphs: string[];
        gallery: GalleryImage[];
    };
    contact: {
        heading: string;
        email: string;
        subtext: string;
        payment: {
            venmo?: string;
            zelle?: string;
            paypalUS?: string;
            paypalCA?: string;
        };
    };
    footer: {
        backToTopText: string;
        secondaryNav: NavItem[];
        copyright: string;
    };
}

export const portfolioConfig: PortfolioConfig = {
    site: {
        title: "Nisandu Gimhan",
        description: "Nisandu Gimhan's creative and professional portfolio.",
        author: "Nisandu Gimhan",
        url: "https://nisandu.dev",
    },

    navigation: [
        { label: "Home", href: "/" },
        { label: "Employment", href: "/employment" },
        { label: "Projects", href: "/projects" },
        {
            label: "Resume",
            "href": "/document/Nisandu_Gimhan_Resume.pdf",
            isExternal: true,
        },
        { label: "About Me", href: "/about-me", isButton: true },
    ],

    profile: {
        name: "Nisandu",
        tagline: "Hi, I’m Nisandu, a software engineer with a focus on build level app performance.",
        homeAvatar: "/images/homeAvatar.jpg",
        aboutAvatar: "/images/aboutAvatar.jpeg",
        resumeUrl: "/document/Nisandu_Gimhan_Resume.pdf",
        socials: {
            email: "nisanduab@gmail.com",
            linkedin: "www.linkedin.com/in/nisandug",
        },
    },
    employment: [
        {
            "id": "helixz-solutions",
            "company": "Helixz Solutions (PVT) Limited",
            "slug": "Helixz",
            "role": "Associate Software Engineer",
            "period": "July 2025 — Present",
            "date": "July 2025 — Present",
            "description": "Associate Software Engineer engineering distributed microservices, agentic AI systems, and cloud infrastructure.",
            "image": "/images/Helixz_logo.jpg",
            "featured": true,
            "fullContent": {
                "overview": "Associate Software Engineer at Helixz Solutions (PVT) Limited.",
                "paragraphs": [
                    "Born from a 2020 idea and launched in 2023 by three passionate tech enthusiasts, Helixz Solutions is a Sri Lankan startup on a mission to redefine the software landscape. We believe technology should simplify complexity, empower people, and spark transformation. Whether streamlining global operations for enterprises or empowering communities through intuitive tools, we craft technology that turns bold ideas into measurable, real-world outcomes.",
                    "**Company Environment & Agile Practices:**\nAt Helixz Solutions, we work in an active, collaborative Agile environment designed for continuous delivery and rapid iteration:\n• **Daily Standups:** Daily synchronizations to align priorities, address blockers, and ensure cross-functional momentum across engineering teams.\n• **2-Week Sprint Planning:** Bi-weekly backlog grooming and sprint planning sessions to break down user stories, estimate velocity, and define clear sprint goals.\n• **Sprint Reviews:** End-of-sprint demonstration sessions showcasing completed features to product owners and stakeholders to validate acceptance criteria.\n• **Sprint Retrospectives:** Constructive retrospectives after each sprint to review workflows, optimize CI/CD pipelines, and refine team execution.\n• **Monthly Knowledge Sharing Sessions:** Interactive technical sessions dedicated to exploring emerging architectures, sharing production learnings, and upskilling on cutting-edge engineering standards.",
                    "**Professional Experience & Key Accomplishments:**\n\n• **Backend & Microservices:** Engineered secure, distributed Spring Boot and NestJS microservices that process multi party payouts with 100% data consistency across high-performance enterprise systems.\n• **AI & Intelligent Systems:** Built production ready LangChain and LangGraph agentic AI workflows, improving semantic retrieval accuracy via specialized vector RAG pipelines.\n• **Cloud & DevOps:** Architected and deployed containerized workloads across multi node clusters using Docker and AWS establishing highly automated GitOps CI/CD pipelines.\n• **Search & Data Engineering:** Optimized PostgreSQL, Elasticsearch, and vector search indexing pipelines, reducing high volume data retrieval times down to sub second thresholds.\n• **System Reliability:** Spearheaded zero trust observability architectures integrating OpenTelemetry, Prometheus, and Grafana to achieve real time distributed tracking across live cloud.\n• **AI Assisted Development:** Leveraged AI development tools including Claude, Gemini and GitHub Copilot to accelerate software development, explore implementation approaches, generate test cases, debug issues and improve code quality. Reviewed, validated, and tested AI generated code before integrating it into applications."
                ],
                "sourceLink": "https://helixzsolutions.com/",
                "images": ["/images/g1.jpeg", "/images/g9.jpeg"]
            }

        }

    ],

    projects: [
        {
            "id": "Coconart",
            "title": "Coconart",
            "slug": "Coconart",
            "category": "Fintech Platform",
            "date": "Nov 2025 – Present",
            "description": "Art Gallery Platform.",
            "image": "/images/Coconart.png",
            "featured": true,
            "fullContent": {
                "overview": "Blockchain-Certified Fine Art Marketplace & Fintech Platform.",
                "paragraphs": [
                    "Coconart.io is a full-stack, enterprise-grade fine art marketplace designed to connect emerging and established artists with global collectors. It bridges the traditional physical art market with modern digital transparency by offering authenticated, certified artwork sales backed by blockchain provenance, automated escrow-like fulfillment, and high-performance visual discovery.",
                    "Role - Full-Stack / Backend Software Engineer (Core Modules: Payments, Media Pipeline & Search Infrastructure)",
                    "Tech Stack:\n" +
                    "Backend: NestJS, TypeScript, PostgreSQL, Prisma ORM, EventEmitter2\n" +
                    "Fintech & Payments: Stripe API, PayHere API, Redis (Rate Caching), PostgreSQL Advisory Locks\n" +
                    "Cloud & DevOps: AWS (S3, SQS, Lambda, IAM), Docker\n" +
                    "Search & Analytics: OpenSearch (Elasticsearch DSL, Edge N-grams, Faceted Aggregations)\n" +
                    "Blockchain & Storage: EVM Smart Contracts (ERC-721), IPFS (Pinata)",
                    "What I Built",
                    "A. Payment & Order Management System (Fintech Pipeline)\n" +
                    "• **Dual Gateway Architecture:** Built an integrated checkout experience supporting Stripe for global transactions (USD) and PayHere for localized Sri Lankan payments (LKR) with server-side MD5 signature generation and webhook verification.\n" +
                    "• **15-Minute Reservation & Currency Rate Freeze:** Solved race conditions on one-of-a-kind physical artworks by implementing an exclusive 15-minute checkout lock on cart items. Synchronously froze real-time USD/LKR foreign exchange rates in Redis cache to protect buyers and sellers from currency volatility during checkout.\n" +
                    "• **Idempotent Order State Machine:** Engineered an atomic order lifecycle guarded by UUID idempotency keys and cryptographic webhook signatures to eliminate duplicate billing and replay attacks:\n" +

                    "• **Escrow-Style Settlement & 48-Hour Inspection Window:** Automated a 15% platform commission / 85% artist split. Built a distributed background cron task (@Cron) utilizing PostgreSQL advisory locks (pg_try_advisory_lock) that monitors shipment tracking and automatically credits the artist’s digital wallet once the 48-hour post-delivery buyer inspection window elapses without dispute.\n" +
                    "• **Double-Entry Financial Auditing:** Connected transaction events to a double-entry ledger service with a Dead-Letter Queue (DLQ) for tamper-evident financial compliance and auditability.",
                    "B. High-Performance Artwork Image Upload & Processing Pipeline\n" +
                    "• **Presigned Direct-to-S3 Uploads:** Eliminated API server bottlenecks by designing a presigned URL generation workflow (@aws-sdk/s3-request-presigner). Authenticated artists upload high-resolution images directly from their browser into isolated private S3 quarantine buckets.\n" +
                    "• **Serverless Event-Driven Processing:** Architected an asynchronous, decoupled pipeline triggered on image upload without blocking user traffic or API execution threads:\n" +

                    "• **Automated WebP Optimization:** Utilized Sharp inside AWS Lambda to generate responsive, optimized image variants (thumbnail, small, medium, large, full), reducing asset payload sizes by up to 70% while preserving fine art visual fidelity.\n" +
                    "• **Dynamic Watermarking & Protection:** Applied serverless dynamic watermarks to public-facing preview variants to prevent unauthorized duplication.\n" +
                    "• **Safe Cleanups & Multi-Bucket Management:** Built multi-bucket lifecycle routines across public, private, and provenance S3 storage with automatic orphan and replaced-file prefix deletions.",
                    "C. Enterprise Search Engine with OpenSearch\n" +
                    "• **Multi-Index Global Discovery:** Implemented an enterprise-grade search system querying across multiple indices: artworks, artists, and articles.\n" +
                    "• **Typo-Tolerant Instant Autocomplete:** Designed custom OpenSearch analyzers utilizing edge_ngram tokenizers (1–20 characters), delivering instant, sub-50ms search-as-you-type autocomplete suggestions.\n" +
                    "• **Faceted Navigation & Relevance Tuning:** Engineered complex Boolean queries with custom field boosting (title^5 over description), exact phrase boosts, fuzziness (AUTO), and post_filter aggregations, allowing collectors to filter by medium, technique, style, orientation, and price range without distorting global facet counts.\n" +
                    "• **Zero-Downtime Mapping Drift Detection:** Implemented an automated schema validation layer during service startup (OnModuleInit) scanning live index mappings against expected types to trigger zero-downtime index recreation and background re-sync.\n" +
                    "• **Painless Script Updates:** Built real-time partial document patching and bulk scripted updates using OpenSearch Painless scripting for instant artist visibility toggles and taxonomy renames."
                ],

            }
        },
        {
            "id": "PNYX",
            "title": "PNYX Digital Survey Platform",
            "slug": "PNYX",
            "category": "Enterprise",
            "date": "Nov 2025 -Jun 2025",
            "description": "PNYX Digital Survey Platform.",
            "image": "/images/PNYX.png",
            "featured": true,
            "fullContent": {
                "overview": "Enterprise Digital Survey & Audience Analytics Platform.",
                "paragraphs": [
                    "An enterprise-grade, scalable microservice backend engineered with Spring Boot 3 and Java 21 designed to manage the end-to-end digital survey lifecycle. The platform handles multi-lingual survey design, target audience distribution, incentive/reward point tracking, automated scheduling, and real-time response analytics.",
                    "Role - Backend Microservices Engineer (Survey Engine, Security & Real-Time Analytics)",
                    "Core Technology Stack:\n" +
                    "Backend: Java 21, Spring Boot 3.1.4, Spring Security (OAuth2 / JWT)\n" +
                    "Persistence & Queries: Spring Data JPA, Hibernate, QueryDSL, MySQL 8\n" +
                    "Architecture: RESTful API, Microservices, Clean Layered Architecture (Controller-Service-Repository-DTO)\n" +
                    "Libraries & Tools: MapStruct, Google Guava (Murmur3 Hashing), Lombok, Gradle",
                    "What I Built",
                    "A. Anonymous Survey Subsystem (End-to-End Implementation)\n" +
                    "Designed for public feedback collection where users can submit responses without registering or logging in, while guaranteeing data integrity and anti-ballot stuffing mechanisms.\n" +
                    "• **Database & Schema Design:** Modeled and established database tables (anonymous_surveys, anonymous_survey_questions, anonymous_survey_answers, anonymous_survey_devices, anonymous_survey_user_answers).\n" +
                    "• **Device Fingerprinting & Fraud Prevention:** Enforced single-response integrity per device without collecting PII by capturing a client device identifier (Device-Id / deviceIdHash) and checking against existing submissions.\n" +
                    "• **Security & ID Obfuscation:** Eliminated sequential database primary keys from public APIs. Generated collision-resistant, URL-friendly hashed survey codes (Murmur3_32 hashing over title + UUID) to prevent ID scraping and enumeration attacks.\n" +
                    "• **Progressive Submission & Draft State:** Enabled users to save, amend, and submit multi-option answers incrementally prior to marking the survey finalized (markSurveyCompleted).\n" +
                    "• **Real-Time Statistical Analytics Engine:** Built an analytics calculation engine using QueryDSL with complex joins, grouping, and aggregations (Tuple mapping, percentage distributions per answer option, and distinct respondent counts) directly serving real-time statistics to dashboard consumers.",
                    "B. Quick Survey Subsystem (Frictionless Distribution Workflow)\n" +
                    "A specialized response collection workflow enabling invited users to participate in targeted surveys rapidly through short links (e.g., from SMS or email) without tedious login hurdles.\n" +
                    "• **TinyURL Resolution & Session Recovery:** Integrated with SurveyTinyUrlService to resolve short URL codes (/quick-survey/url-code/{urlCode}) into cryptographically decoded survey invitation codes (answerCode).\n" +
                    "• **Tokenized Respondent Context (CodeEncoder):** Handled encrypted header-based survey sessions where the survey ID and user metadata were securely encoded into an opaque token, ensuring tamper-proof user tracking.\n" +
                    "• **Incentive & Points Calculation:** Embedded dynamic respondent reward computations (pointsToEarn) directly into response headers and metadata, showing respondents the exact points they stand to earn upon completion.\n" +
                    "• **Survey Lifecycle State Management:** Implemented APIs to capture respondent acceptance, retrieve previous progress, persist responses, and trigger final completion with analytics hooks."
                ],

            }
        },
        {
            "id": "Ascendly AI",
            "title": "Ascendly AI",
            "slug": "Ascendly",
            "category": "AI Project",
            "date": "Dec 2025 - Nov 2025",
            "description": "Next-Generation AI Personalized Learning Platform & Curriculum Study Assistant",
            "image": "/images/azendly.png",
            "featured": true,
            "fullContent": {
                "overview": "Ascendly is an AI-powered personalized educational platform designed to transform static educational materials (textbooks, syllabi, lecture slides, and notes) into an interactive, multi-modal learning experience. The platform features an intelligent conversational AI tutor grounded strictly in curriculum content, interactive study tools (automated flashcard generation, quiz builders, mind maps, and practice exam runners), and comprehensive administrative dashboards for curriculum mapping and learning analytics.",
                "paragraphs": [
                    "Role - AI Systems Engineer (Document Ingestion Pipeline, Multimodal RAG & Vector Search)",
                    "Tech Stack:\n" +
                    "AI & RAG: LangChain, LangGraph, Jina Embeddings, Gemini Vision, IBM Docling, Jina Cross-Encoder\n" +
                    "Backend: FastAPI, Python, PostgreSQL, pgvector, SSE (Server-Sent Events)\n" +
                    "Frontend: Next.js 15, TypeScript, Tailwind CSS, KaTeX Math\n" +
                    "Data & Caching: Redis (Semantic Cache), PostgreSQL Full-Text Search",
                    "What I Built",
                    "• **Multimodal Document Processing Pipeline:** Created an asynchronous ingestion service using IBM Docling and Gemini Vision to parse complex academic documents, extract structured tables, and semantically annotate diagrams.\n" +
                    "• **Hybrid Vector Search with RRF:** Architected a production-grade retrieval pipeline in PostgreSQL using pgvector (1024-dimensional Jina embeddings) and full-text keyword indexing, fused with Reciprocal Rank Fusion (RRF) and reranked with Jina Cross-Encoder for maximum context precision.\n" +
                    "• **Real-Time Streaming & Citation Grounding:** Implemented FastAPI SSE (Server-Sent Events) streaming answers with interactive LaTeX math rendering, dynamic charts, and source-attributed citations.\n" +
                    "• **Smart Query Condensation & Semantic Caching:** Built multi-turn query rewriting and fuzzy semantic caching layers to drastically reduce duplicate LLM inference calls and latency.\n" +
                    "• **Interactive Admin Upload Studio:** Created a Next.js upload interface with chunked file streaming, upload progress indicators, and comprehensive curriculum taxonomy tagging."
                ],

            }
        },
        {
            "id": "Echo",
            "title": "Echo",
            "slug": "Echo",
            "category": "AI Project",
            "date": "2026",
            "description": "AI Customer Support Agent.",
            "image": "/images/Echo.jpg",
            "featured": false,
            "fullContent": {
                "overview": "Voice Analysis & Agentic RAG Workflows for Customer Intelligence.",
                "paragraphs": [
                    "Echo is an intelligent customer support agent designed to analyze real-time voice interactions, detect acoustic sentiment, and resolve high-volume inquiries with low-latency agentic RAG workflows.",
                    "Role - AI Software Engineer (Speech Intelligence & Agentic RAG Workflows)",
                    "Tech Stack:\n" +
                    "AI & NLP: Whisper API, OpenAI GPT-4o, LangChain, Vector RAG Pipelines\n" +
                    "Backend: Python, FastAPI, WebSockets, PostgreSQL, pgvector\n" +
                    "Audio & Streaming: WebRTC, Real-Time Audio Buffer, Redis Pub/Sub",
                    "What I Built",
                    "• **Voice Interaction & Intent Extraction:** Designed low-latency voice ingestion pipelines utilizing real-time speech-to-text to capture caller tone, acoustic signals, and conversational intent.\n" +
                    "• **Agentic Semantic Retrieval:** Built dynamic retrieval-augmented generation (RAG) agents to query enterprise knowledge bases and return contextually accurate resolutions in real time.\n" +
                    "• **Automated Sentiment & Escalation Analysis:** Developed real-time sentiment scoring to detect customer frustration and automatically route complex cases to specialized human support representatives.\n" +
                    "• **Distributed Conversation Memory:** Maintained multi-turn dialog state using Redis session storage with token-efficient prompt condensation."
                ],

            }
        },
        {
            "id": "salon-nimash",
            "title": "Salon Nimash",
            "slug": "salon-nimash",
            "category": "Client Work",
            "date": "2025",
            "description": "Custom branded web presence & appointment booking platform created for Salon Nimash.",
            "image":"/images/nimash.png",
            "featured": false,
            "videoUrl": "/videos/nimash.mp4",
            "fullContent": {
                "overview": "Custom web presence and client appointment platform for Salon Nimash.",
                "videoUrl": "/videos/nimash.mp4",
                "paragraphs": [
                    "A bespoke, fully responsive website created for Salon Nimash to elevate their digital brand, showcase beauty services, and streamline client engagement.",
                    "Role - Lead Full-Stack Developer & UI/UX Designer",
                    "Tech Stack:\n" +
                    "Frontend: Next.js 15, TypeScript, Tailwind CSS\n" +
                    "Media & Styling: Lucide React, Framer Motion, Responsive Image Optimization\n" +
                    "Deployment: Vercel, Cloudflare DNS",
                    "What I Built",
                    "• **Modern Salon Brand Experience:** High-end aesthetic with responsive layouts showcasing salon treatments, bridal packages, and styling tiers.\n" +
                    "• **Service & Specialist Showcase:** Visual lookbook galleries and specialist profiles enabling clients to explore previous transformations and select their preferred stylist.\n" +
                    "• **Client Appointment Inquiries:** Seamless booking inquiry flow allowing customers to request appointments and consultations online.\n" +
                    "• **Performance & SEO:** Fast-loading, mobile-first design optimized for local search engine discovery and social sharing."
                ],

            }
        },
        {
            "id": "aarq-belle",
            "title": "Aarq Belle",
            "slug": "aarq-belle",
            "category": "Client Work",
            "date": "2025",
            "description": "High-end visual portfolio website created for a renowned Sri Lankan photographer to showcase editorial and commercial photography.",
            "image": "/images/AAQ.png",
            "featured": true,
            "videoUrl": "/videos/AARQ.mp4",
            "fullContent": {
                "overview": "Bespoke photography portfolio and commercial showcase for Aarq Belle.",
                "videoUrl": "/videos/AARQ.mp4",
                "paragraphs": [
                    "A visual portfolio platform engineered for a famous Sri Lankan photographer to showcase commercial, fashion, and wedding photography to high-profile clients and international agencies.",
                    "Role - Full-Stack Developer & Creative Technologist",
                    "Tech Stack:\n" +
                    "Frontend: Next.js 15, TypeScript, Tailwind CSS\n" +
                    "Media & CDN: AWS S3 / Cloudinary, Responsive Picture Engine, Next/Image\n" +
                    "UI & Motion: CSS Grid, Custom Lightbox, Smooth Scroll",
                    "What I Built",
                    "• **Minimalist Editorial Layout:** Clean, edge-to-edge gallery designs that emphasize artistic detail, composition, and visual storytelling without distractions.\n" +
                    "• **Categorized Photo Collections:** Dynamic portfolio streams spanning fashion editorials, wedding cinematography, portraits, and commercial advertising.\n" +
                    "• **Responsive High-Res Optimization:** Optimized retina-ready image delivery with progressive image loading and zero layout shift.\n" +
                    "• **Commercial Inquiry Flow:** Direct client consultation and project commission booking forms."
                ],

            }
        },
        {
            "id": "shoe-club",
            "title": "Shoe Club",
            "slug": "shoe-club",
            "category": "Client Work",
            "date": "2025",
            "description": "Modern headless e-commerce footwear platform built with MedusaJS backend and Next.js storefront.",
            "image": "/images/Shoec.png",
            "featured": false,
            "videoUrl": "/videos/shoe_hub.mp4",
            "fullContent": {
                "overview": "Headless E-Commerce Footwear Platform with MedusaJS & Next.js.",
                "videoUrl": "/videos/shoe_hub.mp4",
                "paragraphs": [
                    "Shoe Club is a modern, headless e-commerce platform designed for footwear retail, delivering sub-second page transitions, dynamic inventory filtering, and a streamlined multi-step checkout.",
                    "Role - Full-Stack E-Commerce Engineer",
                    "Tech Stack:\n" +
                    "Frontend: Next.js 15, TypeScript, Tailwind CSS\n" +
                    "Backend & E-Commerce: MedusaJS Headless Engine, Node.js, Express\n" +
                    "Payments & Orders: Stripe API, Automated Shipping Rules",
                    "What I Built",
                    "• **Headless Commerce Engine:** Powered by MedusaJS as the composable backend engine with a Next.js (App Router) storefront for maximum performance and SEO.\n" +
                    "• **Interactive Catalog & Sizing Filter:** Real-time multi-facet filtering by shoe size, brand, colorway, and price bracket.\n" +
                    "• **Persistent Cart & Checkout:** Frictionless slide-over cart drawer, persistent session management, automated shipping calculations, and secure payment processing.\n" +
                    "• **Inventory & Order Management:** Automated stock level tracking, low-stock warnings, and admin order fulfillment pipeline."
                ],

            }
        },

    ],

    about: {
        "heading": "Nisandu Gimhan",
        "paragraphs": [
            "I\u2019d like to take you back to my childhood bedroom. Imagine a little boy sitting cross-legged on the floor with his action figures on one side and cereal boxes, paper towel rolls, and milk cartons on the other. That was me stitching together those recycled materials with masking tape to build bases and vehicles for my toys to take them on their next adventure. Fast-forwarding to today, that same resourcefulness and love of building things still exists, but in a different form.",
            "I am currently an undergraduate student at the University of Colombo, pursuing a Bachelor of Information Technology (BIT) through the External Degree Programme. Alongside my studies, I work as an Associate Software Engineer at Helixz Solutions (Pvt) Ltd, where I continue to grow my technical skills and gain hands on industry experience.",
            "Before joining Helixz Solutions, I completed a Diploma in Software Engineering at ICET, where I first learned Java, software engineering fundamentals, and application development. This experience helped me build a strong foundation in software engineering and develop a passion for creating reliable and meaningful software solutions.",
            "In my current role, I contribute not only to software development but also to the design and preparation of technical documentation, including database design, API design, and UI/UX design. I enjoy understanding the bigger picture of a system, exploring different technologies, and turning ideas into practical solutions.",

        ],
        "gallery": [
            {
                "src": "/images/g1.jpeg",
                "alt": "Gallery Image 1"
            },
            {
                "src": "/images/g2.jpeg",
                "alt": "Gallery Image 2"
            },
            {
                "src": "/images/g3.jpg",
                "alt": "Gallery Image 3"
            },
            {
                "src": "/images/g4.jpg",
                "alt": "Gallery Image 4"
            },
            {
                "src": "/images/g5.jpeg",
                "alt": "Gallery Image 5"
            },
            {
                "src": "/images/g6.jpeg",
                "alt": "Gallery Image 6"
            },
            {
                "src": "/images/g7.jpeg",
                "alt": "Gallery Image 7"
            },
            {
                "src": "/images/g8.jpg",
                "alt": "Gallery Image 8"
            },
            {
                "src": "/images/g9.jpeg",
                "alt": "Gallery Image 8"
            }
        ]
    },

    contact: {
        "heading": "Contact",
        "email": "nisanduab@gmail.com",
        "subtext": "Feel free to reach out directly via email or connect on LinkedIn.",
        "payment": {

        }
    },

    footer: {
        "backToTopText": "Back to Top",
        "secondaryNav": [
            {
                "label": "Resume",
                "href": "/document/Nisandu_Gimhan_Resume.pdf",
                "isExternal": true
            },
            {
                "label": "Contact",
                "href": "/contact"
            }
        ],
        "copyright": "Copyright \u00a9 Nisandu Gimhan"
    }
};
