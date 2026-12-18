# QuickBite Kitchen Dashboard

The Kitchen Dashboard is part of QuickBite, a private single-restaurant food ordering and restaurant management system.

It provides restaurant staff with a unified interface to manage counter checkouts, kitchen orders, and the customer-facing ready-order display.

## Features

- Kitchen order management and status updates.
- Pending cash checkout management.
- Order workflow: PLACED → ACCEPTED → PREPARING → READY → COMPLETED.
- TV Display for ready orders.
- Overview of restaurant operations.
- Automatic order refresh every 5 seconds.
- New order notification sound.
- API integration with the QuickBite Spring Boot backend.

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Spring Boot REST API
- PostgreSQL

## Prerequisites

- Node.js 22 or compatible version.
- npm
- QuickBite backend running locally or an accessible backend API.

## Setup

Install dependencies:

`npm install`

## Environment Configuration

Create a `.env` file in the project root:

`VITE_API_BASE_URL=http://localhost:8080/api`

For production deployment, configure `VITE_API_BASE_URL` in Vercel with your deployed backend API URL.

Never commit `.env` files or secrets.

## Run Locally

Start the development server:

`npm run dev`

## Production Build

Build the application:

`npm run build`

Preview the production build:

`npm run preview`

Run lint checks:

`npm run lint`

## Repository

GitHub: https://github.com/avinashfsdev0805-coder/quickbite-kitchen-dashboard

## Related QuickBite Components

- QuickBite Backend API
- QuickBite Admin Dashboard
- QuickBite Customer Ordering Kiosk