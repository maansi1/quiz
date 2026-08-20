# QuizNova — Quiz Management & Online Assessment Platform

A polished full-stack quiz platform built with **React + Tailwind-style CSS + Framer Motion** on the frontend and **Java Spring Boot + PostgreSQL** on the backend. Designed for deployment with **Neon PostgreSQL**.

## Highlights
- Admin + Student roles
- JWT authentication
- Quiz/category/question CRUD
- Backend-authoritative scoring
- Countdown timer with server expiry validation
- Attempts, detailed results and answer review
- Leaderboard and analytics
- Search/filter quiz discovery
- Dark/light glassmorphism UI
- Animated gradients, cards, page transitions and micro-interactions
- Responsive desktop/tablet/mobile design

## Deployment

### Backend (Render)
1. Create a new **Web Service** on Render.
2. Connect your GitHub repository.
3. Set the **Root Directory** to `backend`.
4. Render will detect the `Dockerfile` automatically.
5. Add the following **Environment Variables**:
   - `DATABASE_URL`: Your Neon PostgreSQL JDBC URL.
   - `DATABASE_USERNAME`: Your DB username.
   - `DATABASE_PASSWORD`: Your DB password.
   - `JWT_SECRET`: A long random string.
   - `CORS_ALLOWED_ORIGINS`: Your Vercel frontend URL (e.g., `https://quiznova.vercel.app`).
   - `PORT`: `8081` (Render usually sets this automatically).

### Frontend (Vercel)
1. Create a new project on Vercel and connect your repository.
2. Set the **Root Directory** to `frontend`.
3. Vercel will auto-detect **Vite**.
4. Add the following **Environment Variable**:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://quiznova-api.onrender.com/api`).
5. Deploy.

## Run
### Backend
Set environment variables:
- `DATABASE_URL=jdbc:postgresql://...` (Neon JDBC URL)
- `DATABASE_USERNAME=...`
- `DATABASE_PASSWORD=...`
- `JWT_SECRET=change-this-to-a-long-random-secret`

Then:
```bash
cd backend
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Optional `.env`:
`VITE_API_URL=http://localhost:8081/api`

## Demo accounts
The backend seeds an admin and sample student when the database is empty:
- Admin: `admin@quiznova.dev` / `Admin@12345`
- Student: `student@quiznova.dev` / `Student@12345`

Change these credentials before production.
