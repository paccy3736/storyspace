# StorySpace

A Story Management CRUD application built with React 19 and Vite. Users can create, read, update, and delete stories through a REST API. The app also includes an authentication layer using React Context API and localStorage.

---

## Features

- View all stories in a list
- View full details of a single story
- Create a new story
- Edit an existing story
- Delete a story
- Login page with token-based authentication
- Auth state shared across the app via React Context
- Persistent login using localStorage (survives browser refresh)
- Navbar shows login/logout state and welcome message
- Inline error messages on all API failures
- Client-side routing with React Router DOM

---

## Tech Stack

| Concern | Tool |
|---|---|
| UI Framework | React 19 |
| Bundler | Vite 8 |
| Routing | React Router DOM v7 |
| HTTP Client | Axios |
| Auth State | React Context API + localStorage |
| Testing | Vitest + Testing Library + fast-check |
| Linting | Oxlint |

---

## Project Structure

```
src/
├── context/
│   └── AuthContext.jsx        # Auth state: token, login(), logout(), isAuthenticated
├── pages/
│   ├── Login.jsx              # Login form
│   ├── StoryList.jsx          # List all stories + delete
│   ├── StoryDetails.jsx       # View a single story + edit/delete
│   ├── AddStory.jsx           # Create a new story
│   └── EditStory.jsx          # Update an existing story
├── components/
│   ├── NavBar.jsx             # Navigation with auth-aware links
│   └── StoryForm.jsx          # Reusable form for add and edit
├── services/
│   ├── storyService.js        # All story API calls (CRUD)
│   └── authService.js         # Login API call
├── test/
│   └── setup.js               # Vitest + Testing Library setup
├── App.jsx                    # Routes configuration
├── App.css                    # Component and layout styles
├── main.jsx                   # App entry point with AuthProvider
└── index.css                  # Global base styles
```

---

## API

All story operations use the following REST API:

**Base URL:** `https://sms-express-app-1-production-a843.up.railway.app`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stories` | Get all stories |
| GET | `/api/stories/:id` | Get a single story |
| POST | `/api/stories` | Create a story |
| PUT | `/api/stories/:id` | Update a story |
| DELETE | `/api/stories/:id` | Delete a story |

Each story has two fields:
- `authorName` — the name of the author
- `content` — the story body text

---

## Authentication

The app implements a frontend authentication layer using:

- **React Context API** — `AuthContext` stores `token`, `user`, `login()`, `logout()`, and `isAuthenticated`
- **localStorage** — the token persists across browser refreshes
- **JWT decoding** — the user's email is extracted from the token payload (no library needed)

### Auth Flow

```
User fills in Login form
        ↓
loginUser() sends POST /login
        ↓
Backend returns { accessToken }
        ↓
login() saves token to localStorage and updates Context
        ↓
NavBar shows Welcome back, {email} + Logout button
        ↓
All components access auth state via useAuth()
```

### Logout Flow

```
User clicks Logout
        ↓
logout() removes token from localStorage and clears state
        ↓
NavBar shows Guest User + Login link
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Run tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

---

## Routes

| Path | Component | Description |
|---|---|---|
| `/` | — | Redirects to `/stories` |
| `/stories` | StoryList | List all stories |
| `/stories/new` | AddStory | Create a new story |
| `/stories/:id` | StoryDetails | View a single story |
| `/stories/:id/edit` | EditStory | Edit a story |
| `/login` | Login | Login page |

---

## CORS / Proxy

To avoid CORS issues in development, Vite proxies all `/api` requests to the Railway backend:

```js
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'https://sms-express-app-1-production-a843.up.railway.app',
      changeOrigin: true,
    }
  }
}
```

The service layer uses `/api/stories` as the base URL so all requests go through the proxy during development.

---

## Repository

[https://github.com/paccy3736/storyspace](https://github.com/paccy3736/storyspace)
