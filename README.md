# Zeerostock — Inventory Search

Full-stack surplus inventory search app. Express backend + React frontend, bundled as a single deployable project.

---

## Project Structure

```
zeerostock/
├── package.json          ← Root: installs backend deps, runs build & start
├── .gitignore
├── server/
│   ├── index.js          ← Express API + serves built React app
│   └── data.js           ← 15 in-memory inventory records
└── client/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── hooks/
        │   └── useSearch.js
        └── components/
            ├── SearchForm.jsx
            └── ResultsTable.jsx
```

---

## How It Works (Single Deployment)

In production, Express serves both:
- **API** at `/search`
- **React app** as static files from `client/dist/`

No separate frontend host needed.

---

## Deploy to Render (Free) — Step by Step

### Step 1: Create a GitHub account
Go to https://github.com and sign up (free).

### Step 2: Create a new GitHub repository
1. Click the **+** icon (top right) → **New repository**
2. Name it `zeerostock`
3. Keep it **Public**
4. Click **Create repository**

### Step 3: Upload your project to GitHub
On your computer, open a terminal inside the `zeerostock` folder and run:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/zeerostock.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Create a Render account
Go to https://render.com and click **Get Started for Free**.
Sign up using your GitHub account (easiest option).

### Step 5: Deploy on Render
1. On the Render dashboard, click **New → Web Service**
2. Click **Connect a repository** and select your `zeerostock` repo
3. Fill in the settings exactly like this:

| Field | Value |
|-------|-------|
| **Name** | zeerostock |
| **Region** | Pick closest to you |
| **Branch** | main |
| **Root Directory** | *(leave empty)* |
| **Runtime** | Node |
| **Build Command** | `npm install && npm run build` |
| **Start Command** | `npm start` |
| **Instance Type** | Free |

4. Click **Create Web Service**

### Step 6: Wait for deployment
Render will install dependencies, build the React app, and start the server.
This takes about **2–4 minutes**.

### Step 7: Get your link
Once deployed, Render gives you a URL like:
```
https://zeerostock.onrender.com
```
**This is your shareable link!** Anyone in the world can open it.

---

## Notes

- The free Render plan **spins down after 15 minutes of inactivity** — the first load after inactivity takes ~30 seconds to wake up. This is normal.
- To get a permanent fast URL, upgrade to Render's $7/month plan.

---

## Running Locally

```bash
# Install backend deps
npm install

# Install & build frontend
npm run build

# Start the server (serves API + frontend)
npm start
# → http://localhost:4000
```

For frontend hot-reload during development:
```bash
# Terminal 1
npm start

# Terminal 2
cd client && npm install && npm run dev
# → http://localhost:3000
```
