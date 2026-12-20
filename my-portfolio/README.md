# My Portfolio (Vite + React + JavaScript)

## Run it
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Make it yours
- Edit `src/data/profile.js`: name, bio, socials, skills, projects, GitHub username, timezone.
- Put your photo in `public/avatar.jpg` and set `avatar: "/avatar.jpg"`.
- Put project screenshots in `public/projects/` and set each project's `image`.
- Change colors in the `:root` blocks at the top of `src/index.css`.

## Deploy
`npm run build` creates `dist/`. Vercel and Netlify both work. `vercel.json` already
rewrites all routes to the app so `/projects/...` links work on refresh.
