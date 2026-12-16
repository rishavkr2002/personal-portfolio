import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem-solving, backend logic, and querying',
    items: [
      { name: 'Java', iconKey: 'coffee', context: 'OOP & Servlet Web Apps' },
      { name: 'Python', iconKey: 'terminal', context: 'Django & REST Backends' },
      { name: 'C', iconKey: 'cpu', context: 'Foundational Programming' },
      { name: 'SQL', iconKey: 'database', context: 'Relational Queries & Schemas' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, accessible interfaces and component-driven UIs',
    items: [
      { name: 'HTML5', iconKey: 'code', context: 'Semantic Markup' },
      { name: 'CSS3', iconKey: 'palette', context: 'Flexbox, Grid & Responsive UI' },
      { name: 'JavaScript ES6+', iconKey: 'braces', context: 'Async Flows & DOM Logic' },
      { name: 'React.js', iconKey: 'atom', context: 'Reusable SPA Interfaces' },
      { name: 'Vite', iconKey: 'zap', context: 'Fast Frontend Tooling' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'REST APIs, server-side routing, and transactional workflows',
    items: [
      { name: 'Node.js', iconKey: 'server', context: 'JavaScript Runtime' },
      { name: 'Express.js', iconKey: 'route', context: 'Modular REST APIs' },
      { name: 'Django', iconKey: 'layers', context: 'ORM & Web Framework' },
      {
        name: 'Django REST Framework',
        iconKey: 'webhook',
        context: 'Serializers & API Views',
      },
      { name: 'Java Servlets', iconKey: 'box', context: 'Server-Side Request Handling' },
      { name: 'JSP', iconKey: 'filecode', context: 'Dynamic Java Views' },
      { name: 'JDBC', iconKey: 'plug', context: 'Java Database Connectivity' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured relational data storage and schema design',
    items: [
      { name: 'MySQL', iconKey: 'database', context: 'Relational RDBMS' },
      { name: 'SQLite', iconKey: 'harddrive', context: 'Embedded SQL Persistence' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, API verification, and local server environments',
    items: [
      { name: 'Git', iconKey: 'gitbranch', context: 'Version Control' },
      { name: 'GitHub', iconKey: 'github', context: 'Code Hosting & Collaboration' },
      { name: 'VS Code', iconKey: 'codex', context: 'Primary Code Editor' },
      { name: 'Postman', iconKey: 'send', context: 'API Testing & Inspection' },
      { name: 'Apache Tomcat', iconKey: 'flame', context: 'Java Servlet Container' },
    ],
  },
];
