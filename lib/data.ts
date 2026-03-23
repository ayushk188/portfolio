// lib/data.ts
import { Project, Skill, Experience, Certificate, Achievement } from '@/types';

export const personalInfo = {
  name: 'Ayush Kamboj',
  title: 'Full Stack Web Developer',
  tagline: 'Building production-grade full-stack applications with clean, scalable code — from smart contracts to SaaS.',
  bio: `I'm a Computer Science undergrad at LPU passionate about full-stack development, blockchain, and AI. I build decentralized apps, SaaS platforms, and REST APIs — turning complex problems into elegant, performant solutions.`,
  email: 'ayushkamboj699@gmail.com',
  phone: '+91-8445713516',
  location: 'Punjab, India',
  github: 'https://github.com/ayushk188',
  linkedin: 'https://www.linkedin.com/in/ayush-kamboj/',
  resumeUrl: '/resume.pdf',
  availableForWork: true,
};

export const projects: Project[] = [
  {
    id: '1',
    title: 'Web3 ChatApp — Decentralized Messaging Dapp',
    description: 'Ethereum-based messaging protocol managing friendships and conversation metadata fully on-chain without centralized infrastructure dependencies.',
    longDescription: 'Designed and deployed an Ethereum-based messaging protocol managing friendships and conversation metadata fully on-chain without centralized infrastructure dependencies. Reduced gas usage by ~20% through struct packing, state-write minimization, and Solidity function visibility optimization. Implemented keccak256 hashing to generate deterministic conversation IDs, eliminating duplicate threads and preserving consistent participant mapping across distributed network users. Built a responsive Next.js + React frontend with MetaMask and Web3Modal integration, improving wallet accessibility and reducing authentication friction by ~25% during structured usability testing.',
    tags: ['Next.js', 'React.js', 'JavaScript', 'Solidity', 'Hardhat', 'Ethers.js', 'MetaMask', 'Web3Modal', 'CSS Modules'],
    github: 'https://github.com/ayushk188',
    live: 'https://github.com/ayushk188',
    featured: true,
    year: "Feb '26",
  },
  {
    id: '2',
    title: 'AI Email Automation Platform (SaaS)',
    description: 'Full-stack AI-driven email automation SaaS supporting content generation, personalization, and scheduled delivery.',
    longDescription: 'Engineered a full-stack AI-driven email automation platform supporting content generation, personalization, and scheduled delivery across 100+ structured test workflows. Structured REST APIs with Clerk-based authentication and refined PostgreSQL schemas via Prisma, cutting redundant database queries by ~30% through indexing and query tuning. Integrated OpenAI services with controlled prompt logic, dynamic tone modulation, and context handling, decreasing manual drafting time by ~60% while preserving structured output consistency. Orchestrated asynchronous job scheduling and delivery tracking for scalable transactional email processing.',
    tags: ['Node.js', 'PostgreSQL', 'Prisma', 'Next.js', 'TypeScript', 'OpenAI API', 'SendGrid', 'Clerk (JWT)'],
    github: 'https://github.com/ayushk188',
    featured: true,
    year: "Jun '25",
  },
];

export const skills: Skill[] = [
  // Languages
  { name: 'Java', level: 85, category: 'languages', icon: 'devicon-java-plain' },
  { name: 'JavaScript', level: 88, category: 'languages', icon: 'devicon-javascript-plain' },
  { name: 'Python', level: 80, category: 'languages', icon: 'devicon-python-plain' },
  { name: 'C++', level: 82, category: 'languages', icon: 'devicon-cplusplus-plain' },
  { name: 'Solidity', level: 75, category: 'languages' },
  { name: 'C', level: 78, category: 'languages', icon: 'devicon-c-plain' },
  { name: 'PHP', level: 65, category: 'languages', icon: 'devicon-php-plain' },

  // Frontend
  { name: 'React.js', level: 88, category: 'frontend', icon: 'devicon-react-original' },
  { name: 'Next.js', level: 86, category: 'frontend', icon: 'devicon-nextjs-plain' },
  { name: 'Node.js', level: 85, category: 'frontend', icon: 'devicon-nodejs-plain' },
  { name: 'EthersJS', level: 75, category: 'frontend' },
  { name: 'HTML', level: 90, category: 'frontend', icon: 'devicon-html5-plain' },
  { name: 'CSS', level: 88, category: 'frontend', icon: 'devicon-css3-plain' },
  { name: 'Tailwind CSS', level: 85, category: 'frontend', icon: 'devicon-tailwindcss-original' },

  // Backend / Tools
  { name: 'MongoDB', level: 78, category: 'backend', icon: 'devicon-mongodb-plain' },
  { name: 'MySQL', level: 80, category: 'backend', icon: 'devicon-mysql-plain' },
  { name: 'Postman', level: 82, category: 'tools', icon: 'devicon-postman-plain' },
  { name: 'XAMPP', level: 72, category: 'tools' },
  { name: 'VS Code', level: 95, category: 'tools', icon: 'devicon-vscode-plain' },
  { name: 'Git', level: 88, category: 'tools', icon: 'devicon-git-plain' },
  { name: 'GitHub', level: 88, category: 'tools', icon: 'devicon-github-original' },
];

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Data Structures & Algorithm Training',
    company: 'Lovely Professional University',
    location: 'Punjab, India',
    startDate: 'Jun 2025',
    endDate: 'Jul 2025',
    description: [
      'Completed structured training covering core Data Structures & Algorithmic paradigms including recursion, sorting, searching, trees, graph traversal, and dynamic programming techniques.',
      'Applied concepts by building an interactive Sorting Algorithm Visualizer demonstrating step-by-step execution flow and time-complexity behavior of major sorting techniques.',
      'Practiced writing optimized C++ implementations while analyzing time-space trade-offs using Big-O notation.',
    ],
    technologies: ['Java', 'Data Structures', 'Algorithms'],
    type: 'work',
  },
  {
    id: '2',
    role: 'B.Tech — Computer Science & Engineering',
    company: 'Lovely Professional University',
    location: 'Punjab, India',
    startDate: 'Aug 2023',
    endDate: 'Present',
    description: [
      'CGPA: 7.41 — pursuing a full-stack and systems-focused curriculum.',
      'Independently built production-grade projects spanning full-stack web apps, blockchain dApps, and AI SaaS.',
      'Solved 250+ DSA problems across LeetCode and GeeksForGeeks.',
    ],
    technologies: ['Next.js', 'React.js', 'Solidity', 'Node.js', 'PostgreSQL'],
    type: 'education',
  },
  {
    id: '3',
    role: 'Intermediate',
    company: 'Dellmond International School',
    location: 'Saharanpur, UP',
    startDate: 'Apr 2022',
    endDate: 'Mar 2023',
    description: ['Percentage: 74'],
    technologies: [],
    type: 'education',
  },
  {
    id: '4',
    role: 'Matriculation',
    company: 'Dellmond International School',
    location: 'Saharanpur, UP',
    startDate: 'Apr 2020',
    endDate: 'Mar 2021',
    description: ['Percentage: 72'],
    technologies: [],
    type: 'education',
  },
];

export const certificates: Certificate[] = [
  {
    id: '1',
    title: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    date: 'Feb 2026',
    credentialUrl: 'https://www.hackerrank.com/certificates',
    category: 'DSA',
  },
  {
    id: '2',
    title: 'JavaScript (Intermediate)',
    issuer: 'HackerRank',
    date: 'Feb 2026',
    credentialUrl: 'https://www.hackerrank.com/certificates',
    category: 'Languages',
  },
  {
    id: '3',
    title: 'Node – Hacker Rank',
    issuer: 'HackerRank',
    date: 'Feb 2026',
    credentialUrl: 'https://www.hackerrank.com/certificates',
    category: 'Backend',
  },
  {
    id: '4',
    title: 'NPTEL – Cloud Computing',
    issuer: 'NPTEL',
    date: 'Nov 2025',
    credentialUrl: 'https://nptel.ac.in',
    category: 'Cloud',
  },
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: '250+ Problems Solved on LeetCode & GFG',
    description: 'Sharpened problem-solving and algorithmic thinking by consistently solving challenges across LeetCode and GeeksForGeeks.',
    date: 'Feb 2026',
    icon: '🧠',
    category: 'coding',
    link: 'https://leetcode.com',
  },
  {
    id: '2',
    title: '5 Stars in Java on HackerRank',
    description: 'Achieved 5-star rating in Java on HackerRank, demonstrating strong language proficiency.',
    date: 'Jan 2025',
    icon: '⭐',
    category: 'award',
    link: 'https://www.hackerrank.com',
  },
  {
    id: '3',
    title: '5 Stars in Python on HackerRank',
    description: 'Achieved 5-star rating in Python on HackerRank, validating expertise in Python programming.',
    date: 'Jan 2025',
    icon: '🐍',
    category: 'award',
    link: 'https://www.hackerrank.com',
  },
  {
    id: '4',
    title: 'Earned Hacker Rank on HackerRank',
    description: 'Earned the prestigious Hacker Rank badge on HackerRank through consistent problem-solving and competitive performance.',
    date: 'Jan 2025',
    icon: '🏆',
    category: 'award',
    link: 'https://www.hackerrank.com',
  },
];