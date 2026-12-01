/**
 * PORTFOLIO DATA STORE
 * Verified project, skill, and contact information for Ganesh Seshagiri.
 */
(function (root) {
  'use strict';

  const PORTFOLIO_DATA = {
    identity: {
      name: 'Ganesh Seshagiri',
      initials: 'GS',
      role: 'Junior Backend Developer',
      headline: 'Building reliable backend systems.',
      summary:
        'I build REST APIs and server-side applications using Node.js, Express, and PostgreSQL.',
      availability: 'Open to junior developer roles and internships.'
    },

    contact: {
      email: 'heygannu15@gmail.com',
      github: 'https://github.com/GaneshSeshagiri',
      linkedin: 'https://www.linkedin.com/in/sganesh15'
    },

    projects: [
      {
        id: 'finance-backend',
        title: 'Finance Dashboard Backend',
        description:
          'REST API for managing financial records with authentication and role-based access.',
        repoUrl: 'https://github.com/GaneshSeshagiri/finance-backend',
        features: [
          'JWT authentication and bcrypt password hashing',
          'Role-based access control',
          'Financial record CRUD operations',
          'Filtering and analytics aggregation'
        ],
        stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'bcrypt'],
        diagram: {
          label: 'Request Flow',
          defaultCaption: 'Select a stage to inspect',
          nodes: [
            { id: 'client', title: 'Client', sub: 'HTTPS / JSON', detail: 'Sends JSON payload with Bearer token' },
            { id: 'api', title: 'REST API', sub: 'Express 5', detail: 'Validates input with Zod and routes requests' },
            { id: 'auth', title: 'Auth', sub: 'JWT & RBAC', detail: 'Verifies bcrypt hash, token, and user role' },
            { id: 'db', title: 'PostgreSQL', sub: 'SQL Store', detail: 'Executes parameterized CRUD and summary queries' }
          ]
        },
        caseStudy: {
          whatItDoes:
            'A backend service for managing user accounts and personal or organizational financial records in PostgreSQL. It enforces three access tiers—viewer, analyst, and admin—and provides filtered record retrieval alongside dashboard summary endpoints.',
          howItWorks:
            'Requests enter an Express application organized into auth, users, records, and dashboard modules. Registration and login routes hash passwords with bcryptjs and issue signed 7-day JWTs. Protected endpoints pass through token verification and role-check middleware before running parameterized SQL queries via pg.',
          endpoints: [
            { method: 'POST', route: '/api/auth/register', detail: 'Creates a user with hashed credentials.' },
            { method: 'POST', route: '/api/auth/login', detail: 'Verifies password and issues a signed JWT.' },
            { method: 'GET', route: '/api/records', detail: 'Lists financial records with type, category, and date filters.' },
            { method: 'POST', route: '/api/records', detail: 'Creates an income or expense record (admin only).' },
            { method: 'GET', route: '/api/dashboard/summary', detail: 'Aggregates total income, expenses, and balance.' }
          ],
          decisions: [
            'Isolated authentication and role checks into Express middleware so route handlers stay focused on business logic.',
            'Stored financial amounts as DECIMAL(12, 2) in PostgreSQL and validated request bodies with Zod before querying.',
            'Used soft deactivation via a user status field instead of hard-deleting user rows tied to historical records.'
          ]
        }
      },
      {
        id: 'url-shortener',
        title: 'URL Shortener',
        description:
          'A URL shortening service with redirect handling and click tracking.',
        repoUrl: 'https://github.com/GaneshSeshagiri/url-shortener',
        features: [
          'Unique short-link generation',
          'HTTP redirects and click tracking',
          'Link statistics and deletion'
        ],
        stack: ['Node.js', 'Express', 'PostgreSQL', 'JavaScript'],
        diagram: {
          label: 'Redirect Flow',
          defaultCaption: 'Select a stage to inspect',
          nodes: [
            { id: 'url', title: 'Original URL', sub: 'POST /shorten', detail: 'Client submits long destination URL' },
            { id: 'code', title: 'Short Code', sub: 'nanoid', detail: 'Generates unique identifier mapped in PostgreSQL' },
            { id: 'redirect', title: 'Redirect', sub: 'GET /:shortId', detail: 'Increments click count and redirects visitor' }
          ]
        },
        caseStudy: {
          whatItDoes:
            'A URL shortening service with a lightweight browser interface that turns long URLs into compact links, redirects visitors to the original destination, tracks total clicks per link, and supports listing or deleting saved links.',
          howItWorks:
            'The Express server accepts a long URL at POST /shorten, generates a unique identifier using nanoid, and stores the mapping in a PostgreSQL urls table. When GET /:shortId is requested, the backend looks up the row, increments the clicks counter, and issues an HTTP redirect.',
          endpoints: [
            { method: 'POST', route: '/shorten', detail: 'Generates a short code and saves the URL mapping.' },
            { method: 'GET', route: '/:shortId', detail: 'Increments click count and redirects to the target URL.' },
            { method: 'GET', route: '/stats/:shortId', detail: 'Returns stored URL metadata and click total.' },
            { method: 'GET', route: '/all', detail: 'Lists all shortened URLs and click counts.' },
            { method: 'DELETE', route: '/delete/:shortId', detail: 'Deletes a stored short-link record.' }
          ],
          decisions: [
            'Persisted short-code mappings and click counters in PostgreSQL rather than memory so data survives restarts.',
            'Used nanoid for compact, collision-resistant short codes stored with a unique database constraint.',
            'Kept the client interface in vanilla HTML, CSS, and JavaScript to test direct Fetch API contracts and CORS behavior.'
          ]
        }
      }
    ],

    skills: [
      { id: 'backend', category: 'Backend', items: 'Node.js, Express.js, REST APIs' },
      { id: 'database', category: 'Database', items: 'PostgreSQL, SQL, Relational Modeling' },
      { id: 'auth', category: 'Authentication', items: 'JWT, bcrypt, Role-Based Access Control' },
      { id: 'tools', category: 'Developer Tools', items: 'Git, GitHub, Postman' }
    ]
  };

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(typeof window !== 'undefined' ? window : this);
