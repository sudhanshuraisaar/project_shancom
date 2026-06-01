# Shancom Enterprise Website Guide

This project is a full-stack company website for Shancom. It uses a React/Vite frontend and a Node.js/Express backend with MongoDB through Mongoose. The app includes public website pages, a careers flow, job applications with file uploads, contact/newsletter forms, and protected admin APIs.

## 1. Project Overview

### Main stack

- Frontend: React 18, Vite, Tailwind CSS, React Router, Axios, Framer Motion, GSAP, Lucide React, Zustand
- Backend: Node.js, Express, MongoDB, Mongoose, JWT authentication, Multer uploads, Cloudinary, Nodemailer
- Local orchestration: root npm scripts with `concurrently`
- Container support: Dockerfiles for frontend/backend and `docker-compose.yml` with MongoDB

### Main folders

```text
.
|-- frontend/              # React/Vite client app
|   |-- src/
|   |   |-- components/    # Layout, UI, page sections, widgets
|   |   |-- data/          # Static site data
|   |   |-- pages/         # Route pages such as Home, Careers, Admin
|   |   |-- services/      # Axios API client
|   |   `-- store/         # Zustand UI store
|   |-- .env.example
|   `-- Dockerfile
|-- backend/               # Express API
|   |-- src/
|   |   |-- config/        # Database and Cloudinary configuration
|   |   |-- controllers/   # API business logic
|   |   |-- middleware/    # Auth, uploads, error handling
|   |   |-- models/        # Mongoose schemas
|   |   |-- routes/        # API route definitions
|   |   |-- app.js         # Express app setup
|   |   |-- server.js      # Server boot file
|   |   `-- seed.js        # Seeds admin user and jobs
|   |-- .env.example
|   `-- Dockerfile
|-- docker-compose.yml
|-- package.json           # Root scripts for install/dev/build/start/lint
`-- README.md
```

## 2. Prerequisites

Install these before running the project locally:

- Node.js 20 or newer is recommended.
- npm, bundled with Node.js.
- MongoDB, if running the real database mode locally.
- Docker Desktop, optional, if running with Docker Compose.

You can verify Node and npm with:

```bash
node --version
npm --version
```

## 3. Environment Files

Create local environment files from the examples:

```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

On Windows PowerShell, use:

```powershell
Copy-Item frontend\.env.example frontend\.env
Copy-Item backend\.env.example backend\.env
```

### Frontend environment

`frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=https://shancom.in
```

- `VITE_API_URL`: Base URL used by Axios in `frontend/src/services/api.js`.
- `VITE_SITE_URL`: Public site URL used for metadata/SEO.

### Backend environment

`backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shancom
JWT_SECRET=replace-with-long-random-secret
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
MAIL_FROM=Shancom <hello@shancom.in>
```

Important variables:

- `PORT`: Backend API port. Default is `5000`.
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret used to sign admin JWT tokens. Use a long random value in production.
- `JWT_EXPIRES_IN`: JWT expiration period.
- `FRONTEND_URL`: Allowed frontend origin for CORS.
- `CLOUDINARY_*`: Used when Cloudinary uploads are configured.
- `SMTP_*` and `MAIL_FROM`: Used for email sending.

For quick local testing without MongoDB, add this to `backend/.env`:

```env
MOCK_DB=true
JWT_SECRET=local-dev-secret-change-me
```

When `MOCK_DB=true`, `backend/src/routes/index.js` uses in-memory routes from `backend/src/routes/memoryRoutes.js` and skips the MongoDB connection.

## 4. Install Dependencies

From the project root:

```bash
npm run install:all
```

This runs npm install in:

- the root project
- `frontend/`
- `backend/`

If dependencies are already installed, you can skip this step.

## 5. Run Locally With MongoDB

Start MongoDB locally first. If MongoDB is installed as a service, make sure it is running. The backend expects this default local database:

```env
mongodb://localhost:27017/shancom
```

Then start both frontend and backend from the project root:

```bash
npm run dev
```

Expected local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

The root `dev` script runs:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

The backend uses Nodemon, so it restarts when backend files change. The frontend uses Vite hot reload.

## 6. Run Locally Without MongoDB

Use mock mode when you want to quickly test the frontend, careers flow, contact form, and admin screen without installing MongoDB.

In `backend/.env`, set:

```env
MOCK_DB=true
PORT=5000
JWT_SECRET=local-dev-secret-change-me
FRONTEND_URL=http://localhost:5173
```

Then run:

```bash
npm run dev
```

Mock mode provides in-memory data for jobs, applicants, contacts, newsletter signups, login, and admin stats. Data resets whenever the backend restarts.

In mock mode, admin login accepts any non-empty email and password.

## 7. Seed the Database

When using real MongoDB, seed the database with an admin user and sample jobs:

```bash
npm run seed --prefix backend
```

The seed script creates:

- Admin user: `admin@shancom.in`
- Password: `ChangeMe123!`
- Sample jobs: React Developer and AI Engineer

After seeding, start the app with:

```bash
npm run dev
```

For production or shared environments, change the seeded admin password immediately.

## 8. Run Frontend and Backend Separately

Backend only:

```bash
npm run dev --prefix backend
```

Frontend only:

```bash
npm run dev --prefix frontend
```

Production backend start:

```bash
npm run start --prefix backend
```

Frontend preview after build:

```bash
npm run build --prefix frontend
npm run preview --prefix frontend
```

## 9. Build and Lint

Build the frontend from the root:

```bash
npm run build
```

Run frontend lint:

```bash
npm run lint
```

There are no test scripts currently defined in the root, frontend, or backend package files.

## 10. Run With Docker Compose

The project includes `docker-compose.yml` with three services:

- `mongo`: MongoDB 7
- `backend`: Express API on port `5000`
- `frontend`: Built frontend served on port `4173`

Before running Docker Compose, make sure `backend/.env` exists and has a Docker-compatible Mongo URI:

```env
MONGO_URI=mongodb://mongo:27017/shancom
PORT=5000
JWT_SECRET=replace-with-long-random-secret
FRONTEND_URL=http://localhost:4173
```

Then run:

```bash
docker compose up --build
```

Docker URLs:

- Frontend: `http://localhost:4173`
- Backend: `http://localhost:5000`
- MongoDB: `localhost:27017`

Stop containers with:

```bash
docker compose down
```

To remove the MongoDB volume too:

```bash
docker compose down -v
```

## 11. Application Pages

Frontend routes are defined in `frontend/src/main.jsx`:

- `/`: Home
- `/about`: About
- `/services`: Services
- `/products`: Products
- `/portfolio`: Portfolio
- `/careers`: Careers and job applications
- `/blog`: Blog
- `/contact`: Contact form
- `/admin`: Admin area
- `*`: Not found page

The shared page shell is in `frontend/src/components/layout/AppLayout.jsx`, with `Navbar` and `Footer` components.

## 12. API Overview

The backend mounts all API routes under `/api`. The health route is outside that prefix at `/health`.

### Public and auth endpoints

```text
GET  /health
POST /api/auth/login
GET  /api/jobs
POST /api/applicants/apply/:jobId
POST /api/contacts
POST /api/newsletter
POST /api/contacts/subscribe
GET  /api/blogs
GET  /api/services
GET  /api/portfolio
GET  /api/testimonials
```

### Protected admin endpoints

Protected routes require:

```http
Authorization: Bearer <token>
```

Common protected endpoints:

```text
GET    /api/admin/stats
POST   /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id
GET    /api/applicants
GET    /api/applicants/:id/resume
POST   /api/blogs
PUT    /api/blogs/:id
DELETE /api/blogs/:id
POST   /api/services
PUT    /api/services/:id
DELETE /api/services/:id
POST   /api/portfolio
PUT    /api/portfolio/:id
DELETE /api/portfolio/:id
POST   /api/testimonials
PUT    /api/testimonials/:id
DELETE /api/testimonials/:id
GET    /api/contacts
PUT    /api/contacts/:id
DELETE /api/contacts/:id
```

Roles are enforced in `backend/src/middleware/authMiddleware.js`. Admin-only deletes generally require the `admin` role, while create/update routes often allow `admin`, `hr`, or `editor` depending on the resource.

## 13. How Authentication Works

1. The frontend calls `POST /api/auth/login`.
2. The backend verifies the user and returns a JWT.
3. The frontend stores the token in `localStorage` under `shancom_admin_token`.
4. `frontend/src/services/api.js` attaches the token to future requests as `Authorization: Bearer <token>`.
5. Backend protected routes use `protect` and `authorize(...)` middleware.

## 14. File Uploads

Job applications use multipart form uploads:

```text
POST /api/applicants/apply/:jobId
```

Supported upload field names:

- `resume`
- `coverLetterFile`

Upload handling is configured in `backend/src/middleware/uploadMiddleware.js`. Applicant logic is in `backend/src/controllers/applicantController.js`.

## 15. Data Models

Backend Mongoose models are in `backend/src/models/`:

- `User`
- `Job`
- `Applicant`
- `Blog`
- `Service`
- `Portfolio`
- `Testimonial`
- `Contact`
- `NewsletterSubscriber`

These models back the CRUD routes and admin statistics.

## 16. Useful Commands

Run from the project root unless noted:

```bash
npm run install:all        # Install root, frontend, and backend dependencies
npm run dev                # Run frontend and backend together
npm run build              # Build frontend
npm run start              # Start backend in production mode
npm run lint               # Lint frontend
npm run seed --prefix backend
docker compose up --build  # Run full stack with Docker
docker compose down        # Stop Docker services
```

## 17. Troubleshooting

### Backend cannot connect to MongoDB

Check that MongoDB is running and `MONGO_URI` is correct. For local MongoDB, use:

```env
MONGO_URI=mongodb://localhost:27017/shancom
```

For Docker Compose, use:

```env
MONGO_URI=mongodb://mongo:27017/shancom
```

For a quick frontend/backend test without MongoDB, set:

```env
MOCK_DB=true
```

### Frontend cannot reach backend

Check `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Also confirm the backend health check works:

```bash
curl http://localhost:5000/health
```

Expected response:

```json
{"status":"ok","service":"shancom-api"}
```

### Admin login fails

If using MongoDB mode, run the seed script:

```bash
npm run seed --prefix backend
```

Then log in with:

```text
admin@shancom.in
ChangeMe123!
```

If using mock mode, any non-empty email and password should work.

### CORS errors

Make sure `FRONTEND_URL` in `backend/.env` matches the frontend URL:

```env
FRONTEND_URL=http://localhost:5173
```

For Docker frontend:

```env
FRONTEND_URL=http://localhost:4173
```

### Port already in use

Default ports are:

- Frontend dev: `5173`
- Backend: `5000`
- Docker frontend preview/server: `4173`
- MongoDB: `27017`

Stop the process using the port or change the relevant environment/configuration.

## 18. Development Notes

- The backend app setup is in `backend/src/app.js`.
- The backend server boot and database connection are in `backend/src/server.js`.
- Route selection between real Mongo routes and mock memory routes happens in `backend/src/routes/index.js`.
- The frontend API client is centralized in `frontend/src/services/api.js`.
- Public frontend routes are lazy-loaded in `frontend/src/main.jsx`.
- Static site content is stored partly in `frontend/src/data/siteData.js`.
- The frontend stores admin JWTs in browser local storage.

## 19. Recommended First Run

For the fastest first run:

```bash
npm run install:all
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=http://localhost:5173
```

Create `backend/.env`:

```env
PORT=5000
MOCK_DB=true
JWT_SECRET=local-dev-secret-change-me
FRONTEND_URL=http://localhost:5173
```

Start the app:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

Use `/admin` to test the admin interface. In mock mode, enter any non-empty email and password.
