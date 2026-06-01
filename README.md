# Shancom Enterprise Website

Premium software company website for Shancom with a Vite React frontend and Node/Express/Mongo backend.

## Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, GSAP, Lucide React, Axios, Zustand
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Multer, Cloudinary, Nodemailer, bcrypt
- Deployment: Docker-ready frontend and backend, environment based configuration

## Setup

```bash
npm run install:all
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
npm run dev
```

Frontend runs on `http://localhost:5173`. Backend runs on `http://localhost:5000`.

## Environment

Backend variables are documented in [backend/.env.example](backend/.env.example). Frontend variables are in [frontend/.env.example](frontend/.env.example).

## Key Features

- Full responsive website: home, about, services, products, portfolio, careers, blog, contact
- Careers portal with job filtering and application uploads
- Secure admin API with JWT and role-based middleware
- MongoDB collections for users, jobs, applicants, blogs, services, portfolio, testimonials, contacts, and newsletter subscribers
- SEO helper, sitemap, robots.txt, Open Graph metadata, lazy loaded routes
- Docker support for deployment

## API Overview

- `POST /api/auth/login`
- `GET /api/jobs`
- `POST /api/jobs`
- `PUT /api/jobs/:id`
- `DELETE /api/jobs/:id`
- `POST /api/applicants/apply/:jobId`
- `GET /api/applicants`
- `GET /api/applicants/:id/resume`
- `GET|POST /api/blogs`
- `GET|POST /api/services`
- `GET|POST /api/portfolio`
- `GET|POST /api/testimonials`
- `POST /api/contacts`
- `POST /api/newsletter`

Protected write routes require `Authorization: Bearer <token>`.
