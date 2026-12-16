import type { CertificationItem, EducationItem } from '../types/portfolio';

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'MIT World Peace University, Pune',
    period: 'July 2025 – Expected 2027',
    isPrimary: true,
    focusSummary:
      'Postgraduate computer applications program focusing on full-stack software engineering, databases, web architectures, and applied computing.',
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bharati Vidyapeeth Deemed University, IMED, Pune',
    period: 'August 2022 – July 2025',
    scoreLabel: 'CGPA: 8.8/10',
    isPrimary: true,
    focusSummary:
      'Undergraduate foundation in programming languages (Java, Python, C, SQL), data structures, database management, and web technologies.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (Class XII)',
    institution: 'DAV Public School, Deoghar',
    period: '2020 – 2022',
    scoreLabel: '66%',
    isPrimary: false,
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (Class X)',
    institution: 'DAV Public School, Deoghar',
    period: '2019 – 2020',
    scoreLabel: '65%',
    isPrimary: false,
  },
];

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'apna-college-delta',
    title: 'Full Stack Web Development Certification (Delta)',
    issuer: 'Apna College',
    certificateId: '696183ea7d55cdc4c606c2f9',
    imagePath: '/assets/images/delta-certificate.png',
    imageAlt:
      'Apna College Delta Full Stack Web Development Certificate of Completion awarded to Rishav Kumar',
    skillsCovered: [
      'HTML5 & CSS3',
      'JavaScript ES6+',
      'React.js',
      'Node.js & Express.js',
      'Databases',
    ],
  },
];
