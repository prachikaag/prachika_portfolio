import airops from "../assets/icons/airops.png";
import {
    aws,
    adobeAnalytics,
    car,
    contact,
    css,
    cpf,
    docker,
    estate,
    firebase,
    git,
    github,
    googleCloud,
    googleAds,
    html,
    ig,
    jira,
    javascript,
    jquery,
    kubernetes,
    linkedin,
    mui,
    nyu,
    nextjs,
    nodejs,
    ovative,
    python,
    react,
    sql,
    srm,
    SwiftUI,
    snapgram,
    summiz,
    tableau,
    tailwindcss,
    threads,
    typescript,
    yt,
    zoomrx
} from "../assets/icons";

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "css",
        type: "Frontend",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: jquery,
        name: "Jquery",
        type: "Frontend",
    },
    {
        imageUrl: SwiftUI,
        name: "Swift UI",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: python,
        name: "Python",
        type: "Backend",
    },
    {
        imageUrl: kubernetes,
        name: "Kubernetes",
        type: "Backend",
    },
    {
        imageUrl: docker,
        name: "Docker",
        type: "Backend",
    },
    {
        imageUrl: sql,
        name: "SQL",
        type: "Database",
    },
    {
        imageUrl: googleCloud,
        name: "Google Cloud",
        type: "Database",
    },
    {
        imageUrl: firebase,
        name: "Google Firebase",
        type: "Database",
    },
    {
        imageUrl: aws,
        name: "AWS",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },    
    {
        imageUrl: googleAds,
        name: "Google Ads",
        type: "Data & Analytics tools",
    },
    {
        imageUrl: adobeAnalytics,
        name: "Adobe Analytics",
        type: "Data & Analytics tools",
    },
    {
        imageUrl: tableau,
        name: "Tableau",
        type: "Data & Analytics tools",
    },
    {
        imageUrl: jira,
        name: "JIRA",
        type: "Product & Project Management",
    },
];

export const experiences = [
    {
        title: "Customer Integrations Engineer (Forward Deployed)",
        company_name: "AirOps",
        icon: airops,
        iconBg: "white",
        date: "Feb 2026 - present",
        points: [
            "Owned end-to-end delivery for 35+ enterprise customers, from discovery to production, integrating AI content workflows with 15+ CMS platforms via REST APIs and Python/TypeScript services.",
            "Led pre-sales scoping and discovery, winning 7 of 8 enterprise POCs ($2.5M+ in contracts), with 10+ locales shipped during POC.",
            "Built a production multi-agent system with Claude Code and MCP (subagents, tool calling, validation gates), cutting workflow builds from 3 days to 1 hour.",
            "Designed LLM guardrails for agentic content edits (schema validation, human-in-the-loop review), preserving 20+ custom block types; adopted by Product as a new feature.",
            "Debugged production errors across 5+ platforms and turned field learnings into runbooks and Loom enablement that made client teams self-sufficient.",
        ],
    },
    {
        title: "Senior Solutions Architect",
        company_name: "Ovative Group",
        icon: ovative,
        iconBg: "white",
        date: "Jun 2022 - Jan 2026",
        points: [
            "Partnered with enterprise retail clients to scope and ship A/B testing programs (JavaScript, jQuery, HTML, CSS) on Optimizely, Adobe Target, and Monetate, driving a 33% engagement lift and $15M+ in revenue growth.",
            "Built a production internal data platform (Python, React, API integrations, ETL pipelines) that cut data preparation time by 15 hours; 4 teams and 13 clients adopted it within its first month.",
            "Deployed Conversion API, server-side tagging, and pixels to optimize e-commerce funnel conversion, and led cross-functional site migrations that improved delivery efficiency by 25%.",
            "Recognized as a Nominee, Adweek 32 Under 32 Minnesota 2024.",
        ],
    },
    {
        title: "Data and Business Analyst",
        company_name: "ZoomRx",
        icon: zoomrx,
        iconBg: "white",
        date: "Jul 2020 - May 2021",
        points: [
            "Designed patient surveys for pharma clients and cleaned and de-identified responses (PII removal).",
            "Analyzed survey and market data in Python, SQL, and R, driving 25% and 18% growth for $100B+ clients.",
            "Presented findings in client QBRs using Tableau dashboards built with cross-functional teams.",
        ],
    },
    {
        title: "Full Stack Intern",
        company_name: "Cyber Peace Foundation",
        icon: cpf,
        iconBg: "white",
        date: "Feb 2020 - Jun 2020",
        points: [
            "Built a chatbot using Natural Language Processing, achieving 80% sentiment analysis accuracy, tested by 300k users.",
            "Implemented an oil refinery management website with Honeypot network setup and front end development tools, and AWS for back-end integration successfully detecting and mitigating over 150 cyber attacks in the first month of operation.",
        ],
    },
];

export const education = [
    {
        program: "Master of Science in Computer Science",
        school_name: "New York University",
        icon: nyu,
        iconBg: "white",
        date: "May 2023 · 3.72 / 4.0 GPA",
    },
    {
        program: "Bachelor of Technology in Information Technology",
        school_name: "SRM University",
        icon: srm,
        iconBg: "white",
        date: "Sep 2016 - Jun 2020",
    }
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/prachikaag',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/prachika-agarwal/',
    }
];

// Projects with an `emoji` instead of an `iconUrl` get a drawn badge.
export const projects = [
    {
        emoji: '🩺',
        name: 'Clinical Intake & Trial Matching Agent',
        date: 'Dec 2026',
        stack: ['Python', 'RAG', 'LLM evals', 'Streamlit'],
        description: 'A privacy-first AI agent that redacts PII, runs adaptive symptom questioning, ranks possible conditions, and matches patients to clinical trials via RAG. Evaluated on the DDXPlus diagnosis benchmark and the NIST TREC Clinical Trials track.',
        liveLink: 'https://clinical-intake-agent.streamlit.app/Intake',
        githubLink: 'https://github.com/prachikaag/clinical-intake-agent'
    },
    {
        emoji: '🎬',
        name: 'AI Video Production Agent',
        date: 'Nov 2026',
        stack: ['Claude Skills', 'MCP', 'Higgsfield API', 'Seedance'],
        description: 'A multi-step agent that turns product photos into brand reels: it generates shot prompts, renders video via MCP, and auto-QCs the output with Claude Vision.',
        liveLink: 'https://video-generator-higgsfield.streamlit.app/',
        githubLink: ''
    },
    {
        iconUrl: ig,
        name: 'Instagram App with OpenAI Integration',
        stack: ['SwiftUI', 'Firebase', 'OpenAI'],
        description: 'An Instagram app built with SwiftUI and Firebase (Firestore, Storage, secure sessions): login, profile editing, posts, feeds, user search and messaging, plus an OpenAI chatbot for quick, interactive conversations.',
        liveLink: '',
        githubLink: 'https://github.com/prachikaag/Instagram'
    },
    {
        iconUrl: yt,
        name: 'YouTube Clone',
        stack: ['React', 'YouTube API'],
        description: 'A responsive YouTube clone that uses the YouTube APIs to fetch video information, giving users a seamless way to browse their favorite videos on any device.',
        liveLink: 'https://curious-profiterole-56fc38.netlify.app/',
        githubLink: 'https://github.com/prachikaag/YoutubeApp'
    },
];

// Grouped toolbox, as on the resume
export const skillGroups = [
    { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
    { name: 'Agents & AI', items: ['Claude Code', 'Claude Agent SDK', 'MCP', 'Multi-agent workflows', 'Codex', 'OpenAI API', 'Cursor', 'Prompt engineering', 'RAG', 'LLM evals'] },
    { name: 'Web', items: ['React', 'HTML', 'CSS', 'Tailwind', 'REST APIs'] },
    { name: 'CMS & DAM', items: ['WordPress', 'Webflow', 'Contentful', 'DatoCMS', 'Sanity', 'Strapi', 'Framer', 'HubSpot', 'PayloadCMS', 'Storyblok', 'AEM'] },
    { name: 'Data & Analytics', items: ['BigQuery', 'Tableau', 'GA4', 'GTM', 'Adobe Analytics', 'Conversion API (CAPI)', 'Optimizely'] },
];

export const profile = {
    name: "Prachika Agarwal",
    role: "Forward Deployed Engineer · AI agents & integrations",
    location: "New York",
    email: "prachi11j@gmail.com",
    linkedin: "https://www.linkedin.com/in/prachika-agarwal/",
    github: "https://github.com/prachikaag",
    bio: [
        "I'm a Customer Integrations Engineer (Forward Deployed) at AirOps. I take enterprise customers from discovery to production, wiring AI content workflows into 15+ CMS platforms and building multi-agent systems with Claude Code and MCP.",
        "Before that I spent three and a half years as a Senior Solutions Architect at Ovative Group, shipping A/B testing programs and an internal data platform for enterprise retailers, and I turned pharma market data into strategy at ZoomRx.",
        "I hold a Master's in Computer Science from NYU, and these days I build AI agents on the side, from clinical trial matching to automated video production.",
    ],
    highlight: "Nominee, Adweek 32 Under 32 Minnesota 2024",
};
