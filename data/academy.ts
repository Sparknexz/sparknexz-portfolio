export const SKILLQUEST_URL =
  process.env.NEXT_PUBLIC_SKILLQUEST_URL || 'https://sparknexz-skillquest.vercel.app/';

export type CourseStatus = 'Available on SkillQuest' | 'Coming Soon';

export interface AcademyCourse {
  id: string;
  slug: string;
  title: string;
  category:
    | 'HTML Fundamentals'
    | 'CSS and Responsive Design'
    | 'JavaScript'
    | 'React Development'
    | 'Git and GitHub'
    | 'Full-Stack Development';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  status: CourseStatus;
  summary: string;
  topics: string[];
  practicalTask: string;
  roadmapStep: string;
}

export const academyCourses: AcademyCourse[] = [
  {
    id: 'COURSE-01',
    slug: 'html-fundamentals',
    title: 'HTML Fundamentals & Semantic Structure',
    category: 'HTML Fundamentals',
    level: 'Beginner',
    status: 'Available on SkillQuest',
    roadmapStep: 'Step 01 • Web Foundations',
    summary:
      'Master semantic HTML5 elements, accessible document structure, forms, and clean markup practices used in production web apps.',
    topics: [
      'Semantic tags (header, main, section, article, footer)',
      'Accessible forms, labels, and input validation',
      'SEO-friendly headings and metadata basics',
    ],
    practicalTask: 'Build a multi-section semantic profile and enquiry page.',
  },
  {
    id: 'COURSE-02',
    slug: 'css-responsive-design',
    title: 'CSS & Responsive Design Systems',
    category: 'CSS and Responsive Design',
    level: 'Beginner',
    status: 'Available on SkillQuest',
    roadmapStep: 'Step 02 • Layout & Styling',
    summary:
      'Learn modern Flexbox, CSS Grid, responsive breakpoints, design tokens, and mobile-first layout engineering.',
    topics: [
      'Flexbox & CSS Grid layout patterns',
      'Mobile-first breakpoints & fluid typography',
      'CSS variables, transitions, and reduced-motion support',
    ],
    practicalTask: 'Convert a static layout into a responsive 3-breakpoint UI.',
  },
  {
    id: 'COURSE-03',
    slug: 'javascript-essentials',
    title: 'JavaScript for Web Engineering',
    category: 'JavaScript',
    level: 'Intermediate',
    status: 'Available on SkillQuest',
    roadmapStep: 'Step 03 • Core Logic & DOM',
    summary:
      'Develop strong problem-solving skills with ES6+ JavaScript, DOM manipulation, async fetch workflows, and clean state handling.',
    topics: [
      'Functions, arrays, objects, and ES6+ syntax',
      'DOM events, form handling, and client-side validation',
      'Promises, async/await, and REST API integration',
    ],
    practicalTask: 'Build an interactive filterable catalogue powered by JSON data.',
  },
  {
    id: 'COURSE-04',
    slug: 'react-development',
    title: 'React Component Architecture',
    category: 'React Development',
    level: 'Intermediate',
    status: 'Coming Soon',
    roadmapStep: 'Step 04 • Modern Frontend',
    summary:
      'Design reusable UI components, manage application state cleanly, and build multi-view web interfaces with React.',
    topics: [
      'Component composition, props, and hooks',
      'State management & controlled forms',
      'Routing, data fetching, and UI performance',
    ],
    practicalTask: 'Build a modular dashboard interface with search and filtering.',
  },
  {
    id: 'COURSE-05',
    slug: 'git-and-github',
    title: 'Git & GitHub Collaboration Workflow',
    category: 'Git and GitHub',
    level: 'Beginner',
    status: 'Coming Soon',
    roadmapStep: 'Step 05 • Version Control',
    summary:
      'Learn branching, clean commit hygiene, pull requests, and collaborative code review workflows used by engineering teams.',
    topics: [
      'Repositories, commits, branches, and merges',
      'Resolving merge conflicts cleanly',
      'Pull requests, issues, and project documentation',
    ],
    practicalTask: 'Complete a feature-branch workflow with a clean pull request.',
  },
  {
    id: 'COURSE-06',
    slug: 'fullstack-development',
    title: 'Full-Stack Web Application Engineering',
    category: 'Full-Stack Development',
    level: 'Advanced',
    status: 'Coming Soon',
    roadmapStep: 'Step 06 • Production Systems',
    summary:
      'Connect frontend interfaces with backend APIs, relational databases, authentication, and cloud deployment.',
    topics: [
      'REST API design & server-side validation',
      'Database schema modeling & queries',
      'Environment configuration & cloud deployment',
    ],
    practicalTask: 'Deploy an end-to-end full-stack web application.',
  },
];

export const academyPillars = [
  {
    title: 'Structured Learning Roadmaps',
    description:
      'Step-by-step progression from HTML and CSS fundamentals to JavaScript, React, Git, and full-stack engineering.',
  },
  {
    title: 'Interactive Coding & Practical Tasks',
    description:
      'Hands-on coding exercises and guided tasks on SkillQuest rather than passive video-only watching.',
  },
  {
    title: 'Project-Based Learning',
    description:
      'Every track connects directly to real-world deliverables and SparkNexz Project Store architectures.',
  },
  {
    title: 'Gamified Progression',
    description:
      'XP milestones, streak consistency, and structured challenge levels built into the SkillQuest platform.',
  },
  {
    title: 'Practical Assessments',
    description:
      'Code evaluation and concept checks designed to verify genuine implementation understanding.',
  },
  {
    title: 'Course Completion Certificates',
    description:
      'SparkNexz-issued completion credentials awarded after finishing required modules and practical evaluations.',
  },
];
