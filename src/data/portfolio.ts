export const personalInfo = {
  name: "Muhammad Siddique",
  initials: "MS",
  title: "Software Engineer (Full-Stack | Backend | DevOps)",
  phone: "0310-8741623",
  email: "maliksaddique139@gmail.com",
  github: "https://github.com/MalikSaddique",
  linkedin: "https://www.linkedin.com/in/muhammad-siddique-119860228",
  upwork: "https://www.upwork.com/freelancers/~018b29778654c01ced",
  heroTagline:
    "Backend & cloud engineer building production Go APIs, real-time systems, and VoIP automation, shipped with Docker, Kubernetes, and CI/CD.",
  objective:
    "Backend & Cloud Developer with hands-on experience building production APIs in Golang and deploying them with Docker, Kubernetes and CI/CD pipelines. Built a real-time gold tracking platform and a FreeSWITCH/SIP-based call automation platform, and designed Kubernetes deployments for an email verification system. Experienced with Redis, MongoDB, PostgreSQL, WebSockets and message queues. Adept at collaborating with cross-functional teams, preparing technical documentation, and delivering reliable, high-performance software solutions.",
  aboutTech: ["Go", "Next.js", "Docker", "Kubernetes", "AWS", "PostgreSQL"],
  typewriterRoles: [
    "Backend Engineer",
    "Cloud Developer",
    "Full-Stack Developer",
    "DevOps Engineer",
  ],
};

export const stats = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Projects Completed", value: 6, suffix: "+" },
  { label: "Certs & Awards", value: 4, suffix: "" },
  { label: "Core Stack", value: 0, suffix: "", text: "Go · Next.js · K8s · AWS" },
];

export const skills = [
  {
    category: "Languages",
    icon: "code",
    items: ["Go", "C++", "JavaScript", "Python"],
    proficiency: 90,
  },
  {
    category: "Backend",
    icon: "backend",
    items: ["Node.js", "REST APIs", "WebSockets", "GraphQL"],
    proficiency: 90,
  },
  {
    category: "Frontend",
    icon: "layout",
    items: [
      "React.js",
      "Next.js",
      "REST API Integration",
      "Responsive UI Design",
    ],
    proficiency: 82,
  },
  {
    category: "Databases",
    icon: "database",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
    proficiency: 88,
  },
  {
    category: "DevOps & Cloud",
    icon: "server",
    items: [
      "Docker",
      "Kubernetes",
      "AWS",
      "GitHub Actions",
      "CI/CD Pipelines",
      "Ubuntu Linux",
    ],
    proficiency: 87,
  },
  {
    category: "Messaging & Monitoring",
    icon: "monitoring",
    items: ["Kafka", "NSQ", "Grafana"],
    proficiency: 80,
  },
  {
    category: "VoIP & Telephony",
    icon: "voip",
    items: ["FreeSWITCH", "SIP Trunking", "Call Routing"],
    proficiency: 82,
  },
  {
    category: "Testing & QA",
    icon: "test",
    items: [
      "Manual Testing",
      "API Testing",
      "Postman",
      "Debugging",
      "Bug Reporting",
    ],
    proficiency: 82,
  },
  {
    category: "Version Control",
    icon: "git",
    items: ["Git", "GitHub"],
    proficiency: 92,
  },
  {
    category: "Project Management",
    icon: "project",
    items: [
      "Requirement Gathering",
      "Sprint Planning",
      "Task Breakdown",
      "Documentation",
    ],
    proficiency: 80,
  },
  {
    category: "Tools & Collaboration",
    icon: "tools",
    items: [
      "VS Code",
      "Visual Studio",
      "Google Meet",
      "Zoom",
      "Cursor",
      "Jira",
      "MS SQL Server",
    ],
    proficiency: 85,
  },
];

export const experience = [
  {
    id: "capregsoft",
    role: "Backend Developer / Technical Officer",
    company: "Capregsoft Pvt Ltd",
    period: "Feb 2025 – Present",
    icon: "backend",
    highlights: [
      "Developed and maintained production RESTful APIs in Golang, with WebSockets for real-time features.",
      "Led backend and frontend development of OroTracker.com, a real-time gold tracking platform, covering database design, API logic and secure endpoints.",
      "Led development of Skylink, a full-stack lead automation platform with FreeSWITCH/SIP call handling.",
      "Led MailAvail, an email verification platform, and developed its backend, Kubernetes manifests and CI/CD pipeline.",
      "Deployed containerized services with Docker and Kubernetes, and automated releases with CI/CD pipelines.",
      "Tested APIs with Postman and collaborated through GitHub using branches, issues and pull requests.",
    ],
  },
  {
    id: "egeeks",
    role: "Networking Intern",
    company: "eGeeks-Global",
    period: "Nov 2024 – Jan 2025",
    icon: "network",
    highlights: [
      "Troubleshot system and network issues and configured a Sophos firewall, including web content categorization rules.",
      "Installed, configured and upgraded hardware and software to keep IT systems running smoothly.",
      "Documented IT processes, configurations and troubleshooting steps for the team.",
    ],
  },
];

export const projects = [
  {
    id: "orotracker",
    title: "OroTracker.com",
    role: "Project Leader",
    category: "Go",
    tags: ["Go", "Next.js", "MongoDB", "WebSockets", "Docker", "Kubernetes"],
    description:
      "A web-based platform developed in Golang to track live gold rates. Complete backend setup, real-time API development, and deployment using Docker and Kubernetes.",
    detail:
      "Led end-to-end development of a real-time gold rate tracking platform: database design, secure REST endpoints, WebSocket price streaming, and production deployment on Kubernetes.",
    github: "https://orotracker.com/",
  },
  {
    id: "skylink",
    title: "Skylink – Intelligent Call Management",
    role: "Project Lead · Full Stack · FreeSWITCH/SIP",
    category: "Full-Stack",
    tags: ["Go", "Next.js", "FreeSWITCH", "MongoDB", "AWS"],
    description:
      "Full-stack call management and lead automation platform for real estate companies, automating agent lead call initiation, recording and engagement.",
    detail:
      "Built the telephony infrastructure with FreeSWITCH and SIP trunks for real-time call routing and recording. Integrated WhatsApp, Mailchimp, ElevenLabs (AI voice), OpenAI, TikTok, Facebook and Bitrix CRM, automating the full lead lifecycle from social media capture to follow-up and CRM sync.",
    github: "https://skyos.me", 
  },
  {
    id: "mailavail",
    title: "MailAvail – Email Verification Platform",
    role: "Project Lead · Go + DevOps",
    category: "DevOps",
    tags: ["Go", "GraphQL", "Next.js", "Kubernetes", "GitHub Actions", "NSQ"],
    description:
      "Led and developed an email verification platform, wrote its Kubernetes manifests, and set up CI/CD for automated rollout.",
    detail:
      "Built queue-based processing for outbound verification with NSQ, containerized services with Docker, and automated deployments to Kubernetes through GitHub Actions CI/CD.",
    github: "https://mailavail.org", 
  },
  {
    id: "chat-app",
    title: "Chat Application",
    role: "Go",
    category: "Go",
    tags: ["Go", "WebSockets", "Goroutines", "Channels"],
    description:
      "WebSocket-based real-time chatroom with concurrent messaging support, showcasing Go's concurrency model.",
    detail:
      "Demonstrates goroutines, channels, and WebSocket handling for real-time bidirectional communication.",
    github: "https://github.com/MalikSaddique/chat_application_go",
  },
  // {
  //   id: "file-analyzer",
  //   title: "File Analyzer Tool",
  //   role: "Go",
  //   category: "Go",
  //   tags: ["Go", "CLI", "Goroutines"],
  //   description:
  //     "Command-line app to parse and analyze large files efficiently using goroutines and memory optimization.",
  //   detail:
  //     "Optimized for large file processing with concurrent goroutine workers and memory-efficient streaming.",
  //   github: "https://github.com/MalikSaddique/go_learning", 
  // },
];

export const education = {
  degree: "Bachelor's Degree in Software Engineering",
  institution: "HITEC University",
  period: "2020 – 2024",
  cgpa: "3.43",
};

export const certifications = [
  {
    id: "hcia",
    title: "HCIA-Datacom (Certification)",
    issuer: "Huawei",
    date: "July 2023",
    description:
      "Network fundamentals, routing/switching, network security.",
    icon: "network",
  },
  {
    id: "coursera",
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Coursera (Google)",
    date: "August 2024",
    description:
      "Networking protocols, services, cloud computing.",
    icon: "cert",
  },
  {
    id: "iot",
    title: "IOT Based Project Competition",
    issuer: "UET Taxila (GetInnovative)",
    date: "May 29, 2024",
    description:
      "Competed against top final-year projects from different universities.",
    icon: "trophy",
  },
  {
    id: "huawei-ict",
    title: "Huawei ICT Competition 2022–2023",
    issuer: "HITEC University",
    date: "Aug 2023",
    description:
      "Selected in top 100 candidates nationwide (Pakistan).",
    icon: "award",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects", hasDropdown: true },
  { label: "Education", href: "#education" },
  { label: "More", href: "#certifications", hasMoreDropdown: true },
  { label: "Contact", href: "#contact" },
];

export const marqueeTech = [
  "Go",
  "Next.js",
  "React",
  "GraphQL",
  "Docker",
  "Kubernetes",
  "AWS",
  "GitHub Actions",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Kafka",
  "NSQ",
  "Grafana",
  "WebSockets",
  "FreeSWITCH",
  "Python",
  "C++",
  "Linux",
  "Postman",
];
