import { meta, shopify, starbucks, tesla } from "../assets/images";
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
        title: "Senior Solutions Architect",
        company_name: "Ovative Group",
        icon: ovative,
        iconBg: "white",
        date: "June 2022 - present",
        points: [
            "Spearheaded cross-client A/B testing initiatives (JavaScript, jQuery, HTML, and CSS) to optimize front-end experience across versatile platforms to maximize return, achieving a 33% customer engagement lift and driving $1.5M+ revenue. ",
            "Collaborated with UX design and Marketing teams to lead site migration, devised action plans and optimized workflows accelerating innovation, resulting in a 25% lift in delivery efficiency via process improvement and bottleneck reductions.",
            "Led web analytics initiatives utilizing Google Ads, Google Cloud, Adobe Analytics and AWS. Leveraged server-side tagging and pixel deployment for e-commerce funnel analysis, debugging driving digital advertising via improved user-experience. ",
            "Automated geo data processing (ETL, SQL and Python), decreasing data preparation time by 85% (from 20 to 3 sec).",
            "Drove operational excellence through mentoring and problem solving, by training junior engineers and peers from customer-facing business intelligence teams on front-end development best practices, improving productivity.",
            "Recognized as a nominee for 32 under 32 Adweek Minnesota 2024, celebrating young professionals in marketing."
        ],
    },
    // {
    //     title: "Master of Science in Computer Science",
    //     company_name: "New York University",
    //     icon: nyu,
    //     iconBg: "white",
    //     date: "Sep 2021 - May 2023",
    //     points: [],
    // },
    {
        title: "Data and Business Analyst",
        company_name: "ZoomRx",
        icon: zoomrx,
        iconBg: "white",
        date: "Jul 2020 - May 2021",
        points: [
            "Orchestrated tailored marketing analysis, driving 25% and 18% market growth for clients valued at $100B and $140B.",
            "Leveraged Data Engineering tools (Python, SQL, R),  for large-scale systems data analysis, enhancing decision-making.",
            "Partnered with cross-functional teams to develop Tableau dashboards, empowering stakeholders with practical insights.",
        ],
    },
    // {
    //     title: "Bachelor of Technology in Information Technology",
    //     company_name: "SRM University",
    //     icon: nyu,
    //     iconBg: "white",
    //     date: "Sep 2016 - Jun 2020",
    //     points: [],
    // },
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
        date: "Sep 2021 - May 2023",
    },
    {
        program: "Bachelor of Technology in Information Technology",
        school_name: "SRM University",
        icon: srm,
        iconBg: "white",
        date: "Sep 2016 - Jun 2020",
    }
]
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

export const projects = [
    {
        iconUrl: yt,
        theme: 'btn-back-red',
        name: 'YouTube Clone',
        description: 'Deployed and hosted a YouTube App clone, integrating YouTube APIs to fetch video information and providing users with a seamless browsing experience for their favorite videos. Optimized interface for compatibility across various devices.',
        liveLink: 'https://curious-profiterole-56fc38.netlify.app/',
        githubLink: 'https://github.com/prachikaag/YoutubeApp'
    },
    {
        iconUrl: ig,
        theme: 'btn-back-purple',
        name: 'Instgram App with OpenAI Integration',
        description: 'Developed an Instagram app with SwiftUI and Firebase for secure sessions and efficient data handling using Firestore and Firebase Storage enabling user to login, edit info, upload posts, feeds, data storage, search users and messaging. Increased user engagement and app functionality by integrating OpenAI chatbot for quick, interactive conversations',
        liveLink: '',
        githubLink: 'https://github.com/prachikaag/Instagram'
    },
];