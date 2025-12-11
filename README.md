# fullstack-movie-app

Movie Catalog System — Fullstack CRUD app (React+Vite+Tailwind | Node.js+Express+MySQL)

## Repo layout
```
fullstack-movie-app/
 ├── backend/
 ├── frontend/
 ├── railway.json
 ├── render.yaml
 ├── vercel.json
 └── README.md
```

---

## One-click Deploy (after you upload this repo to GitHub: `Athashree15/fullstack-movie-app`)

> After you push the repository to your GitHub account at `https://github.com/Athashree15/fullstack-movie-app`, use the buttons below.

### Railway (Backend + MySQL)
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/Athashree15/fullstack-movie-app)

### Render (Backend)
[![Deploy to Render](https://render.com/images/deploy-to-render.svg)](https://dashboard.render.com/deploy?repo=https://github.com/Athashree15/fullstack-movie-app)

### Vercel (Frontend)
[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new?repository-url=https://github.com/Athashree15/fullstack-movie-app)

---

## Quick steps to publish on GitHub

1. Create a new repository on GitHub named: `fullstack-movie-app` under your account `Athashree15`.
2. Upload the contents of this ZIP (or push via git).
   - To push via git:
     ```bash
     git init
     git add .
     git commit -m "Initial commit - fullstack movie app"
     git branch -M main
     git remote add origin https://github.com/Athashree15/fullstack-movie-app.git
     git push -u origin main
     ```
3. After the repo is visible at `https://github.com/Athashree15/fullstack-movie-app`, click the Railway / Render / Vercel buttons above.

---

## Environment variables

### Backend (.env)
```
DB_HOST=<provided by Railway or Render>
DB_USER=<provided by Railway or Render>
DB_PASSWORD=<provided by Railway or Render>
DB_NAME=<provided by Railway or Render>
PORT=4000
```

Railway: when you add the MySQL plugin it will create variables. Map them to DB_HOST / DB_USER / DB_PASSWORD / DB_NAME in Railway's dashboard.

Vercel: set `VITE_API_URL` to your backend's API base URL, for example:
```
VITE_API_URL=https://your-backend.up.railway.app/api
```

---

## Notes & Troubleshooting

- I updated Tailwind to `^3.4.10` to avoid npm install issues.
- The `backend/init.sql` contains schema + sample data.
- If deploying on Render or Railway, import `init.sql` into the provisioned MySQL (Railway has a "Run" SQL console).
- For Vercel, the recommended approach is to host frontend on Vercel and backend on Railway or Render. The `vercel.json` here is an optional single-repo configuration.

---

If you'd like, I can:
- Provide exact environment-variable values after Railway/Aiven/Render provisioning steps.
- Generate a GitHub Actions workflow to automatically deploy on push.
- Provide step-by-step screenshots for each platform.

