import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: '[Your Full Name]',
    title: 'B.Tech AI & ML Student',
    subtitle: 'Aspiring AI Engineer | Software Developer | Tech Enthusiast',
    intro:
      'I am an enthusiastic Artificial Intelligence and Machine Learning student passionate about building innovative solutions using technology and programming.',
    photoUrl: '/src/assets/images/profile_avatar_studio_1796978809703.jpg',
    email: '',
    githubUrl: '',
    linkedinUrl: '',
    location: '',
  },
  about: {
    headline: 'Bridging foundational computer science with applied machine intelligence.',
    summary:
      'Currently pursuing a B.Tech in Artificial Intelligence and Machine Learning at REVA University, I enjoy turning complex ideas into reliable, human-centered software.',
    blocks: [
      {
        id: 'about-edu',
        label: '01. Educational Background',
        title: 'B.Tech in AI & ML at REVA University',
        content:
          'Part of the 2025–2029 undergraduate cohort, building a structured academic foundation in mathematics, data structures, algorithms, and artificial intelligence systems.',
      },
      {
        id: 'about-aiml',
        label: '02. Interest in AI & ML',
        title: 'Exploring Intelligent Systems',
        content:
          'Deeply curious about how machine learning models and generative AI can assist decision-making, automate campus workflows, and augment everyday software.',
      },
      {
        id: 'about-prog',
        label: '03. Programming Journey',
        title: 'From Core Languages to Modern Web',
        content:
          'Developing versatility across C, Python, Java, and SQL alongside full-stack web tools like React, TypeScript, Tailwind CSS, and Firebase.',
      },
      {
        id: 'about-problem',
        label: '04. Real-World Problem Solving',
        title: 'Practical Engineering Focus',
        content:
          'Committed to learning by building—creating clean, maintainable applications designed to solve tangible coordination and productivity challenges.',
      },
    ],
  },
  education: [
    {
      id: 'edu-reva',
      degree: 'B.Tech in Artificial Intelligence and Machine Learning',
      institution: 'REVA University',
      batch: '2025–2029',
      details:
        'Undergraduate engineering program focusing on artificial intelligence, machine learning, programming foundations, database systems, and software development.',
    },
  ],
  skills: [
    // Programming
    { id: 'sk-c', name: 'C', category: 'Programming', level: null },
    { id: 'sk-python', name: 'Python', category: 'Programming', level: null },
    { id: 'sk-java', name: 'Java', category: 'Programming', level: null },
    { id: 'sk-sql', name: 'SQL', category: 'Programming', level: null },
    // Web Development
    { id: 'sk-html', name: 'HTML', category: 'Web Development', level: null },
    { id: 'sk-css', name: 'CSS', category: 'Web Development', level: null },
    { id: 'sk-js', name: 'JavaScript', category: 'Web Development', level: null },
    { id: 'sk-react', name: 'React', category: 'Web Development', level: null },
    // Database
    { id: 'sk-mysql', name: 'MySQL', category: 'Database', level: null },
    { id: 'sk-firebase', name: 'Firebase', category: 'Database', level: null },
    // Tools
    { id: 'sk-github', name: 'GitHub', category: 'Tools', level: null },
    { id: 'sk-vscode', name: 'VS Code', category: 'Tools', level: null },
    { id: 'sk-aistudio', name: 'Google AI Studio', category: 'Tools', level: null },
    // AI & ML
    { id: 'sk-ai', name: 'Artificial Intelligence', category: 'AI & ML', level: null },
    { id: 'sk-ml', name: 'Machine Learning', category: 'AI & ML', level: null },
    { id: 'sk-genai', name: 'Generative AI', category: 'AI & ML', level: null },
  ],
  projects: [
    {
      id: 'proj-resource-intelligence',
      isFeatured: true,
      category: 'AI-Based Web Application',
      title: 'Resource Intelligence – Classroom Availability Finder',
      description:
        'Resource Intelligence is a smart classroom and campus resource management platform designed to help students, faculty, and administrators find available classrooms, request room bookings, and manage campus resources efficiently.',
      problemSolved:
        'Finding available classrooms manually is time-consuming. Scheduling conflicts and poor visibility of room availability create difficulties for students and faculty.',
      features: [
        'Smart classroom search',
        'Classroom availability checking',
        'Online room booking requests',
        'Admin approval and rejection system',
        'Booking history and notifications',
        'Room usage analytics',
        'AI-powered classroom recommendations using Google Gemini',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Firebase',
        'Cloud Firestore',
        'Firebase Authentication',
        'Google Gemini API',
        'Recharts',
      ],
      role: 'Student Developer / Project Contributor',
      status: 'In Development',
      imageUrl: '/src/assets/images/project_classroom_intelligence_1796978808566.jpg',
      liveUrl: '',
      githubUrl: '',
      isPlaceholder: false,
    },
    {
      id: 'proj-smart-todo',
      title: 'Smart To-Do List Management System',
      description:
        'A task management application that allows users to create, update, delete, search, and organize tasks.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      imageUrl: '/src/assets/images/project_smart_todo_1796978807665.jpg',
      liveUrl: '',
      githubUrl: '',
      isPlaceholder: false,
    },
    {
      id: 'proj-future-1',
      title: 'Future AI & ML Project Slot',
      description:
        'Editable placeholder reserved for an upcoming machine learning, generative AI, or software engineering project. Click Edit to add your real title, stack, and repository links.',
      technologies: ['Python', 'Machine Learning', 'Generative AI'],
      imageUrl: '',
      liveUrl: '',
      githubUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-future-2',
      title: 'Future Full-Stack Project Slot',
      description:
        'Editable placeholder reserved for your next web or data-driven build. Customize this card anytime as you ship new work during your B.Tech journey.',
      technologies: ['React', 'TypeScript', 'Database'],
      imageUrl: '',
      liveUrl: '',
      githubUrl: '',
      isPlaceholder: true,
    },
  ],
  certificates: [],
  achievements: [
    {
      id: 'ach-academic',
      category: 'Academic Achievements',
      title: 'Academic Milestone Placeholder',
      description:
        'Add semester GPA highlights, academic honors, coursework distinctions, or dean’s list recognitions here.',
      date: 'Editable',
      isPlaceholder: true,
    },
    {
      id: 'ach-coding',
      category: 'Coding Competitions',
      title: 'Coding Competition / Hackathon Placeholder',
      description:
        'Add hackathons, competitive programming ranks, or problem-solving challenge participations here.',
      date: 'Editable',
      isPlaceholder: true,
    },
    {
      id: 'ach-workshops',
      category: 'Workshops',
      title: 'Workshop & Technical Seminar Placeholder',
      description:
        'Add AI/ML bootcamps, hands-on technical workshops, or developer community sessions attended here.',
      date: 'Editable',
      isPlaceholder: true,
    },
    {
      id: 'ach-activities',
      category: 'Technical Activities',
      title: 'Technical Club & Activity Placeholder',
      description:
        'Add student club contributions, open-source initiatives, or peer technical mentoring activities here.',
      date: 'Editable',
      isPlaceholder: true,
    },
  ],
};
