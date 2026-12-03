// All text shown on the website lives here, so it is easy to edit.

export const profile = {
  name: 'Jothish P.',
  role: 'Java Full Stack Developer | Computer Science Student',
  intro:
    'I build practical web applications with Java, Spring Boot, React.js and PostgreSQL.',
  about:
    'I am Jothish P., a third-year B.Sc. Computer Science student at Jeppiaar University. I am passionate about software development and building practical web applications. I have hands-on experience with Java, Spring Boot, React.js and PostgreSQL through internships and project-based development. I enjoy learning new technologies, solving problems and developing user-friendly applications.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'jothish.p24@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jothish-p-4b0593328',
  github: 'https://github.com/jothishp24-rg',
  // Put your resume PDF in frontend/public/ (for example resume.pdf)
  // and set this to '/resume.pdf'. While empty, the button shows a notice.
  resumeUrl: '',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  { title: 'Programming', icon: 'code', items: ['Java', 'JavaScript', 'SQL'] },
  { title: 'Frontend', icon: 'layout', items: ['HTML', 'CSS', 'Bootstrap', 'React.js'] },
  { title: 'Backend', icon: 'server', items: ['Java', 'Spring Boot', 'REST APIs'] },
  { title: 'Database', icon: 'database', items: ['PostgreSQL', 'SQL'] },
  { title: 'Tools', icon: 'tool', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
]

export const internships = [
  {
    organization: 'Pantech',
    area: 'Java Backend Development',
    details: [
      ['Project', 'Expense Tracker'],
      ['Technology', 'Java'],
    ],
    description: 'Worked on backend development for an Expense Tracker project.',
  },
  {
    organization: 'Infosys Springboard',
    area: 'Java Full Stack Development',
    details: [['Technology', 'Java Full Stack']],
    description: 'Java full-stack development learning and project work.',
  },
  {
    organization: 'Thiranex EduTech LLP',
    area: 'Full Stack Development Intern',
    details: [['Role', 'Full Stack Development Intern']],
    description: 'Personal portfolio website development assignment.',
  },
]

export const projects = [
  {
    title: 'ShopStack – Full Stack E-commerce Application',
    badge: 'Team project',
    summary:
      'A full-stack e-commerce application with React.js on the frontend, Spring Boot REST APIs on the backend and PostgreSQL for data.',
    contribution: 'My contribution: Customer and Vendor modules.',
    features: [
      'Authentication',
      'Customer profiles',
      'Addresses',
      'Wishlist',
      'Cart',
      'Checkout',
      'Orders',
      'Reviews',
      'Support',
      'Vendor profiles',
      'Vendor product workflows',
      'Frontend/backend REST API integration',
    ],
    tech: ['React.js', 'Java Spring Boot', 'PostgreSQL', 'Postman', 'VS Code'],
  },
  {
    title: 'Expense Tracker',
    badge: 'Pantech internship',
    summary: 'Backend development project completed during the Pantech internship.',
    contribution: 'Focus: backend development.',
    features: [],
    tech: ['Java'],
  },
  {
    title: 'Infosys Springboard Learning Project',
    badge: 'Learning experience',
    summary: 'Java full-stack development learning and project work through Infosys Springboard.',
    contribution: 'Area: Java Full Stack Development.',
    features: [],
    tech: ['Java Full Stack'],
  },
]

export const education = {
  degree: 'B.Sc. Computer Science',
  institution: 'Jeppiaar University',
  year: 'Third Year',
  location: 'Chennai, Tamil Nadu, India',
}
