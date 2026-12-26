# UEFA Tournament Hub Frontend

React + Vite + Tailwind CSS v4 frontend for **UEFA Tournament Hub (UCL Hub)**.

## Folder Structure

- `src/api/` — HTTP client (`client.js`) and auth endpoint helpers (`auth.js`)
- `src/assets/` — Tournament imagery (`landing-stadium.jpg`, `login-starball.jpg`, `register-ball.jpg`)
- `src/components/auth/` — Auth layout container (`AuthCard.jsx`)
- `src/components/landing/` — Landing page sections (`Hero.jsx`, `Features.jsx`, `FeatureCard.jsx`, `TrophyLeaders.jsx`, `HowItWorks.jsx`, `CallToAction.jsx`)
- `src/components/layout/` — Shared shell (`Layout.jsx`, `Navbar.jsx`, `Footer.jsx`, `Container.jsx`)
- `src/components/ui/` — Reusable UI primitives (`BrandLogo.jsx`, `Button.jsx`, `Input.jsx`, `PasswordInput.jsx`, `Select.jsx`, `Alert.jsx`, `Card.jsx`)
- `src/context/` & `src/hooks/` — Auth state provider (`AuthContext.js`, `AuthProvider.jsx`, `useAuth.js`)
- `src/pages/` — Route pages (`Home.jsx`, `Login.jsx`, `Register.jsx`, `Terms.jsx`, `Dashboard.jsx`, `NotFound.jsx`)
- `src/routes/` — Route guards (`GuestRoute.jsx`, `ProtectedRoute.jsx`)
- `src/utils/` — Form validation helpers (`validators.js`)

## Run Locally

```sh
npm install
npm run dev
```
