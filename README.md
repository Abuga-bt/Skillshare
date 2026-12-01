# SkillShare — Local Community Skill Exchange

Web platform for local skill sharing and bartering.

## Stack

- **Frontend:** React + Vite + Tailwind → deploy on **Netlify**
- **Backend:** Node + Express + JSON file DB → deploy on **Render**

## Local development

```bash
# Backend
cd backend
npm install
npm start

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Demo login: `jane@example.com` / `password123`

## Deploy

- Set `VITE_API_URL` on Netlify to your Render backend URL
- Backend listens on `0.0.0.0` and uses `PORT` from the environment
