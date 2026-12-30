export const profile = {
  name: 'Vincent Norbert Ho',
  nickname: 'Nako',
  role: 'University Student · Semester 1',
  age: '',
  location: 'Indonesia',
  introduction:
    "I’m an enthusiastic technology student curious about how thoughtful design and code can make everyday things better. I’m exploring web development, software engineering, and UI/UX—learning by building, asking questions, and trying new tools.",
  hobbies: ['Traveling', 'Exploring new places', 'Photography'],
  portrait: `${import.meta.env.BASE_URL}images/profile.jpg`,
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  {
    label: 'GitHub',
    handle: 'Nako2105',
    href: 'https://github.com/Nako2105',
    icon: 'github',
    description: 'Code, experiments, and things I’m learning.',
  },
  {
    label: 'LinkedIn',
    handle: 'Vincent Norbert Ho',
    href: 'https://www.linkedin.com/in/vincent-norbert-ho-081133425',
    icon: 'linkedin',
    description: 'Connect with me professionally.',
  },
  {
    label: 'Instagram',
    handle: '@nako212008',
    href: 'https://www.instagram.com/nako212008',
    icon: 'instagram',
    description: 'A few moments from places I explore.',
  },
] as const

export const skillGroups = [
  {
    title: 'Web fundamentals',
    subtitle: 'Shown in my public frontend mini project',
    icon: 'code',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Frontend UI'],
  },
  {
    title: 'IT support',
    subtitle: 'Hands-on work from my internship',
    icon: 'tool',
    skills: [
      'Computer troubleshooting',
      'Windows installation',
      'Hardware assembly',
      'Driver setup',
      'Software maintenance',
      'Basic networking',
    ],
  },
  {
    title: 'How I work',
    subtitle: 'The qualities I bring to learning and teamwork',
    icon: 'sparkles',
    skills: [
      'Adaptability',
      'Teamwork',
      'Communication',
      'Problem solving',
      'Time management',
      'Critical thinking',
      'Fast learning',
      'Creativity',
      'Attention to detail',
    ],
  },
] as const

export const projects = [
  {
    title: 'Frontend Mini Project',
    category: 'Web development',
    description:
      'A multi-page interface project with login, registration, and dashboard screens, built as part of a frontend mini-project.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    repository:
      'https://github.com/Nako2105/TPM_FE_MiniProject_VincentNorbert_2',
    demo: 'https://nako2105.github.io/TPM_FE_MiniProject_VincentNorbert_2/',
    accent: 'violet',
  },
] as const

export const experience = {
  company: 'CV. Indo Sistem Mandiri',
  position: 'IT Support Intern',
  dates: '1 July 2025 – 23 December 2025',
  duration: 'Six-month internship',
  description:
    'A hands-on internship supporting day-to-day computer operations. I helped maintain computers and laptops, resolve common hardware and software issues, and prepare systems for use.',
  responsibilities: [
    'Troubleshooting computers and laptops',
    'Installing and configuring Windows, drivers, and software',
    'Assembling and reassembling hardware',
    'Basic network troubleshooting',
    'Maintaining and optimizing computer performance',
  ],
}
