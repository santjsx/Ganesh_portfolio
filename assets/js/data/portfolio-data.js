/**
 * PORTFOLIO DATA STORE
 * Centralized, verifiable content model for Ganesh Seshagiri's portfolio.
 */
(function (root) {
  'use strict';

  const PORTFOLIO_DATA = {
    contact: {
      // Set to your verified email address string (e.g., 'ganesh@example.com') to activate direct mailto: actions.
      verifiedEmail: null,
      github: 'https://github.com/GaneshSeshagiri',
      linkedin: 'https://www.linkedin.com/in/sganesh15'
    },

    projects: [
      {
        id: 'finance-backend',
        title: 'Finance Dashboard Backend',
        subtitle: 'Role-protected REST API for financial records, structured filtering, and analytics aggregation.',
        repoUrl: 'https://github.com/GaneshSeshagiri/finance-backend',
        stageTheme: 'dark',
        stack: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'bcryptjs'],
        highlights: [
          'JWT authentication with bcryptjs password hashing',
          'Role-based access control middleware guarding protected routes',
          'CRUD financial record operations with filtering and analytics endpoints'
        ],
        caseStudy: {
          premise:
            'Financial applications require clear separation between identity verification, permission enforcement, and data queries. This backend service was built to manage user accounts, record financial entries in PostgreSQL, and expose structured analytics endpoints without leaking privileged operations across user roles.',
          architecture:
            'Incoming HTTP requests pass through Express routing and dedicated middleware layers. Authentication routes issue signed JSON Web Tokens after verifying hashed credentials with bcryptjs. Protected routes validate the token, inspect the caller role, and forward authorized requests to parameterized PostgreSQL queries for records and dashboard summaries.',
          endpoints: [
            { method: 'POST', route: 'Auth Registration & Login', detail: 'Hashes credentials with bcryptjs and issues signed JWT session tokens.' },
            { method: 'GET', route: 'Financial Records & Filters', detail: 'Queries PostgreSQL entries scoped by authenticated user and filter parameters.' },
            { method: 'POST', route: 'Create & Manage Records', detail: 'Validates payload structure before writing normalized financial rows.' },
            { method: 'GET', route: 'Dashboard Analytics', detail: 'Aggregates category and summary totals directly via relational SQL queries.' }
          ],
          decisions: [
            'Separated authentication, role verification, and route handlers into modular Express middleware so access rules stay centralized and easy to audit.',
            'Used parameterized PostgreSQL queries to keep filtering and summary calculations predictable while protecting against malformed SQL input.',
            'Hashed all stored passwords using bcryptjs before database persistence instead of handling raw credentials.'
          ],
          lessons: [
            'Structuring middleware execution order carefully avoids inconsistent error responses when tokens expire or roles lack permission.',
            'Verifying each endpoint with Postman across valid, unauthenticated, and unauthorized test cases helped catch edge-case status codes early.'
          ]
        }
      },
      {
        id: 'url-shortener',
        title: 'The URL Shortener',
        subtitle: 'Full-stack link shortening service with short-code resolution, click tracking, statistics, and deletion.',
        repoUrl: 'https://github.com/GaneshSeshagiri/url-shortener',
        stageTheme: 'light',
        stack: ['Node.js', 'Express.js', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
        highlights: [
          'Generates unique short codes mapped to destination URLs in PostgreSQL',
          'Handles HTTP redirects while incrementing per-link click counters',
          'Includes link statistics, deletion endpoints, and a connected frontend'
        ],
        caseStudy: {
          premise:
            'Short-link services look simple on the surface, yet they combine clean REST API design, reliable database lookups, redirect handling, state updates on every visit, and frontend-to-backend synchronization. This project implements the complete lifecycle from link creation to statistics and removal.',
          architecture:
            'The browser interface sends destination URLs to the Express backend, which validates the input, generates a short identifier, and stores the mapping in PostgreSQL. When a visitor opens a short link, Express resolves the target row, increments the visit count, and issues an HTTP redirect. Separate endpoints serve link metrics and delete stored records.',
          endpoints: [
            { method: 'POST', route: 'Create Short URL', detail: 'Validates long URL input, generates a short identifier, and persists the mapping.' },
            { method: 'GET', route: 'Resolve & Redirect', detail: 'Looks up the destination URL in PostgreSQL, updates click counts, and redirects.' },
            { method: 'GET', route: 'Link Statistics', detail: 'Returns stored URL metadata and tracked click totals to the client interface.' },
            { method: 'DELETE', route: 'Remove Link', detail: 'Deletes a stored short-link mapping cleanly and refreshes frontend state.' }
          ],
          decisions: [
            'Backed short-code mappings with PostgreSQL rather than in-memory storage so links and click statistics persist across server restarts.',
            'Kept the frontend lightweight with vanilla HTML, CSS, and JavaScript to focus directly on Fetch API communication and predictable JSON contracts.',
            'Handled missing short codes with explicit not-found responses instead of silent redirect failures.'
          ],
          lessons: [
            'Connecting a browser interface directly to custom Express routes clarified CORS behavior, status code handling, and client-side error feedback.',
            'Coordinating redirect execution with database click-count updates reinforced clean async query flow in Node.js.'
          ]
        }
      }
    ],

    capabilities: [
      {
        title: 'Core Backend',
        desc: 'Designing clean REST APIs, modular Express routers, structured JSON contracts, and predictable request lifecycles in Node.js.',
        tags: 'Node.js, Express.js, REST APIs'
      },
      {
        title: 'Database & Data',
        desc: 'Structuring relational tables, writing parameterized SQL queries, filtering records, and computing aggregates in PostgreSQL.',
        tags: 'PostgreSQL, SQL, Relational Modeling'
      },
      {
        title: 'Auth & Access Control',
        desc: 'Implementing JWT-based authentication flows, bcryptjs password hashing, and role-based permission middleware.',
        tags: 'JWT, bcryptjs, RBAC, Middleware'
      },
      {
        title: 'Workflow & Testing',
        desc: 'Validating request paths, headers, and error codes with Postman while maintaining clean version history through Git and GitHub.',
        tags: 'Postman, Git, GitHub, Debugging'
      }
    ],

    process: [
      {
        stage: 'Design',
        headline: 'Define resources, permissions, and endpoint contracts first',
        summary:
          'Before writing route files, I map out the entities, expected HTTP status codes, and who is allowed to call each endpoint so routes stay consistent as features expand.',
        focus: 'Clear URL structure and payload validation rules'
      },
      {
        stage: 'Structure',
        headline: 'Model relational tables and modular middleware boundaries',
        summary:
          'I organize PostgreSQL tables around clear foreign keys and constraints, while separating Express routes, controllers, and auth middleware so each file has one responsibility.',
        focus: 'Normalized schemas and readable folder separation'
      },
      {
        stage: 'Implement',
        headline: 'Build parameterized queries and predictable error paths',
        summary:
          'Endpoints are implemented with explicit input checks, parameterized database queries, and consistent error responses rather than relying on unhandled runtime exceptions.',
        focus: 'Safe SQL handling and clean async control flow'
      },
      {
        stage: 'Verify',
        headline: 'Inspect happy paths and failure cases in Postman',
        summary:
          'Every route is exercised against missing fields, invalid tokens, unauthorized roles, and nonexistent IDs to make sure responses match the API contract.',
        focus: 'Endpoint testing across auth and database edge cases'
      },
      {
        stage: 'Refine',
        headline: 'Debug behavior and simplify redundant logic',
        summary:
          'After verifying end-to-end behavior, I revisit duplicated middleware checks, tighten SQL queries, and commit clean, reviewable changes to GitHub.',
        focus: 'Maintainable code and clear commit history'
      }
    ]
  };

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(typeof window !== 'undefined' ? window : this);
