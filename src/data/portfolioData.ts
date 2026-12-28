
export interface ProjectItem {
  id: string;
  title: string;
  category: 'Frontend' | 'Full Stack' | 'AI & Systems';
  status: 'Completed' | 'In Progress' | 'Planned';
  shortDescription: string;
  problemSolved: string;
  technologies: string[];
  features: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
}

export const PORTFOLIO_CONFIG = {
  // Replace with your actual Formspree form ID.
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',

  // PERSONAL INFORMATION
  personal: {
    name: 'Kashish Jaiswal',

    headline: 'Engineering Ideas Into Extraordinary Experiences.',

    tagline:
      'ECE with Artificial Intelligence undergraduate at IGDTUW, passionate about technology, problem-solving, software development, and creating meaningful digital experiences.',

    college:
      'Indira Gandhi Delhi Technical University for Women (IGDTUW)',

    degree:
      'B.Tech in Electronics and Communication Engineering with Artificial Intelligence',

    batch: '2025 – 2029',

    cgpa: '7.5',

    careerGoal:
      'Aspiring Software Developer | Frontend Developer | Full Stack Developer',

    location: 'New Delhi, India',

    email: 'kashishjaiswak376@gmail.com',

    github:
      'https://github.com/kashishjaiswal376-byte',

    linkedin:
      'https://www.linkedin.com/in/kashish-jaiswal-780917382/',

    resumePdfPath: '/resume.pdf',

    profileImage: '/profile.jpg',
  },

  // ABOUT ME
  about: {
    paragraphs: [
      'Hello! I am Kashish Jaiswal, an undergraduate student pursuing B.Tech in Electronics and Communication Engineering with Artificial Intelligence at Indira Gandhi Delhi Technical University for Women (IGDTUW), graduating in 2029.',

      'I have a keen interest in technology, programming, and software development. I am currently building my technical foundation in Java, HTML, CSS, programming logic, and problem-solving.',

      'I enjoy exploring creative solutions, learning new technologies, and working collaboratively on technical projects. I have participated in a college Ideathon and a team-based Hackathon, where I contributed to developing a prototype website using HTML and CSS.',

      'My goal is to continuously improve my programming skills, strengthen my understanding of software engineering, and build practical applications that solve real-world problems.',

      'I am open to learning opportunities, technical collaborations, and Software Development internship opportunities where I can contribute and grow as an engineer.',
    ],

    highlights: [
      {
        label: 'University',
        value: 'IGDTUW, New Delhi',
      },
      {
        label: 'Batch',
        value: '2025 – 2029',
      },
      {
        label: 'CGPA',
        value: '7.5',
      },
      {
        label: 'Specialization',
        value: 'ECE with Artificial Intelligence',
      },
      {
        label: 'Career Focus',
        value: 'Software Development',
      },
    ],
  },

  // EDUCATION
  education: [
    {
      period: '2025 – 2029',

      degree:
        'Bachelor of Technology in Electronics and Communication Engineering with Artificial Intelligence',

      institution:
        'Indira Gandhi Delhi Technical University for Women (IGDTUW)',

      location: 'New Delhi, India',

      cgpa: '7.5',

      coursework: [
        'Programming Fundamentals',
        'Object-Oriented Programming',
        'Electronics and Communication Engineering',
        'Digital Electronics',
        'Artificial Intelligence Fundamentals',
        'Problem Solving',
      ],

      notes:
        'Building a strong foundation in programming, electronics, engineering concepts, and emerging technologies.',
    },
  ],

  // TECHNICAL SKILLS
  skills: [
    {
      category: 'Programming Languages',

      items: [
        {
          name: 'Java',
          level: 30,
        },
      ],
    },

    {
      category: 'Web Development',

      items: [
        {
          name: 'HTML5',
          level: 30,
        },
        {
          name: 'CSS3',
          level: 30,
        },
      ],
    },

    {
      category: 'Technical Fundamentals',

      items: [
        {
          name: 'Programming Logic',
          level: 30,
        },
        {
          name: 'Problem Solving',
          level: 30,
        },
      ],
    },

    {
      category: 'Productivity Tools',

      items: [
        {
          name: 'MS Word',
          level: 50,
        },
        {
          name: 'MS PowerPoint',
          level: 50,
        },
      ],
    },
  ],

  // PROJECTS
  projects: [
    {
      id: 'hackathon-prototype',

      title: 'Prototype Website – Hackathon Project',

      category: 'Frontend',

      status: 'Completed',

      shortDescription:
        'A single-page prototype website developed using HTML and CSS as part of a collaborative hackathon project.',

      problemSolved:
        'Explored how a structured website interface can present information clearly through layout, styling, and content organization.',

      technologies: [
        'HTML5',
        'CSS3',
      ],

      features: [
        'Single-page website structure',
        'HTML-based content organization',
        'CSS-based styling and layout',
        'Focus on UI structure and content presentation',
        'Collaborative team development',
      ],

      image: '/projects/hackathon.png',

      githubUrl: '',

      liveUrl: '',
    },

    {
      id: 'future-frontend-project',

      title: 'Modern Frontend Web Application',

      category: 'Frontend',

      status: 'Planned',

      shortDescription:
        'An upcoming frontend development project focused on creating a modern, responsive, and interactive user experience.',

      problemSolved:
        'A practical opportunity to apply frontend development concepts to a real-world user interface.',

      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'React',
      ],

      features: [
        'Responsive website design',
        'Reusable UI components',
        'Interactive user interface',
        'Modern visual design',
      ],

      image: '/projects/frontend.png',

      githubUrl: '',

      liveUrl: '',
    },
  ] as ProjectItem[],

  // EXPERIENCE & ACTIVITIES
  experience: [
    {
      type: 'Hackathon',

      title: 'Prototype Website Development',

      organization: 'College Hackathon',

      period: '2025 – 2026',

      description:
        'Participated in a team-based hackathon and contributed to developing a single-page prototype website using HTML and CSS.',
    },

    {
      type: 'Innovation',

      title: 'College Ideathon Participant',

      organization: 'IGDTUW',

      period: '2025 – 2026',

      description:
        'Participated in a college Ideathon, gaining exposure to creative thinking, collaborative problem-solving, and innovation.',
    },

    {
      type: 'Academic',

      title: 'ECE with Artificial Intelligence Undergraduate',

      organization: 'IGDTUW',

      period: '2025 – Present',

      description:
        'Developing knowledge of programming fundamentals, electronics, engineering concepts, and artificial intelligence.',
    },
  ],

  // PERSONAL PRODUCTIVITY
  dailySchedule: [
    {
      time: 'Morning',
      title: 'Morning Routine & Workout',
      category: 'Health',
      detail:
        'Fitness, discipline, and personal development.',
    },

    {
      time: 'College Hours',
      title: 'IGDTUW Lectures & Labs',
      category: 'Education',
      detail:
        'Learning ECE and Artificial Intelligence concepts.',
    },

    {
      time: 'Daily Practice',
      title: 'Programming & Problem Solving',
      category: 'Coding',
      detail:
        'Strengthening programming fundamentals and DSA.',
    },

    {
      time: 'Development Time',
      title: 'Web Development & Projects',
      category: 'Projects',
      detail:
        'Exploring frontend development and practical software projects.',
    },

    {
      time: 'Evening',
      title: 'Academic Study & Revision',
      category: 'Learning',
      detail:
        'Improving technical knowledge and university coursework.',
    },
  ],

  // CURRENTLY LEARNING
  currentlyLearning: [
    {
      topic: 'Java Programming',

      progress: 0,

      note:
        'Strengthening programming fundamentals, syntax, and problem-solving.',
    },

    {
      topic: 'HTML & CSS',

      progress: 0,

      note:
        'Learning webpage structure, styling, layouts, and responsive design.',
    },

    {
      topic: 'Data Structures & Algorithms',

      progress: 0,

      note:
        'Building consistency with fundamental data structures and algorithms.',
    },

    {
      topic: 'Frontend Development',

      progress: 0,

      note:
        'Exploring JavaScript, React, reusable components, and interactive interfaces.',
    },

    {
      topic: 'Artificial Intelligence',

      progress: 0,

      note:
        'Building foundational knowledge of AI and its engineering applications.',
    },
  ],
};
