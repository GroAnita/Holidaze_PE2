# Holidaze

Holidaze is a venue booking site built for Noroff's Project Exam 2. Guests can find and book unique stays. Venue managers can list their own venues and see who is booked.

**Live site:** [holidaze-pe-2.vercel.app](https://holidaze-pe-2.vercel.app)

![Holidaze home page](public/register-hero.jpg)

## Features

### All visitors

- Browse venues, with "Load more"
- Search venues by name or description
- View a venue with gallery, amenities, map and house rules
- See available and booked dates in a calendar

### Customers

- Register with a `stud.noroff.no` email
- Log in and log out
- Book a venue: choose dates and guests, review the stay, then confirm
- See upcoming trips on the profile page
- Update avatar, banner and bio

### Venue managers

- Register as a venue manager
- Create, edit and delete their own venues
- See upcoming bookings at their venues, with guest name, dates and number of guests

### Also included

- Responsive design, with a separate mobile layout for the venue page
- Custom 404 and error pages
- Light and dark colour tokens

## Tech stack

| Area      | Tools                                                                                       |
| --------- | ------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Actions, Turbopack)                    |
| Language  | TypeScript                                                                                  |
| UI        | React 19, [Tailwind CSS 4](https://tailwindcss.com)                                         |
| Libraries | [lucide-react](https://lucide.dev) icons, [React DayPicker](https://daypicker.dev) calendar |
| API       | [Noroff v2 Holidaze API](https://docs.noroff.dev/docs/v2/holidaze/venues)                   |
| Tooling   | ESLint, Prettier (with Tailwind class sorting)                                              |
| Hosting   | Vercel                                                                                      |

## Getting started

### Requirements

- Node.js 20 or newer
- A Noroff API key. You can create one with the [Noroff API key endpoint](https://docs.noroff.dev/docs/v2/auth/api-key).

### Install and run

```bash
git clone https://github.com/GroAnita/Holidaze_PE2.git
cd Holidaze_PE2
npm install
```

Copy the example environment file and add your API key:

```bash
cp .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

The site runs on [localhost:3000](http://localhost:3000).

### Environment variables

| Name                       | Description                                                               |
| -------------------------- | ------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the API: `https://v2.api.noroff.dev`, with no trailing slash |
| `API_KEY`                  | Your Noroff API key. It is only used on the server.                       |

Never commit `.env.local`. It is listed in `.gitignore`.

### Scripts

| Command          | What it does                   |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start the development server   |
| `npm run build`  | Build for production           |
| `npm run start`  | Run the production build       |
| `npm run lint`   | Check the code with ESLint     |
| `npm run format` | Format all files with Prettier |

## Project structure

```text
src/app/
├── (auth)/          login and register pages
├── (account)/       profile and edit profile pages
├── (info)/          contact, terms and privacy pages
├── venues/          venue page, booking confirm, create and edit venue
├── Components/
│   ├── auth/        login and register forms
│   ├── booking/     calendar, booking summary and confirm form
│   ├── layout/      header, footer, hero and search bar
│   ├── profile/     profile header, trips and venues
│   ├── ui/          buttons, form fields and other shared parts
│   └── venue/       venue page sections, cards and venue form
└── lib/
    ├── api/         API client, server actions and types
    └── format.ts    helpers for prices and dates
```

The folders in brackets are Next.js route groups. They organise the files without changing the URLs, so `/login` is still `/login`.

## Planning and design

- **Design (Figma):** [Exam project design](https://www.figma.com/design/uj15EGEU4V1XjUnBCIto1O/Exam-project?node-id=0-1&m=dev&t=vgI5ixt31xlmQHBt-1)
- **Prototype (Figma):** [Clickable prototype](https://www.figma.com/proto/uj15EGEU4V1XjUnBCIto1O/HOLIDAZE?node-id=7-1366&viewport=541%2C528%2C0.21&t=OKpnp7mjuMKzjczn-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1)
- **Kanban board:** [GitHub Project board](https://github.com/users/GroAnita/projects/13)
- **Gantt chart:** [Roadmap view](https://github.com/users/GroAnita/projects/13/views/4)

## Notes

- The Noroff API has no payment system. Bookings are confirmed directly, and payment is made to the host at check-in.
- The API's search only looks at venue names and descriptions, not at city or country.

## Author

Gro Anita Bråthen ([@GroAnita](https://github.com/GroAnita)), Noroff Front-end Development, 2026
