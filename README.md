# EduNex

**Smart Community Learning for a Sustainable Future**

EduNex is a working front-end prototype of an inclusive learning community, built for a first-year Nirman Lab project under the theme *Digital Bharat for Inclusive Learning*. It brings short practical courses, a skill-exchange board and local community learning activities into one calm, readable interface designed for shared phones and low-bandwidth use.

> This is a prototype. All courses, mentors, events, resources and statistics are clearly labelled sample content. Nothing is sent to a server.

## Features

- **Course catalogue** with 19 sample courses across 7 categories, URL-synced search, category and level filters, and sorting.
- **Course detail pages** with lesson lists, per-lesson completion, progress tracking and accessible accordions.
- **Skill exchange** where learners can request a session with a mentor or offer a skill, with local persistence.
- **Community** listings for workshops and learning circles, event registration, a resource library, saved resources and member contributions.
- **Accounts** with local registration and sign-in. Passwords are salted and hashed with SHA-256 via the Web Crypto API before being stored in `localStorage`.
- **Dashboard** with learning stats, continue-learning list, session requests, skill offers, registered events, saved resources, contributions and editable profile.
- **Responsive, accessible UI**: keyboard-friendly navigation, visible focus states, skip link, reduced-motion support, semantic landmarks and labelled form fields.
- **Demo account** that seeds sample progress and activity so the dashboard can be explored immediately.

## Tech stack

- React 19 + TypeScript
- Vite 8
- React Router 7
- Tailwind CSS 3
- Lucide icons
- Fontsource variable fonts (Manrope, Inter, Fraunces)

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the printed local URL, usually <http://localhost:5173>.

### Other scripts

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run lint      # run oxlint
```

## Demo account

On the sign-in page choose **Explore with the demo account**. This creates a local demo learner with sample course progress, a saved event, a session request and a saved resource. Alternatively, register a new account with any valid email and a password of at least 8 characters.

## Data and persistence

Everything is stored in the browser using `localStorage`:

| Key | Contents |
| --- | --- |
| `edunex.users.v1` | Registered users and salted password hashes |
| `edunex.session.v1` | Current session user id |
| `edunex.progress.<userId>` | Completed lessons per course |
| `edunex.sessions.<userId>` | Requested mentor sessions |
| `edunex.offers.<userId>` | Offered skills |
| `edunex.events.<userId>` | Registered community events |
| `edunex.saved.<userId>` | Saved resources |
| `edunex.contributions.<userId>` | Resources shared by the user |

Clearing site data removes all accounts, progress and contributions. There is no server, email verification, password reset or cross-device sync.

## Project structure

```
src/
  components/
    cards/      Course, mentor, event and resource cards
    layout/     Navbar, footer, layout shell and auth split screen
    ui/         Buttons, fields, badges, modal, progress and helpers
  context/      Authentication and toast providers
  data/         Sample courses, categories, mentors, events and resources
  hooks/        Page title hook
  lib/          Storage helpers and shared utilities
  pages/        Route-level screens
  types.ts      Shared domain types
```

## Prototype scope

- Sample content only; no live course delivery, payments, messaging or scheduling.
- Accounts, progress and contributions are per browser, not per person across devices.
- Community resources shared by a user are visible only in that browser.
- Password hashing is a demonstration of good practice, not production-grade security.
- Images are local placeholder photography used for layout demonstration.
