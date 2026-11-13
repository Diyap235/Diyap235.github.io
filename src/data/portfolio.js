// ============================================================
//  DIYA PRAJAPATI — PORTFOLIO CONTENT FILE
//  Edit this file to update any section of the website.
//  You do NOT need to touch any React component files.
// ============================================================

export const profile = {
  name: "Diya Prajapati",
  initials: "DP",
  tagline: "Building technology. Leading communities. Creating impact.",
  description:
    "Computer Science undergraduate, software developer and AWS Student Builder Group Leader. Curious about technology, people and building meaningful things.",
  location: "Vadodara, Gujarat, India",
  photo: "/diya-profile.jpg",
  resume: "/documents/resume.pdf",
  resumeFilename: "Diya_Prajapati_Resume.pdf",
  email: "diyap2359@gmail.com",
  github: "https://github.com/Diyap235",
  linkedin: "https://www.linkedin.com/in/diya-h-prajapati/",
};

export const about = {
  summary:
    "I'm a Computer Science undergraduate at CHARUSAT, building at the intersection of AI, full-stack engineering, and community leadership. I love turning complex ideas into elegant, working software — and helping others grow through technology along the way.",
  bio: [
    "My journey in tech started with curiosity and a stubborn belief that software can solve real problems. Today, I build AI-powered products, lead student communities, and compete in hackathons — driven by a desire to create meaningful impact.",
    "Beyond code, I care deeply about people. As AWS Student Builder Group Leader, I bring students closer to emerging technologies through hands-on workshops, hackathons, and open conversations about careers in tech.",
  ],
  education: [
    {
      institution: "Charotar University of Science and Technology (CHARUSAT)",
      degree: "B.Tech in Computer Science and Engineering",
      duration: "July 2024 – July 2028",
      grade: "CGPA: 8.0 / 10",
      icon: "university",
    },
    {
      institution: "Class XII",
      degree: "Higher Secondary",
      duration: "2024",
      grade: "89%",
      icon: "school",
    },
    {
      institution: "Class X",
      degree: "Secondary School",
      duration: "2022",
      grade: "97% · City Topper",
      icon: "school",
    },
  ],
};

export const projects = [
  {
    id: "lumora",
    title: "Lumora",
    subtitle: "AI-Powered Internal Knowledge Assistant",
    year: "2026",
    description:
      "An AI-powered internal knowledge assistant built for HR and IT knowledge retrieval, developed independently during a six-week internship at Space-O Technologies.",
    problem:
      "Employees struggled to quickly retrieve relevant information from scattered internal knowledge sources, leading to repeated manual searches and slow resolution times.",
    implementation:
      "Built a full RAG (Retrieval-Augmented Generation) pipeline integrating 7 company knowledge sources, indexing 2,500 sentence-level vectors with dynamic retrieval depth from k=3 to k=6. Implemented document versioning and pre-deletion logic to resolve vector-index duplication.",
    outcomes: [
      "Integrated 7 company knowledge sources",
      "Indexed 2,500 sentence-level vectors",
      "Average response times below 2 seconds",
      "85% correct cited responses across 20 real HR queries",
      "Built as sole developer over six weeks",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "ChromaDB",
      "Groq API",
      "all-MiniLM-L6-v2",
      "RAG",
      "LLaMA 3",
    ],
    github: "https://github.com/Diyap235/lumora-rag-knowledge-assistant",
    live: null,
    color: "#89947A",
  },
  {
    id: "nova-ai",
    title: "Nova AI",
    subtitle: "AI Writing Assistant Platform",
    year: "2025",
    description:
      "A full-stack AI writing assistant platform that helps users improve their writing through grammar checking, summarisation, keyword extraction, and content analysis.",
    problem:
      "Writers needed an integrated, accessible tool to improve content quality without switching between multiple applications.",
    implementation:
      "Designed and developed a full-stack platform with a Node.js backend, MongoDB data layer, and REST APIs. Deployed on Vercel for fast, reliable access.",
    outcomes: [
      "Grammar checking and correction",
      "Automatic summarisation",
      "Keyword extraction",
      "Content analysis",
      "Deployed and publicly accessible",
    ],
    technologies: ["Node.js", "MongoDB", "REST APIs", "Vercel"],
    github: null,
    live: "https://nova-ai-writing-assistant-platform.vercel.app/",
    color: "#B8755B",
  },
];

export const experience = [
  {
    id: "aws-captain",
    role: "Student Builder Group Leader (Club Captain)",
    organisation: "AWS Student Builder Group — CHARUSAT",
    duration: "September 2026 – Present",
    type: "Leadership",
    responsibilities: [
      "Lead the student technology community and direct team operations",
      "Shape community initiatives and drive opportunities connecting students with emerging technologies and industry practices",
      "Lead planning and execution of hands-on workshops, hackathons, bootcamps and technology career guidance sessions",
    ],
    note: "Previously served as Community Engagement Team Member (July 2025 – July 2026), contributing to events that collectively engaged 700+ participants.",
  },
  {
    id: "spaceo-intern",
    role: "Software Engineer Intern — AI & Full Stack",
    organisation: "Space-O Technologies",
    duration: "May 2026 – June 2026",
    type: "Industry",
    responsibilities: [
      "Independently developed Lumora — an internal AI-powered knowledge assistant using Python, FastAPI, React, ChromaDB and Groq API",
      "Built document ingestion, semantic search and conversational workflows",
      "Enabled employees to retrieve relevant information from internal knowledge sources",
    ],
    note: null,
  },
  {
    id: "gssoc",
    role: "Open Source Contributor",
    organisation: "GirlScript Summer of Code (GSSOC)",
    duration: "July 2025 – October 2025",
    type: "Open Source",
    responsibilities: [
      "Delivered 32+ merged pull requests to an open-source Job Portal",
      "Improved interface consistency, responsiveness and user experience",
      "Collaborated through GitHub issues, pull requests and code reviews",
    ],
    note: null,
  },
];

export const leadership = {
  headline: "Building the next generation of technology leaders.",
  description:
    "As AWS Student Builder Group Leader at CHARUSAT, I bring together curious minds and connect them with the tools, mentors, and opportunities they need to grow. Leadership, to me, is about creating space for others to thrive.",
  highlights: [
    {
      label: "700+",
      description: "Participants engaged through university-level and state-level technical events (as Community Engagement Team Member)",
    },
    {
      label: "Workshops",
      description: "Hands-on technical workshops on emerging technologies",
    },
    {
      label: "Hackathons",
      description: "Organised and participated in hackathons connecting students with industry",
    },
    {
      label: "Bootcamps",
      description: "Technology bootcamps and career guidance sessions",
    },
  ],
  initiatives: [
    "Planning and execution of technical events",
    "Cross-functional team coordination",
    "Community engagement and student development",
    "Collaboration with technology communities",
    "Creating student-industry connection opportunities",
  ],
};

export const achievements = [
  {
    title: "GirlScript Summer of Code 2025",
    highlight: "Top 2% · AIR 56",
    detail: "All India Rank 56 among 98,500+ participants",
    category: "Open Source",
  },
  {
    title: "Odoo × Gandhinagar 2026",
    highlight: "Grand Finale",
    detail: "Led team to the Grand Finale, selected among 20,000+ teams",
    category: "Hackathon",
  },
  {
    title: "Open Source Hackathon",
    highlight: "Rank 6",
    detail: "Organised by Google Developer Groups",
    category: "Hackathon",
  },
  {
    title: "Flipkart GRID 7.0",
    highlight: "Round 2",
    detail: "Shortlisted among 1,80,000+ participants",
    category: "Competition",
  },
  {
    title: "NEXOTHON 2025",
    highlight: "Rank 28",
    detail: "National-level hackathon",
    category: "Hackathon",
  },
  {
    title: "Academic Excellence",
    highlight: "City Rank 2",
    detail: "Class X · 97% · City Topper",
    category: "Academic",
  },
  {
    title: "Public Speaking & Essay Writing",
    highlight: "Winner",
    detail: "District-level competitions",
    category: "Academic",
  },
];

export const publications = [
  {
    title: "From Participant to Leader: The Dream I Carried Into College",
    year: "2026",
    publisher: "AWS Builder Center",
    description:
      "A personal reflection on the journey from being a curious participant in technology communities to becoming a student leader — and what that transition teaches about ambition, responsibility and growth.",
    url: "https://builder.aws.com/content/3KmCMNqKra9TOT260W8RVeBjLEJ/from-participant-to-leader-the-dream-i-carried-into-college",
  },
];

export const skills = {
  Programming: ["C", "C++", "Python", "JavaScript", "SQL"],
  "AI & Data": [
    "RAG",
    "NLP",
    "ChromaDB",
    "Sentence Transformers",
    "LLM APIs",
    "Machine Learning",
  ],
  Development: ["React", "Node.js", "FastAPI", "MongoDB", "REST APIs"],
  "Computer Science": [
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
  ],
  "Tools & Collaboration": ["Excel", "Jira", "Tableau"],
};

export const contact = {
  headline: "Every great story starts somewhere.",
  subtext:
    "Have an interesting idea, opportunity or project in mind? I'd love to hear from you.",
  email: "diyap2359@gmail.com",
  github: "https://github.com/Diyap235",
  linkedin: "https://www.linkedin.com/in/diya-h-prajapati/",
  location: "Vadodara, Gujarat, India",
};

// ============================================================
//  BOOKSHELF CONFIGURATION
//  Each book maps to a section. Colors use the warm editorial palette.
// ============================================================
export const books = [
  {
    id: "about",
    number: "01",
    title: "About Me",
    spine: "About Me",
    color: "#89947A",   // sage green
    textColor: "#F6F2E9",
    section: "about",
  },
  {
    id: "projects",
    number: "02",
    title: "Projects",
    spine: "Projects",
    color: "#B8755B",   // terracotta
    textColor: "#F6F2E9",
    section: "projects",
  },
  {
    id: "experience",
    number: "03",
    title: "Experience",
    spine: "Experience",
    color: "#806044",   // wood brown
    textColor: "#F6F2E9",
    section: "experience",
  },
  {
    id: "leadership",
    number: "04",
    title: "Leadership",
    spine: "Leadership",
    color: "#6B7F72",   // deep sage
    textColor: "#F6F2E9",
    section: "leadership",
  },
  {
    id: "achievements",
    number: "05",
    title: "Achievements",
    spine: "Achievements",
    color: "#9C7E5E",   // warm tan
    textColor: "#F6F2E9",
    section: "achievements",
  },
  {
    id: "publications",
    number: "06",
    title: "Publications",
    spine: "Publications",
    color: "#7D6B8A",   // dusty mauve
    textColor: "#F6F2E9",
    section: "publications",
  },
  {
    id: "skills",
    number: "07",
    title: "Skills",
    spine: "Skills",
    color: "#5B7A8A",   // dusty blue
    textColor: "#F6F2E9",
    section: "skills",
  },
  {
    id: "contact",
    number: "08",
    title: "Contact",
    spine: "Contact",
    color: "#C4A882",   // cream tan
    textColor: "#28251F",
    section: "contact",
  },
];
