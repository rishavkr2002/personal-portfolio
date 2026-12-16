import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE_DATA: ProfileData = {
  name: 'Rishav Kumar',
  roleTitle: 'Full Stack Developer | Software Developer',
  animatedRoles: [
    'Full Stack Developer',
    'Software Developer',
    'Web Developer',
  ],
  location: 'Pune, India',
  email: 'rishavkumar1971@gmail.com',
  phone: '+91 9608704224',
  greeting: "Hi, I'm Rishav Kumar.",
  heroHeadline: 'Building Digital Experiences Through Code.',
  heroDescription:
    "I'm an MCA student and aspiring Full Stack Developer passionate about building modern web applications, solving practical problems, and exploring AI-powered technologies.",
  aboutParagraphs: [
    "I'm Rishav Kumar, an MCA student at MIT World Peace University, Pune, with a strong interest in software development and modern web technologies.",
    'I enjoy building practical web applications, exploring backend development, and integrating AI-powered features into real-world solutions.',
    'My goal is to continuously improve my development skills and contribute to meaningful software products as a Full Stack Developer.',
  ],
  portraitPath: '/assets/images/rishav-kumar-portrait.jpg',
  portraitAlt:
    'Portrait photograph of Rishav Kumar wearing a dark navy blazer and white collared shirt',
  resumePath: '/assets/resume/Rishav_Kumar_Resume_2026.pdf',
  resumeDownloadFilename: 'Rishav_Kumar_Resume.pdf',
  github: {
    label: 'GitHub',
    href: 'https://github.com/rishavkr2002',
    handle: '@rishavkr2002',
  },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rishav-kumar-709772280/',
    handle: 'rishav-kumar-709772280',
  },
};
