import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'interview-ace-ai',
    slug: 'interview-ace-ai',
    title: 'Interview Ace AI',
    subtitle: 'AI-Powered Mock Interview Platform',
    shortDescription:
      'An AI-powered mock interview platform designed to help candidates practice technical and HR interviews with real-time answer evaluation.',
    longDescription:
      'Built an interactive React.js and Vite interview interface paired with a modular Node.js and Express.js backend integrating the Google Gemini API (POST /api/evaluate). Candidates configure job roles, experience levels, and question sets, track pacing with a live timer, persist session progress in LocalStorage, and receive structured 0–10 scoring, strengths, and actionable feedback.',
    statusLabel: 'Full-Stack Project',
    statusTone: 'complete',
    technologies: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'Google Gemini API',
    ],
    features: [
      'Customized interview configuration by role, experience level, and question set',
      'Technical and HR interview practice modes',
      'Question navigation with live timer tracking',
      'LocalStorage-based interview state persistence',
      'AI-powered answer evaluation via modular Express backend (POST /api/evaluate)',
      'Structured feedback, key strengths, and 0–10 score generation',
    ],
    architectureBreakdown: [
      {
        label: 'Frontend Application (React.js + Vite)',
        status: 'implemented',
        items: [
          'InterviewSetup, Interview session, and Results views with clean navigation',
          'Countdown timer tracking and LocalStorage-backed state persistence',
        ],
      },
      {
        label: 'Backend & AI Evaluation (Node.js + Express + Gemini API)',
        status: 'implemented',
        items: [
          'REST endpoint POST /api/evaluate connecting to Google Gemini API',
          'Returns numeric score (0–10), strengths list, and improvement feedback',
        ],
      },
    ],
    githubUrl: 'https://github.com/rishavkr2002/interview-ace-ai',
    secondaryGithubUrl: 'https://github.com/rishavkr2002/InterviewAceAi',
    secondaryGithubLabel: 'Team Edition Repo',
    previewKind: 'interview-ace',
  },
  {
    id: 'waitless',
    slug: 'waitless',
    title: 'WaitLess',
    subtitle: 'Virtual Queue Management System',
    shortDescription:
      'A virtual queue management application designed to simplify queue handling and improve customer flow with transactional REST APIs.',
    longDescription:
      'Engineered a Django and Django REST Framework backend backed by SQLite with relational models for organizations, services, queues, and UUID-tracked customer tokens. Includes transactional workflows (transaction.atomic) for joining queues, cancelling tokens, calling the next customer, starting/completing service, wait-time estimation, and 16 APITestCase tests, paired with a React.js and Vite dashboard UI in active development.',
    statusLabel: 'Backend Complete · Dashboard In Progress',
    statusTone: 'active-development',
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'SQLite',
      'React.js',
      'Vite',
    ],
    features: [
      'Organization, service, and queue relational data modeling',
      'UUID-based customer tokens (public_id) for safe queue tracking',
      'Transactional queue joining, cancellation, call-next, start, and complete workflows',
      'Queue status dashboard summary & wait-time estimation endpoints',
      'Search, service, and organization filtering verified with 16 APITestCase tests',
      'React.js & Vite management dashboard UI with search filtering (active development)',
    ],
    architectureBreakdown: [
      {
        label: 'Implemented Backend (Django + DRF + SQLite)',
        status: 'implemented',
        items: [
          'REST endpoints for listing/filtering queues, joining (/join/), status, cancellation, call-next, start-service, and complete-service',
          'Atomic database transactions (transaction.atomic) and 16 passing APITestCase tests in queues/tests.py',
        ],
      },
      {
        label: 'Frontend Dashboard (React.js + Vite — Active Development)',
        status: 'in-development',
        items: [
          'Dashboard UI layout, queue search filtering, and workspace navigation built in frontend/src/App.jsx',
          'Currently driven by static sample data while live DRF API integration is being completed',
        ],
      },
    ],
    githubUrl: 'https://github.com/rishavkr2002/WaitLess',
    previewKind: 'waitless',
  },
];
