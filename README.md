# Storefront Web

A modern e-commerce storefront single-page application built with React and TypeScript.

## Overview

Customer-facing web application for browsing products, managing shopping carts, and placing orders. Communicates with backend services via the BFF (Backend-for-Frontend) layer.

## Tech Stack

- **Language:** TypeScript 5.4
- **Framework:** React 18
- **Build:** Vite 5
- **Styling:** Tailwind CSS 3
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Testing:** Vitest + React Testing Library
- **E2E Testing:** Playwright

## Architecture

```
┌───────────────────────────────────────────┐
│            Storefront Web (SPA)           │
├───────────────────────────────────────────┤
│  Pages → Components → Hooks → API Client │
└────────────────────┬──────────────────────┘
                     │ HTTP/GraphQL
                     ▼
          ┌─────────────────────┐
          │  delivery-tracker-bff│
          └─────────────────────┘
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Install dependencies

```bash
pnpm install
```

### Run development server

```bash
pnpm dev
```

The app will be available at http://localhost:5173

### Build for production

```bash
pnpm build
```

### Run tests

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route-level page components
├── hooks/          # Custom React hooks
├── store/          # Zustand state stores
├── api/            # API client and types
├── utils/          # Utility functions
└── test/           # Test utilities and mocks
```

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `http://localhost:4000` | BFF API base URL |
| `VITE_APP_TITLE` | `IKEA Storefront` | Application title |

## Team

- **Owning Team:** Storefront Experience
- **Slack:** #team-storefront-exp
