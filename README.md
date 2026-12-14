# PlanningApp

A travel planning application built with Next.js, React, and TypeScript.

PlanningApp allows users to create and manage trips, and explore structured itineraries generated from their trip details through a clean, responsive interface.

## Live Demo

**[View PlanningApp](https://planning-app-phi.vercel.app/en)**

## Screenshots

### Home Page

![Home Page](docs/screenshots/home.png)

### Create Trip

![Create Trip](docs/screenshots/create-trip.png)

### Trip Details

![Trip Details](docs/screenshots/trip-details.png)

### Daily Itinerary

![Daily Itinerary](docs/screenshots/itinerary.png)

## Features

- **Trip Management:** Create, view, and delete trips.
- **Trip Planning:** Generate structured itineraries based on trip details.
- **Trip Details:** Explore daily activities, meals, accommodation, and estimated costs.
- **Asynchronous Processing:** Track trip generation status, including pending, processing, completed, and failed states.
- **Form Validation:** Validate trip information with React Hook Form and Zod.
- **Data Fetching:** Manage server state, caching, mutations, and background refetching with TanStack Query.
- **Internationalization-ready:** Locale-aware routing powered by `next-intl` (currently English).

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Data Fetching | TanStack Query |
| Forms & Validation | React Hook Form, Zod |
| UI Components | Radix UI, shadcn/ui, Lucide |
| Internationalization | next-intl |
| Unit Testing | Vitest |
| E2E Testing | Playwright |

## Architecture

The project follows a feature-based architecture, keeping related components, hooks, services, schemas, and types organized within their respective features.

```text
src/
├── app/
│   ├── api/
│   │   └── trips/
│   └── [locale]/
│       ├── create-trip/
│       └── trips/
├── components/
│   ├── layout/
│   └── ui/
├── features/
│   ├── trips/
│   ├── create-trip/
│   └── trip-details/
├── i18n/
├── lib/
│   └── server/
└── providers/
```

### Data Flow

- Next.js Route Handlers expose the trip API endpoints.
- A server-side mock database acts as the current data source.
- Feature-level services handle API communication.
- TanStack Query manages client-side server state, caching, mutations, and refetching.
- React Hook Form and Zod handle form state and validation.

**Note:** The current implementation uses an in-memory mock database and local API routes. It is designed as a frontend portfolio project and does not currently use an external backend or persistent database.

## Getting Started

### Prerequisites

- Node.js 22+
- npm

### Installation

```bash
git clone https://github.com/sahelhamed/planning-app.git
cd planning-app
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm run start
```

## Testing

### Unit Tests

Run unit tests:

```bash
npm run test
```

Run all unit tests once:

```bash
npm run test:run
```

### End-to-End Tests

Run Playwright tests:

```bash
npm run test:e2e
```

Run Playwright in UI mode:

```bash
npm run test:e2e:ui
```

The E2E tests use Playwright with Chrome. Make sure Chrome is installed before running them.

## Project Status

PlanningApp is an ongoing portfolio project focused on frontend architecture, data management, testing, and performance optimization.