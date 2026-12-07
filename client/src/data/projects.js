// Place your actual project screenshots inside `client/public/projects/`
// using the matching filenames below (e.g. `client/public/projects/linkedin-clone.jpg`).
// Cards and detail pages render a clean placeholder automatically until screenshots are added.

export const PROJECT_CATEGORIES = [
  'All',
  'Full Stack (MERN)',
  'Real-Time',
  'Frontend',
];

export const projects = [
  {
    id: 1,
    number: '01',
    slug: 'employee-management-system',
    title: 'Employee Management System',
    category: 'Full Stack (MERN)',
    tags: ['Full Stack (MERN)'],
    featured: true,
    shortDescription:
      'A full-stack employee management application for managing employees, attendance, leave requests and payroll.',
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JWT',
      'Tailwind CSS',
    ],
    coverImage: '/projects/employee-management.png',
    screenshots: [
      { src: '/projects/employee-management.png', caption: 'Role-Based Portal Login' },
      { src: '/projects/ems-employee-dashboard.jpg', caption: 'Employee Dashboard' },
      { src: '/projects/ems-admin-dashboard.jpg', caption: 'Admin Dashboard Overview' },
      { src: '/projects/ems-employees.jpg', caption: 'Employees Directory' },
      { src: '/projects/ems-attendance.jpg', caption: 'Attendance Tracking' },
      { src: '/projects/ems-leave.jpg', caption: 'Leave Management & Approvals' },
      { src: '/projects/ems-payslips.jpg', caption: 'Payroll & Payslips' },
      { src: '/projects/ems-settings.jpg', caption: 'Account Settings' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/employee-management-system',
    overview:
      'A comprehensive MERN-stack Employee Management System designed to streamline workforce operations across Admin and Employee roles—covering onboarding, daily attendance tracking, leave approvals, payroll computation, and automated email reminders.',
    problemStatement:
      'Manual spreadsheets for tracking employee attendance, leave balances, and monthly payroll calculations are error-prone, slow to audit, and lack real-time visibility for employees and HR admins.',
    features: [
      'Admin and employee roles with role-based dashboards',
      'JWT authentication and protected API routes',
      'Employee management with complete profile records',
      'Attendance tracking with working-hours calculation',
      'Leave management and multi-status approval workflows',
      'Payroll management with salary calculation and payslip generation',
      'Automated email reminders for attendance and leave updates',
    ],
    myContribution:
      'Architected the MongoDB data models for employees, attendance logs, leaves, and payroll; developed Express REST APIs with JWT authorization; configured automated email reminders; and built the role-aware React + Tailwind CSS dashboard.',
    challengesAndSolutions: [
      {
        challenge: 'Accurately tying approved leaves and attendance logs into monthly payroll calculations.',
        solution:
          'Structured backend aggregation logic that reconciles working days, approved leaves, and deductions before generating each payroll record.',
      },
      {
        challenge: 'Keeping employees and admins informed of pending requests without constant manual follow-up.',
        solution:
          'Integrated automated email notifications triggered on leave submissions, status changes, and scheduled reminders.',
      },
    ],
  },
  {
    id: 2,
    number: '02',
    slug: 'pyq-hub',
    title: 'PYQ Hub – Previous Year Question Paper Platform',
    category: 'Full Stack (MERN)',
    tags: ['Full Stack (MERN)'],
    featured: true,
    shortDescription:
      'A platform designed to help students access, upload, share and discover previous year question papers.',
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JWT',
      'bcrypt',
    ],
    coverImage: '/projects/pyq-hub.jpg',
    screenshots: [
      { src: '/projects/pyq-hub.jpg', caption: 'PYQ Hub Homepage' },
      { src: '/projects/pyq-hub-upload.jpg', caption: 'Student Upload Question Paper' },
      { src: '/projects/pyq-hub-contact.jpg', caption: 'Contact & FAQ Support' },
      { src: '/projects/pyq-hub-admin-overview.jpg', caption: 'Admin Dashboard Overview' },
      { src: '/projects/pyq-hub-quick-actions.jpg', caption: 'Admin Quick Actions & System Health' },
      { src: '/projects/pyq-hub-analytics.jpg', caption: 'Admin Analytics Dashboard' },
      { src: '/projects/pyq-hub-subjects.jpg', caption: 'Manage Subjects' },
      { src: '/projects/pyq-hub-admin-upload.jpg', caption: 'Admin Upload PYQ' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/PYQProject-using-mern',
    overview:
      'PYQ Hub is a full-stack academic resource platform built on the MERN stack to centralize previous year question papers. Students can search and download verified papers while contributing new papers through a moderated upload workflow.',
    problemStatement:
      'Students often struggle to find organized, syllabus-relevant previous year question papers scattered across messaging groups and unreliable links, with no quality control over uploaded files.',
    features: [
      'User authentication with JWT and bcrypt password hashing',
      'Question paper browsing with structured filtering and search',
      'Paper upload functionality for student contributions',
      'User dashboard to track personal uploads and submission status',
      'Admin functionality to moderate, approve, or manage users and PYQ requests',
    ],
    myContribution:
      'Built the full MERN stack application from scratch, including secure JWT & bcrypt role-based authentication, user upload flows, protected routes, and the admin moderation dashboard for reviewing and publishing question papers.',
    challengesAndSolutions: [
      {
        challenge: 'Ensuring user-contributed question papers remain accurate and clutter-free before going live.',
        solution:
          'Implemented an admin moderation workflow where submitted papers enter a pending state and appear in public listings only after admin approval.',
      },
      {
        challenge: 'Separating standard student permissions from administrative moderation actions.',
        solution:
          'Enforced role-based access control middleware using signed JWT claims and protected React routes.',
      },
    ],
  },
  {
    id: 3,
    number: '03',
    slug: 'linkedin-clone',
    title: 'LinkedIn Clone',
    category: 'Full Stack (MERN)',
    tags: ['Full Stack (MERN)', 'Real-Time'],
    featured: true,
    shortDescription:
      'A social networking platform inspired by LinkedIn that allows users to create profiles, share posts and interact with other users.',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT',
      'Tailwind CSS',
    ],
    coverImage: '/projects/linkedin-clone.jpg',
    screenshots: [
      { src: '/projects/linkedin-clone.jpg', caption: 'Feed & Profile Home' },
      { src: '/projects/linkedin-clone-post.jpg', caption: 'Post Interactions & Comments' },
      { src: '/projects/linkedin-clone-network.png', caption: 'My Network & Invitations' },
      { src: '/projects/linkedin-clone-notifications.jpg', caption: 'Real-Time Notifications' },
      { src: '/projects/linkedin-clone-edit-profile.jpg', caption: 'Edit Profile Modal' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/careerlink-app',
    overview:
      'A full-stack professional networking web application inspired by LinkedIn. Users can register and customize their professional profiles, publish posts, engage with content via likes and comments, build connections, and communicate in real time.',
    problemStatement:
      'Building a responsive professional networking experience requires synchronizing social feeds, connection graphs, media uploads, and real-time interactions without slowing down page navigation or state updates.',
    features: [
      'JWT-based user registration, login, and protected routes',
      'Customizable user profiles with education, experience, and bio',
      'Create, edit, and interact with posts through likes and comments',
      'Connection requests and suggested user discovery',
      'Real-time messaging and instant activity notifications via Socket.IO',
      'Responsive dark/light-friendly interface styled with Tailwind CSS',
    ],
    myContribution:
      'Designed and implemented the end-to-end MERN architecture, built RESTful APIs in Express.js and MongoDB schemas for users, posts, and connections, integrated Socket.IO for live messaging, and crafted the responsive React + Tailwind CSS frontend.',
    challengesAndSolutions: [
      {
        challenge: 'Keeping post interactions, notifications, and chat messages synchronized across active users without manual page reloads.',
        solution:
          'Integrated Socket.IO rooms mapped to authenticated user IDs alongside optimistic UI updates in React so likes, notifications, and messages appear immediately.',
      },
      {
        challenge: 'Preventing unauthorized profile or post mutations across API endpoints.',
        solution:
          'Added JWT verification middleware and ownership checks on every protected Express route before performing database updates.',
      },
    ],
  },
  {
    id: 4,
    number: '04',
    slug: 'realtime-chat-app',
    title: 'Real-Time Chat Application',
    category: 'Real-Time',
    tags: ['Full Stack (MERN)', 'Real-Time'],
    featured: false,
    shortDescription:
      'A real-time messaging application that allows users to communicate instantly through one-to-one conversations.',
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Socket.IO',
      'JWT',
      'Zustand',
      'Tailwind CSS',
    ],
    coverImage: '/projects/realtime-chat.png',
    screenshots: [
      { src: '/projects/realtime-chat.png', caption: 'One-to-One Chat Workspace' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/Realtime-Chat-App',
    overview:
      'A real-time one-to-one messaging web application built with the MERN stack, Socket.IO, and Zustand. Users can sign up, manage their profiles, see live online/offline presence, and exchange instant messages backed by persistent MongoDB chat history.',
    problemStatement:
      'Delivering instant one-to-one messaging requires low-latency WebSocket event handling paired with reliable database persistence and lightweight client state management.',
    features: [
      'Login and registration with JWT authentication',
      'Real-time one-to-one messaging powered by Socket.IO',
      'Live online/offline user presence indicators',
      'Persistent message history stored in MongoDB',
      'Profile management for updating user details and avatar',
      'Clean global state management using Zustand',
    ],
    myContribution:
      'Implemented the Socket.IO server and client event lifecycle, JWT-authenticated Express endpoints, MongoDB conversation/message schemas, Zustand stores for active chats and online users, and the Tailwind CSS chat interface.',
    challengesAndSolutions: [
      {
        challenge: 'Avoiding prop drilling and unnecessary re-renders across sidebar contacts, online status badges, and the active message thread.',
        solution:
          'Centralized auth, selected conversation, messages, and online user IDs in modular Zustand stores with selective subscriptions.',
      },
      {
        challenge: 'Ensuring Socket.IO connections cleanly reflect user online/offline transitions on tab close or reconnect.',
        solution:
          'Tracked active socket IDs by user ID on the server and broadcast updated presence lists on connect and disconnect events.',
      },
    ],
  },
  {
    id: 5,
    number: '05',
    slug: 'swiggy-clone',
    title: 'Swiggy Clone',
    category: 'Frontend',
    tags: ['Frontend'],
    featured: false,
    shortDescription:
      'A food delivery website frontend inspired by Swiggy, focusing on restaurant browsing and a responsive user interface.',
    technologies: [
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
    ],
    coverImage: '/projects/swiggy-clone.png',
    screenshots: [
      { src: '/projects/swiggy-clone.png', caption: 'Restaurant Discovery View' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/swiggy-clone-react-tailwind',
    overview:
      'A responsive food-delivery frontend application inspired by Swiggy, centered on clean visual hierarchy, fast restaurant browsing, category filtering, and an intuitive mobile-to-desktop ordering layout.',
    problemStatement:
      'Food delivery platforms present dense restaurant listings, ratings, cuisines, and menu items that quickly feel cluttered unless structured with clear card grids and responsive breakpoints.',
    features: [
      'Restaurant browsing grid with cuisine tags, ratings, and delivery info',
      'Search and category filtering for quick restaurant discovery',
      'Clean menu item browsing and interactive UI states',
      'Fully responsive layout across mobile, tablet, and desktop screens',
    ],
    myContribution:
      'Built the component-driven React UI, structured reusable restaurant and menu cards, and styled responsive layouts using CSS and Tailwind CSS.',
    challengesAndSolutions: [
      {
        challenge: 'Maintaining crisp alignment and readability for restaurant cards across varying viewport widths.',
        solution:
          'Used responsive CSS Grid and Tailwind utility breakpoints with consistent card spacing and truncated metadata.',
      },
    ],
  },
  {
    id: 6,
    number: '06',
    slug: 'student-management-system',
    title: 'Student Management System',
    category: 'Frontend',
    tags: ['Frontend'],
    featured: false,
    shortDescription:
      'A React-based student management application that provides complete CRUD functionality for managing student records.',
    technologies: [
      'React.js 18',
      'JavaScript',
      'CSS3',
      'XLSX',
    ],
    coverImage: '/projects/student-management.png',
    screenshots: [
      { src: '/projects/student-management.png', caption: 'Student Records Table & Controls' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/studentTablePro',
    overview:
      'A frontend-only React 18 Student Management System providing complete client-side CRUD operations, live search, validated forms, delete confirmations, loading feedback, and one-click Excel spreadsheet export via XLSX.',
    problemStatement:
      'Administrative staff often need a fast, zero-setup browser interface to enter, validate, search, update, and export student lists into Excel spreadsheets without complex software.',
    features: [
      'Add new student records with structured form validation',
      'View student records in a clean, responsive table layout',
      'Edit existing student details inline or via form modal',
      'Delete students safely with confirmation prompts',
      'Instant search across student records',
      'Export student data directly to Excel spreadsheets using XLSX',
      'Responsive interface with clear loading states',
    ],
    myContribution:
      'Developed the entire frontend application in React 18 and CSS3, implemented client-side CRUD state management, input validation, confirmation dialogs, loading states, and XLSX workbook export.',
    challengesAndSolutions: [
      {
        challenge: 'Preventing accidental record deletion and invalid data entries in a fast client-side workflow.',
        solution:
          'Added field-level form validation rules before submission and a confirmation step prior to removing any student record.',
      },
      {
        challenge: 'Formatting structured React table state into clean downloadable Excel files.',
        solution:
          'Integrated the XLSX library to map filtered/current student records into formatted worksheet columns and trigger instant `.xlsx` downloads.',
      },
    ],
  },
  {
    id: 7,
    number: '07',
    slug: 'library-management-system',
    title: 'Library Management System',
    category: 'Full Stack (MERN)',
    tags: ['Full Stack (MERN)'],
    featured: false,
    shortDescription:
      'A full-stack library management application with role-based access control and complete book, member and transaction management.',
    technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JWT',
      'bcrypt',
    ],
    coverImage: '/projects/library-management.jpg',
    screenshots: [
      { src: '/projects/library-management.jpg', caption: 'Library Dashboard & Statistics' },
    ],
    githubUrl: 'https://github.com/Cpnsingh05z/libManagestSystem',
    overview:
      'A full-stack Library Management System built on the MERN stack with role-based access control for Admins and Users. It automates book inventory tracking, member management, issue/return workflows, overdue fine calculation, and reporting.',
    problemStatement:
      'Traditional library ledgers make it difficult to track real-time book availability, enforce borrowing limits, calculate overdue fines accurately, and generate actionable circulation reports.',
    features: [
      'Admin and User authentication secured with JWT and bcrypt',
      'Complete book catalog management (create, update, availability tracking)',
      'Member management with active borrowing visibility',
      'Book issue and return workflow with due-date tracking',
      'Automatic overdue fine calculation and fine management',
      'Complete transaction history across books and members',
      'Dashboard statistics and book, member, and transaction reports',
    ],
    myContribution:
      'Designed the MongoDB schemas for books, members, and transactions; built Express.js APIs secured by JWT and bcrypt; implemented automated overdue fine logic; and developed the React dashboard and reporting views.',
    challengesAndSolutions: [
      {
        challenge: 'Keeping book copy availability accurate during concurrent issue and return transactions.',
        solution:
          'Updated available copy counts atomically alongside transaction state transitions on the backend and blocked issue requests when copies reach zero.',
      },
      {
        challenge: 'Calculating overdue fines consistently regardless of when a book is returned.',
        solution:
          'Computed overdue days dynamically against the stored due date on the server during return and fine-settlement workflows.',
      },
    ],
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
