import type { ExperienceItem } from '../types/portfolio';

export const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'prodigitas',
    company: 'Prodigitas IT Services Pvt. Ltd.',
    role: 'Web Developer Intern',
    period: 'May 2024 – June 2024',
    location: 'Pune, India',
    highlights: [
      'Developed responsive and cross-browser web page layouts using semantic HTML5 and modern CSS3.',
      'Created reusable frontend UI components and translated design requirements into maintainable web interfaces.',
      'Collaborated with team members to implement responsive layouts and improve user experience.',
    ],
    technologies: ['HTML5', 'CSS3', 'Responsive Design', 'UI Components'],
  },
  {
    id: 'octanet',
    company: 'Octanet Pvt. Ltd.',
    role: 'Web Developer Intern',
    period: 'February 2024 – March 2024',
    highlights: [
      'Developed responsive web interfaces using HTML, CSS, Flexbox, and CSS Grid.',
      'Improved page layouts and mobile responsiveness across different screen sizes.',
      'Worked on frontend improvements and resolved layout-related issues.',
    ],
    technologies: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid'],
  },
  {
    id: 'codsoft',
    company: 'CodSoft',
    role: 'Web Developer Intern',
    period: 'January 2024 – February 2024',
    highlights: [
      'Developed responsive frontend interfaces using HTML5, CSS3, and JavaScript.',
      'Created practical web development projects, including a personal portfolio website.',
      'Used Git and GitHub for project management and version control, where applicable.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git & GitHub'],
  },
];
