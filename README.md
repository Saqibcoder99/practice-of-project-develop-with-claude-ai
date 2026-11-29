# Saqib Javaid: Frontend Developer Portfolio

React + Vite, plain CSS, GSAP, Lucide icons, EmailJS.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview
```

## Edit your info
Everything lives in `src/data/siteData.js` (name, intro, About text, skills, projects, links).
Put your photo at `public/profile.jpg`.

## Add real projects
1. Save screenshots in `public/projects/` (e.g. `public/projects/shop.png`).
2. In `siteData.js`, edit each item in `projects`: `title`, `description`, `image: '/projects/shop.png'`, `tech`, `liveUrl`, `githubUrl`.
3. Leave `liveUrl: ''` to show a disabled "Live demo soon" button.

## Contact form (EmailJS)
1. Create a free account at emailjs.com, add an Email Service, and create a Template.
2. Template variables: `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`. Set "To email" to your address.
3. Copy `.env.example` to `.env` and fill in the Service ID, Template ID and Public Key.
4. Restart `npm run dev`. On Vercel, add the same three variables in Project Settings > Environment Variables.
