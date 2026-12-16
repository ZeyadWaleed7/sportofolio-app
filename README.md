# Sportofolio

**A professional network for athletes, coaches and clubs.** Sportofolio brings the structure of a career network to sport: players and coaches build a profile around their stats, clubs and highlight reels, follow each other, and discover talent. It also ships an AI assistant for training, diet and sports questions.

Built as a front-end prototype in React. Sportofolio placed in the **top 8 of the AUC Startups Competition**.

## Features

- **Player and coach profiles** with a cover photo, bio, followers, a highlights gallery and a player info tab (club history, age, height, weight and more).
- **Explore feed** with posts and like, comment and repost actions.
- **Network page** to browse players and clubs and add them to your network.
- **Store** for kits, boots and gear, with search, favourites and a cart.
- **Upload** page for new photo and video posts.
- **Sportofolio AI** search, powered by Google Gemini, for training tips, diet plans and quick sports answers.
- **Settings** for your public profile (name, email, bio, pronouns, profile link) and notifications.
- Login, sign up (with a welcome email through EmailJS), forgot password, terms and policies, and an About page for the team.
- Smooth page transitions with Framer Motion.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18, React Router 7, Framer Motion |
| Styling | CSS per component, Bootstrap 5, Font Awesome, Remix Icon, React Icons |
| Build | Vite 7 |
| Integrations | Google Gemini API (AI search), EmailJS (welcome email) |

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
git clone https://github.com/ZeyadWaleed7/sportofolio-app.git
cd sportofolio-app
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

### Demo login

There is no backend yet, so the app ships with demo accounts. Use any password of 6 or more characters:

- `zeyad@player.com` opens a **player** profile
- `zeyad@coach.com` opens a **coach** profile

Accounts you create on the sign-up page last until you refresh the page.

### AI search (optional)

The AI Search page needs a Google Gemini API key. Copy `.env.example` to `.env.local` and add your key:

```bash
cp .env.example .env.local
# then set VITE_GEMINI_API_KEY=your-key
```

`.env.local` is ignored by git, so the key stays on your machine. Everything else in the app works without it.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```
src/
├── assets/images/   Images used across the app
├── components/      Shared building blocks (Navbar, LeftMenu, RightMenu, Post, Banner, cards)
├── context/         Login state (AuthContext)
├── data/            Demo user data, saved in localStorage
├── pages/           One folder per screen (Home, Profile, Network, Store, AISearch, ...)
├── App.jsx          Routes and page transitions
└── main.jsx         Entry point
```

`vercel.json` makes page refreshes work when the app is deployed on Vercel.

## Team

- **Zeyad Waleed**, UI/UX designer and front-end developer ([GitHub](https://github.com/ZeyadWaleed7))
- **Karim Ashraf** ([GitHub](https://github.com/Karim-Ashraf1))
- **Kareem Adel** ([GitHub](https://github.com/Kareemaadel))
- **Abdelrahman El-Kady** ([GitHub](https://github.com/itsamekadio))

## License

[MIT](LICENSE)
