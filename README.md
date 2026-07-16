# SocialApp — Facebook-Inspired Social Media Platform

A pure-frontend social media app where you can post, like, comment, and build a profile — no backend, no database, everything lives in `localStorage`.

## Live Demo

> ⚠️ Not yet deployed. Deploy the `dist/` folder (after `npm run build`) to [Vercel](https://vercel.com) or [Netlify](https://netlify.com), then paste your live link here.

## Screenshots

> Add at least 4 screenshots here after running the app: Feed page, Create Post, Profile page, Dashboard.

## Tech Stack

- **React 19** (Vite) — frontend framework
- **React Router v6** — routing, protected routes, nested dashboard routes
- **Tailwind CSS 3** — utility-first styling, dark mode
- **React Hook Form** — all form validation (login, signup, post, profile)
- **Context API** — global auth state
- **clsx** — conditional className composition
- **React.lazy + Suspense** — route-level code splitting
- **localStorage** — the only data store (users, posts, comments, likes)

## Features

- Signup / login / logout with validated forms, session persists on refresh
- Public feed of published posts, sorted newest first, with a live search bar
- Guests can view everything but are redirected to `/login` when they try to like or comment
- Create posts with an image upload + live preview, live character counter, and Public/Private visibility
- Save as Draft or Publish, edit existing posts, toggle visibility, delete with a custom confirmation modal
- Post detail page with like/unlike and a full comment thread (add + delete your own comments, with inline "Are you sure?" confirmation)
- Public profile pages with cover image, avatar, bio, location, and that user's public posts
- Profile settings: update name, bio (with character counter), location, and avatar — changes reflect instantly in the navbar
- Protected `/dashboard/*` routes that redirect unauthenticated visitors to `/login`
- Dark mode toggle, saved to `localStorage` and restored on reload
- Fully responsive, keyboard-focus-visible, built from reusable components (`Button`, `Input`, `Avatar`, `Modal`, `Badge`, `PostCard`, `CommentSection`)

## How to Run Locally

```bash
git clone <your-repo-url>
cd social-app
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── post/
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   ├── PostActions.jsx
│   │   └── CommentSection.jsx
│   ├── profile/
│   │   └── ProfileHeader.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Avatar.jsx
│   │   └── Badge.jsx
│   ├── RequireAuth.jsx
│   └── RedirectIfAuth.jsx
├── context/
│   └── AuthContext.jsx
├── hooks/
│   ├── useLocalStorage.js
│   ├── usePosts.js
│   ├── useAuth.js
│   └── useDarkMode.js
├── pages/
│   ├── FeedPage.jsx
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── PostDetailPage.jsx
│   ├── ProfilePage.jsx
│   ├── NotFoundPage.jsx
│   └── dashboard/
│       ├── DashboardLayout.jsx
│       ├── PostsDashboard.jsx
│       ├── CreatePost.jsx
│       ├── EditPost.jsx
│       └── ProfileSettings.jsx
├── utils/
│   ├── storage.js
│   └── helpers.js
├── App.jsx
├── main.jsx
└── index.css
```

## localStorage Data Structure

**`users`**
```js
{
  id: 'usr_1703001234_abc',
  name: 'Asad Khan',
  email: 'asad@test.com',
  password: 'Password123',
  bio: 'React developer from Lahore',
  location: 'Lahore, Pakistan',
  avatar: 'data:image/jpeg;base64,...',
  coverImage: null,
  joinedAt: '2025-01-15T10:00:00Z',
}
```

**`posts`**
```js
{
  id: 'post_1703001234_xyz',
  authorId: 'usr_1703001234_abc',
  description: 'Hello everyone!',
  image: 'data:image/jpeg;base64,...',
  isPublic: true,
  isDraft: false,
  createdAt: '2025-01-15T10:00:00Z',
  updatedAt: '2025-01-15T10:00:00Z',
}
```

**`comments`**
```js
{ id: 'cmt_1703001234', postId: 'post_...', authorId: 'usr_...', text: 'Great post!', createdAt: '...' }
```

**`likes`**
```js
{ id: 'like_1703001234', postId: 'post_...', userId: 'usr_...', createdAt: '...' }
```

**`currentUser`** — the logged-in user object (password stripped), or absent if logged out.

## What I Learned

Building this project forced me to think about data modeling before writing a single component, since every screen depends on the shape of `users`, `posts`, `comments`, and `likes` in `localStorage`. I got much more comfortable with React Router v6's nested routes and layout routes, especially using `<Outlet />` to keep a persistent dashboard sidebar. Context API made a lot more sense once I saw how much prop-drilling it removed for auth state. Writing custom hooks like `usePosts` taught me how to centralize CRUD logic so components stay declarative and don't talk to `localStorage` directly. React Hook Form's `watch()` and validation rules saved a lot of boilerplate compared to manually tracking form state. Finally, structuring reusable UI primitives (`Button`, `Input`, `Avatar`) early made every later page faster to build and much more consistent visually.

## Known Limitations

- Passwords are stored in plain text in `localStorage` — a real backend would hash and salt them.
- Anyone can open DevTools and edit `localStorage` directly, since there's no server to validate data.
- No pagination — the whole feed loads at once, which wouldn't scale with real user volume.
- No real-time updates between browser tabs/sessions; a real backend with WebSockets or polling would fix that.
- Images are stored as base64 strings directly in `localStorage`, which has a ~5–10MB size limit per origin — a real app would upload to object storage (S3, Cloudinary, etc.) instead.
- No password reset, email verification, or rate limiting — all things a real auth backend would add.
