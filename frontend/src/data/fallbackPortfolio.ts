import { PortfolioData } from '../types/portfolio';

/**
 * Resilient initial snapshot matching the exact verified database seed.
 * Used only if the Flask API is temporarily unreachable so the public portfolio
 * still displays authentic information without inventing any links or metrics.
 */
export const INITIAL_PORTFOLIO: PortfolioData = {
  profile: {
    id: 1,
    full_name: 'Saikumari Pilli',
    hero_greeting: "HI, I'M SAIKUMARI PILLI",
    professional_title: 'Software Engineer | Python Backend Developer | REST API Engineer',
    hero_headline: 'SOFTWARE ENGINEER | PYTHON BACKEND DEVELOPER',
    hero_subtitle:
      'Engineering scalable backend systems, intelligent automation and innovative digital experiences.',
    availability_status: 'Programmer Analyst @ Cognizant • Open to Connect',
    location: 'Hyderabad, India',
    email: 'saikumaripilli10@gmail.com',
    phone: '+91 8688499952',
    experience_years: '1+ years',
    current_company: 'Cognizant',
    current_role: 'Programmer Analyst – Google Client Team (Software Engineer)',
    employment_period: 'July 2025 – Present',
    about_paragraphs: [
      'I am a Software Engineer with over one year of experience at Cognizant, working with a Google client team. My primary expertise lies in Python backend development, Flask, REST APIs and production engineering.',
      'I have worked on production backend systems supporting Chrome extensions, large-scale video recording workflows, web scraping applications and internal API integrations.',
      'My experience includes production debugging, automation pipelines, Google Cloud Platform, backend optimization and collaboration with cross-functional teams.',
      'I am also exploring AI agents, LLM extensions and prompt engineering to build intelligent software solutions.',
    ],
    focus_areas: [
      'Python Backend Development',
      'Flask and REST APIs',
      'Backend Architecture',
      'Google Cloud Platform',
      'Production Engineering',
      'Web Scraping and Automation',
      'AI Agents and LLM Extensions',
      'Prompt Engineering',
      'Full-Stack Application Development',
    ],
    stats: [
      { value: '1+', label: 'Years of Professional Experience', accent: 'violet' },
      { value: '2', label: 'Production Backend Projects', accent: 'cyan' },
      { value: 'Python', label: 'Backend Specialist', accent: 'blue' },
      { value: 'Google', label: 'Client Team Experience', accent: 'pink' },
    ],
    linkedin_url: 'https://www.linkedin.com/in/sai-kumari-pilli/',
    github_url: 'https://github.com/Saikumari9',
    resume_url: '',
    profile_image_url: '',
  },
  projects: [
    {
      id: 1,
      code: '01',
      title: 'Audio Samples Classification',
      slug: 'audio-samples-classification',
      category: 'Machine Learning',
      event_or_context: 'MachineHack Week 13 Hackathon',
      achievement_badge: 'Rank 26',
      short_description:
        'Developed an ML pipeline to classify guitar and piano audio samples by chord type using MFCC features.',
      full_description:
        'Built for the MachineHack Week 13 Hackathon, achieving Rank 26. The project focuses on extracting spectral MFCC representations from raw guitar and piano audio recordings and systematically evaluating classical machine learning and deep learning architectures to classify chords accurately.',
      technologies: ['Python', 'Librosa', 'TensorFlow', 'Scikit-learn'],
      contributions: [
        'Audio feature extraction',
        'MFCC-based classification',
        'Logistic Regression',
        'Random Forest',
        'CNN/RNN model experimentation',
        'Cross-validation',
      ],
      github_url: '',
      live_demo_url: '',
      visual_theme: 'audio',
      is_featured: true,
      display_order: 0,
    },
    {
      id: 2,
      code: '02',
      title: 'Video Recording Chrome Extension Backend',
      slug: 'video-recording-chrome-extension-backend',
      category: 'Production Backend',
      event_or_context: 'Cognizant – Google Client Team',
      achievement_badge: 'Production System',
      short_description:
        'Production backend supporting video-recording workflows, storage management, analytics and anomaly detection.',
      full_description:
        'A mission-critical Python and Flask backend operating within Google infrastructure to power Chrome extension video-recording workflows. Handles large-scale video storage via CNS/Colossus, analytics dashboards for monitoring recording activity, anomaly detection, internal API integrations, and systematic production debugging.',
      technologies: ['Python', 'Flask', 'Borg', 'CNS/Colossus', 'Google Internal APIs'],
      contributions: [
        'Developed and maintained the Python backend powering production video-recording workflows',
        'Managed large video storage using CNS/Colossus',
        'Enhanced analytics dashboards used to monitor recording activity',
        'Built anomaly detection and integrated internal Google APIs',
        'Diagnosed and resolved production issues via systematic debugging and log analysis',
      ],
      github_url: '',
      live_demo_url: '',
      visual_theme: 'video',
      is_featured: true,
      display_order: 1,
    },
    {
      id: 3,
      code: '03',
      title: 'Web Scraping Chrome Extension',
      slug: 'web-scraping-chrome-extension',
      category: 'API & Automation',
      event_or_context: 'Cognizant – Google Client Team',
      achievement_badge: '~4 Downstream Tools',
      short_description:
        'A production web-scraping backend that extracts business information and provides REST APIs for multiple frontend tools.',
      full_description:
        'Assumed full backend ownership from a previous developer with zero disruption to downstream consumers. Engineered Python scraping pipelines using BeautifulSoup and Regex to extract structured business names, addresses, and phone numbers, serving REST APIs consumed by approximately four frontend tools hosted on GCP.',
      technologies: ['Python', 'Flask', 'BeautifulSoup', 'Regex', 'GCP'],
      contributions: [
        'Took backend ownership from a previous developer without disrupting downstream consumers',
        'Developed Python scraping functionality to extract business names, addresses and phone numbers',
        'Exposed REST APIs consumed by approximately four frontend tools',
        'Coordinated closely with frontend owners on API changes and fixes',
      ],
      github_url: '',
      live_demo_url: '',
      visual_theme: 'scraper',
      is_featured: true,
      display_order: 2,
    },
    {
      id: 4,
      code: '04',
      title: 'Java Full Stack Hospital Management Appointment System',
      slug: 'hospital-management-appointment-system',
      category: 'Full-Stack Engineering',
      event_or_context: 'Cognizant – 61-Day Internship',
      achievement_badge: 'Full-Stack App',
      short_description:
        'End-to-end hospital appointment and management platform with Java, Spring Boot REST APIs, Angular frontend, and optimized SQL schemas.',
      full_description:
        'Developed during the 61-day Java Full Stack Internship at Cognizant. Designed normalized relational database schemas, optimized SQL queries, and built RESTful Spring Boot services integrated with an Angular UI to support patient registration, doctor appointment booking, billing, and staff management.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'SQL', 'REST APIs'],
      contributions: [
        'Developed a full-stack Hospital Management Appointment System',
        'Designed normalized relational database schemas',
        'Optimized SQL queries for reliable performance',
        'Built REST APIs for patient registration, appointments, booking, billing and staff management',
      ],
      github_url: '',
      live_demo_url: '',
      visual_theme: 'hospital',
      is_featured: true,
      display_order: 3,
    },
  ],
  skills: [],
  skill_categories: [
    {
      name: 'Programming Languages',
      skills: [
        { id: 1, name: 'Python', category: 'Programming Languages', icon_key: 'python', display_order: 0 },
        { id: 2, name: 'SQL', category: 'Programming Languages', icon_key: 'database', display_order: 1 },
        { id: 3, name: 'Java', category: 'Programming Languages', icon_key: 'coffee', display_order: 2 },
        { id: 4, name: 'Object-Oriented Programming', category: 'Programming Languages', icon_key: 'blocks', display_order: 3 },
      ],
    },
    {
      name: 'Backend and APIs',
      skills: [
        { id: 5, name: 'Flask', category: 'Backend and APIs', icon_key: 'server', display_order: 4 },
        { id: 6, name: 'REST APIs', category: 'Backend and APIs', icon_key: 'webhook', display_order: 5 },
        { id: 7, name: 'Internal API Integration', category: 'Backend and APIs', icon_key: 'plug', display_order: 6 },
        { id: 8, name: 'Backend Development', category: 'Backend and APIs', icon_key: 'cpu', display_order: 7 },
        { id: 9, name: 'BeautifulSoup', category: 'Backend and APIs', icon_key: 'globe', display_order: 8 },
        { id: 10, name: 'Regex', category: 'Backend and APIs', icon_key: 'braces', display_order: 9 },
      ],
    },
    {
      name: 'Infrastructure and Tools',
      skills: [
        { id: 11, name: 'Borg', category: 'Infrastructure and Tools', icon_key: 'layers', display_order: 10 },
        { id: 12, name: 'CNS/Colossus', category: 'Infrastructure and Tools', icon_key: 'hard-drive', display_order: 11 },
        { id: 13, name: 'GCP', category: 'Infrastructure and Tools', icon_key: 'cloud', display_order: 12 },
        { id: 14, name: 'Google Cider', category: 'Infrastructure and Tools', icon_key: 'terminal', display_order: 13 },
        { id: 15, name: 'Google Piper', category: 'Infrastructure and Tools', icon_key: 'git-branch', display_order: 14 },
        { id: 16, name: 'Shell Scripting', category: 'Infrastructure and Tools', icon_key: 'terminal', display_order: 15 },
        { id: 17, name: 'Linux/Terminal', category: 'Infrastructure and Tools', icon_key: 'terminal', display_order: 16 },
        { id: 18, name: 'Chrome Extensions', category: 'Infrastructure and Tools', icon_key: 'puzzle', display_order: 17 },
      ],
    },
    {
      name: 'Engineering Practices',
      skills: [
        { id: 19, name: 'Production Troubleshooting', category: 'Engineering Practices', icon_key: 'wrench', display_order: 18 },
        { id: 20, name: 'Debugging', category: 'Engineering Practices', icon_key: 'bug', display_order: 19 },
        { id: 21, name: 'Testing', category: 'Engineering Practices', icon_key: 'check-circle', display_order: 20 },
        { id: 22, name: 'Anomaly Detection', category: 'Engineering Practices', icon_key: 'activity', display_order: 21 },
        { id: 23, name: 'Automation Scripting', category: 'Engineering Practices', icon_key: 'workflow', display_order: 22 },
      ],
    },
    {
      name: 'Databases',
      skills: [
        { id: 24, name: 'MySQL', category: 'Databases', icon_key: 'database', display_order: 23 },
        { id: 25, name: 'Relational Database Design', category: 'Databases', icon_key: 'table', display_order: 24 },
        { id: 26, name: 'SQL Query Optimization', category: 'Databases', icon_key: 'zap', display_order: 25 },
      ],
    },
    {
      name: 'Frontend',
      skills: [
        { id: 27, name: 'Angular', category: 'Frontend', icon_key: 'layout', display_order: 26 },
        { id: 28, name: 'HTML', category: 'Frontend', icon_key: 'code', display_order: 27 },
        { id: 29, name: 'DOM Manipulation', category: 'Frontend', icon_key: 'file-code', display_order: 28 },
      ],
    },
    {
      name: 'AI and Machine Learning',
      skills: [
        { id: 30, name: 'LLM Extensions', category: 'AI and Machine Learning', icon_key: 'sparkles', display_order: 29 },
        { id: 31, name: 'AI Agents', category: 'AI and Machine Learning', icon_key: 'bot', display_order: 30 },
        { id: 32, name: 'Prompt Engineering', category: 'AI and Machine Learning', icon_key: 'message-square', display_order: 31 },
        { id: 33, name: 'Pandas', category: 'AI and Machine Learning', icon_key: 'bar-chart', display_order: 32 },
        { id: 34, name: 'NumPy', category: 'AI and Machine Learning', icon_key: 'sigma', display_order: 33 },
        { id: 35, name: 'TensorFlow', category: 'AI and Machine Learning', icon_key: 'brain', display_order: 34 },
        { id: 36, name: 'Scikit-learn', category: 'AI and Machine Learning', icon_key: 'line-chart', display_order: 35 },
        { id: 37, name: 'Librosa', category: 'AI and Machine Learning', icon_key: 'audio-waveform', display_order: 36 },
      ],
    },
  ],
  experiences: [
    {
      id: 1,
      company: 'Cognizant – Google Client Team',
      position: 'Programmer Analyst | Software Engineer',
      duration: 'July 2025 – Present',
      employment_type: 'Full-Time',
      location: 'Hyderabad, India',
      summary:
        'Engineering and maintaining production Python backend services, REST APIs, automation pipelines, and internal integrations supporting a Google client team.',
      sub_projects: [
        {
          title: 'Project 1: Video Recording Chrome Extension',
          technologies: ['Python', 'Flask', 'Borg', 'CNS/Colossus', 'Google Internal APIs'],
          responsibilities: [
            'Developed and maintained the Python backend powering production video-recording workflows for a Chrome extension.',
            'Managed large video storage using CNS/Colossus.',
            'Enhanced analytics dashboards used to monitor recording activity.',
            'Built anomaly detection and integrated internal Google APIs.',
            'Diagnosed and resolved production issues using systematic debugging and log analysis.',
          ],
        },
        {
          title: 'Project 2: Web Scraping Chrome Extension',
          technologies: ['Python', 'Flask', 'BeautifulSoup', 'Regex', 'GCP'],
          responsibilities: [
            'Took backend ownership from a previous developer.',
            'Maintained the backend without disrupting downstream consumers.',
            'Developed Python scraping functionality to extract business names, addresses and phone numbers.',
            'Exposed REST APIs consumed by approximately four frontend tools.',
            'Coordinated with frontend owners on API changes and fixes.',
          ],
        },
      ],
      additional_responsibilities: [
        'Maintained automation pipelines using Google Cider and Piper.',
        'Executed shell scripts and Linux commands.',
        'Translated client requirements into backend solutions.',
        'Collaborated with internal and client teams.',
        'Explored LLM-based extensions, AI agents and automation opportunities.',
      ],
      technologies: ['Python', 'Flask', 'REST APIs', 'Borg', 'CNS/Colossus', 'GCP', 'BeautifulSoup', 'Regex', 'Google Cider', 'Google Piper', 'Linux'],
      is_current: true,
      display_order: 0,
    },
    {
      id: 2,
      company: 'Cognizant',
      position: 'Java Full Stack Intern',
      duration: '61-Day Internship',
      employment_type: 'Internship',
      location: 'India',
      summary:
        'Completed an intensive full-stack engineering internship building an end-to-end Hospital Management Appointment System.',
      sub_projects: [
        {
          title: 'Hospital Management Appointment System',
          technologies: ['Java', 'Spring Boot', 'Angular', 'SQL'],
          responsibilities: [
            'Developed a full-stack Hospital Management Appointment System.',
            'Designed relational database schemas.',
            'Optimized SQL queries.',
            'Developed REST APIs for patient registration, appointments, booking, billing and staff management.',
          ],
        },
      ],
      additional_responsibilities: [],
      technologies: ['Java', 'Spring Boot', 'Angular', 'SQL', 'REST APIs'],
      is_current: false,
      display_order: 1,
    },
  ],
  achievements: [
    {
      id: 1,
      title: 'Promoted to Programmer Analyst',
      description:
        'Promoted to Programmer Analyst within one year at Cognizant, on 24 July 2026, with a 5-star performance rating.',
      date_label: '24 July 2026',
      badge_label: '5-Star Rating',
      icon_key: 'trophy',
      display_order: 0,
    },
    {
      id: 2,
      title: 'Accelerated Project Delivery',
      description:
        'Delivered a major project enhancement ahead of schedule within two months of joining the project.',
      date_label: 'Within 2 Months',
      badge_label: 'Ahead of Schedule',
      icon_key: 'rocket',
      display_order: 1,
    },
    {
      id: 3,
      title: 'Zero-Escalation Chrome Web Store Launch',
      description:
        'Launched an internal tool on the Chrome Web Store with zero escalations or issues.',
      date_label: 'Production Launch',
      badge_label: 'Zero Escalations',
      icon_key: 'shield-check',
      display_order: 2,
    },
    {
      id: 4,
      title: 'MachineHack Week 13 — Rank 26',
      description:
        'Achieved Rank 26 in the MachineHack Week 13 Hackathon for the Audio Samples Classification ML pipeline using MFCC features.',
      date_label: 'Hackathon',
      badge_label: 'Rank 26',
      icon_key: 'star',
      display_order: 3,
    },
  ],
  education: [
    {
      id: 1,
      degree: 'B.Tech – Computer Science',
      institution: 'Sri Venkateswara College of Engineering, Tirupati',
      score_label: 'CGPA: 9.3',
      duration: '2021 – 2025',
      highlights: [
        'Strong foundation in Computer Science fundamentals, Object-Oriented Programming, and Database Management.',
        'Applied machine learning experimentation and hackathon participation alongside academic excellence.',
      ],
      display_order: 0,
    },
  ],
};
