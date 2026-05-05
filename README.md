# College Discovery Platform

A full-stack College Discovery Platform with features to list, search, filter, and compare colleges.

## Tech Stack
- **Frontend**: Next.js (App Router), Tailwind CSS, Axios, Lucide React
- **Backend**: Node.js, Express.js, TypeScript, Prisma ORM
- **Database**: PostgreSQL

---

## Local Development Setup

### 1. Database Setup
Ensure you have PostgreSQL installed. Create a database for the project.
Alternatively, you can use Neon DB or Supabase for a free hosted Postgres database.

### 2. Backend Setup
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Copy the `.env.example` to `.env` and update the `DATABASE_URL` with your Postgres connection string.
4. Run Prisma migrations: `npx prisma db push`
5. Seed the database with mock data: `npm run seed`
6. Start the development server: `npm run dev`
   (The backend will run on `http://localhost:5000`)

### 3. Frontend Setup
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` (ensure `NEXT_PUBLIC_API_URL=http://localhost:5000/api`)
4. Start the development server: `npm run dev`
   (The frontend will run on `http://localhost:3000`)

---

## 🚀 Deployment Guide

### 1. Database Deployment (Neon / Supabase)
1. Create an account on [Neon.tech](https://neon.tech) or [Supabase](https://supabase.com).
2. Create a new project/database.
3. Copy the generated `DATABASE_URL` connection string.

### 2. Backend Deployment (Render / Railway)
**Using Render.com:**
1. Create a new "Web Service" on Render.
2. Connect your GitHub repository.
3. Set the **Root Directory** to `backend`.
4. Set the **Build Command** to: `npm install && npx prisma generate && npm run build`
5. Set the **Start Command** to: `npm start`
6. Add Environment Variables:
   - `DATABASE_URL`: (Paste from Neon/Supabase)
   - `JWT_SECRET`: (Generate a secure random string)
   - `PORT`: 5000
7. Deploy! Wait for the build to finish.
8. (Optional) Run the seed script: In Render's shell for your service, run `npm run seed`.
9. Copy the deployed backend URL (e.g., `https://your-backend.onrender.com`).

### 3. Frontend Deployment (Vercel)
1. Create an account on [Vercel](https://vercel.com).
2. Click "Add New" -> "Project" and import your GitHub repository.
3. Set the **Root Directory** to `frontend`.
4. Vercel will automatically detect Next.js settings.
5. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend.onrender.com/api` (The URL from step 2)
6. Click **Deploy**.

🎉 You now have a complete production-ready application!
