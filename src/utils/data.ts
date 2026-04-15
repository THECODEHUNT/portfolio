// Utility to decode Base64 strings
export const decryptData = (encoded: string) => {
  try {
    return atob(encoded);
  } catch (e) {
    return encoded;
  }
};

export const CASE_FILES = [
  {
    id: "01",
    title: "DeepShield AI",
    category: "Ongoing Research",
    description: "Developing a research-based concept for detecting deepfake videos, manipulated images, and synthetic voice content using AI techniques.",
    findings: "Studying deepfake detection techniques, analyzing metadata inconsistencies, and exploring AI-generated media patterns. Learning ML concepts at a beginner level.",
    status: "ACTIVE",
    reportUrl: "/images/case-01-report.pdf"
  },
  {
    id: "02",
    title: "E-Commerce Security Analysis",
    category: "Web Application",
    description: "Performed basic security analysis on a sample e-commerce application to identify common web vulnerabilities.",
    findings: "Identified vulnerabilities like weak authentication, improper validation, and session management issues. Documented findings for remediation.",
    status: "CLOSED",
    reportUrl: "/images/case-02-report.pdf"
  },
  {
    id: "03",
    title: "Network Traffic Analysis",
    category: "Network Security",
    description: "Analyzed network packets using Wireshark to understand traffic flow and detect anomalies in a lab environment.",
    findings: "Practiced packet inspection and protocol analysis (HTTP, DNS, TCP/IP). Identified baseline traffic patterns and simulated anomaly detection.",
    status: "CLOSED",
    reportUrl: "/images/case-03-report.pdf"
  }
];

export const EXPERIENCES_DATA = [
  {
    id: "i4c",
    role: "Cybersecurity Forensic Intern",
    company: "Indian Cyber Coordination Centre (I4C), MHA",
    period: "Nov 2025 - Jan 2026",
    description: "Worked on cyber fraud and digital forensics cases under structured investigation workflows.",
    missionDebrief: [
      "Worked on cyber fraud and digital forensics cases.",
      "Performed web application security testing (CyTrain).",
      "Assisted in forensic documentation and case reporting.",
      "Gained exposure to evidence handling and verification processes.",
      "Worked under structured investigation workflows."
    ],
    techStack: ["Autopsy", "Wireshark", "Python", "Burp Suite", "Linux"],
    evidence: [
      { type: "Certificate", url: "/images/i4c-internship.jpeg", title: "I4C Internship Selection" },
      { type: "Gallery", url: "/images/i4c-img1.jpeg", title: "I4C Internship Gallery" },
      { type: "Gallery", url: "/images/i4c-img2.jpeg", title: "I4C Internship Gallery" }
    ]
  },
  {
    id: "gurugram",
    role: "Cyber Security Summer Intern",
    company: "Gurugram Police",
    period: "June 2025 - July 2025",
    description: "Gained hands-on experience with digital forensics tools and researched AI-based threat detection.",
    missionDebrief: [
      "Gained hands-on experience with Autopsy.",
      "Worked on data investigation and evidence handling.",
      "Researched AI-based deepfake detection.",
      "Participated in cyber threat analysis."
    ],
    techStack: ["Autopsy", "Digital Forensics", "AI Research", "Threat Analysis"],
    evidence: [
      { type: "Certificate", url: "/images/gurugram-police-cert.jpg", title: "Gurugram Police Certificate" },
      { type: "Gallery", url: "/images/GPCSSI-img1.jpeg", title: "Gurugram Police Gallery" },
      { type: "Gallery", url: "/images/achievements.jpeg", title: "Gurugram Police Gallery" },
      { type: "Gallery", url: "/images/forensic-lab.jpeg", title: "Forensic Lab Session" }
    ]
  },
  {
    id: "deloitte",
    role: "Cybersecurity Virtual Experience",
    company: "Deloitte (Forage)",
    period: "Aug 2025",
    description: "Investigated simulated cyber incidents and analyzed web activity logs.",
    missionDebrief: [
      "Analyzed web activity logs.",
      "Investigated simulated cyber incidents.",
      "Applied incident response techniques."
    ],
    techStack: ["Log Analysis", "Incident Response", "Cybersecurity"],
    evidence: [
      { type: "Certificate", url: "/images/deloitte-cert.jpeg", title: "Deloitte Virtual Experience" }
    ]
  },
  {
    id: "walmart",
    role: "Advanced Software Engineering Experience",
    company: "Walmart Global Tech (Forage)",
    period: "Sep 2025",
    description: "Focused on data structures, system design, and software engineering fundamentals.",
    missionDebrief: [
      "Built data structures in Java.",
      "Designed UML & ER diagrams.",
      "Worked on system design concepts."
    ],
    techStack: ["Java", "Data Structures", "System Design", "UML"],
    evidence: [
      { type: "Certificate", url: "/images/walmart-cert.jpeg", title: "Walmart Global Tech Certificate" }
    ]
  },
  {
    id: "creditors",
    role: "Frontend Web Developer",
    company: "Creditors India Finance",
    period: "Jan 2022 - May 2023",
    description: "Developed responsive UI components and integrated backend APIs for a financial application.",
    missionDebrief: [
      "Developed web application using React.js.",
      "Integrated backend APIs.",
      "Built responsive UI components.",
      "Implemented authentication systems.",
      "Participated in testing and code reviews."
    ],
    techStack: ["React.js", "JavaScript", "Responsive Design", "API Integration"],
    evidence: [
      { type: "Project", url: "/images/finance-app.jpg", title: "Finance Web App" }
    ]
  }
];

export const EDUCATION_LOGS = [
  {
    id: 'iit-mandi',
    type: 'Technical Specialization',
    title: 'Minor in CSE & Advanced Technologies',
    institution: 'IIT Mandi (CCE)',
    period: '2024 - 2026',
    status: 'COMPLETED',
    highlight: true,
    modules: ['System Architecture', 'Data Structures', 'Cybersecurity Fundamentals'],
    evidence: [
      { type: "Certificate", url: "/images/iit-mandi-cert.jpg", title: "IIT Mandi Minor Certificate" },
      { type: "Gallery", url: "/images/classmate.jpeg", title: "IIT Mandi Gallery" },
      { type: "Gallery", url: "/images/mam.jpg", title: "IIT Mandi Gallery" }
    ],
    report: {
      academicDetails: [
        "Focused on system architecture, data structures, and cybersecurity fundamentals.",
        "Hands-on experience with core computer science concepts.",
        "Advanced technology training through CCE."
      ],
      certificates: [
        { title: "Minor in CSE", issuer: "IIT Mandi", date: "2026" }
      ],
      photos: ["/images/iit-mandi-cert.jpeg"]
    }
  },
  {
    id: 'du',
    type: 'Academic Foundation',
    title: 'Bachelor of Arts',
    institution: 'Delhi University',
    period: '2019 - 2022',
    status: 'COMPLETED',
    highlight: false,
    modules: ['Analytical Skills', 'Research Methodology'],
    evidence: [
      { type: "Certificate", url: "/images/du-degree.jpg", title: "Bachelor of Arts Degree" },
      { type: "Gallery", url: "/images/state.jpeg", title: "Delhi University Gallery" }
    ],
    report: {
      academicDetails: [
        "Developed strong analytical and research skills.",
        "Foundation in humanities and social sciences.",
        "Graduated from Delhi University."
      ],
      certificates: [
        { title: "Bachelor of Arts", issuer: "Delhi University", date: "2022" }
      ],
      photos: ["/images/du-degree.jpg"]
    }
  },
  {
    id: 'certs',
    type: 'Professional Development',
    title: 'Cybersecurity Certifications',
    institution: 'Various',
    period: 'CURRENT',
    status: 'IN_PROGRESS',
    progress: 50,
    highlight: false,
    modules: ['CEH (in progress)', 'Cybersecurity Learning Paths'],
    evidence: null,
    report: {
      academicDetails: [
        "Currently pursuing Certified Ethical Hacker (CEH).",
        "Completed multiple cybersecurity learning paths on various platforms.",
        "Continuous learning in forensics and network security."
      ],
      certificates: [
        { title: "CEH", issuer: "EC-Council", date: "In Progress" }
      ],
      photos: []
    }
  }
];

export const WRITE_UPS = [
  {
    id: "wu-01",
    title: "Deepfake Detection Methodologies",
    platform: "LinkedIn",
    date: "July 2025",
    description: "Researching Generative AI and how forensic artifacts can be used to identify synthetic media.",
    tags: ["AI", "Forensics", "Research"],
    url: "https://www.linkedin.com/in/pawanpreetkaur-cyber/"
  },
  {
    id: "wu-02",
    title: "Network Traffic Analysis Basics",
    platform: "LinkedIn",
    date: "Aug 2025",
    description: "Learning to analyze network packets using Wireshark to understand protocol behavior.",
    tags: ["Wireshark", "Networking", "Learning"],
    url: "https://www.linkedin.com/in/pawanpreetkaur-cyber/"
  }
];

export const LAB_MODULES = [
  {
    id: "osint",
    title: "OSINT LAB",
    icon: "Search",
    color: "neon-blue",
    description: "Exploring open-source intelligence techniques. Learning tools like Maltego CE and practicing OSINT workflows."
  },
  {
    id: "forensics",
    title: "DIGITAL FORENSICS",
    icon: "ShieldAlert",
    color: "neon-purple",
    description: "Learning investigation techniques including evidence acquisition and analysis with tools like Autopsy and FTK Imager."
  },
  {
    id: "network",
    title: "NETWORK ANALYSIS",
    icon: "Activity",
    color: "neon-accent",
    description: "Learning network traffic analysis and monitoring techniques using Wireshark."
  },
  {
    id: "exploit",
    title: "EXPLOITATION LAB",
    icon: "Terminal",
    color: "red-500",
    description: "Understanding basic web vulnerabilities such as XSS and SQL Injection in safe lab environments."
  }
];
