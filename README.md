# Admin Portal Demo

E-commerce admin application for managing products and inventory.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Running Tests

```bash
npm test
```

## Docker

Build and run with Docker:
```bash
docker-compose up --build
```

## PM2

Run in production with PM2:
```bash
pm2 start pm2.config.js
```

## Project Structure

- `packages/app/` - Main Express application
- `packages/shared/` - Shared middleware and utilities
- `packages/app/views/` - Handlebars templates
- `packages/app/routes/` - Express route handlers

## API Endpoints

- `GET /` - Home page
- `GET /api/admin/dashboard` - Admin dashboard (requires auth)
- `POST /api/admin/add-product` - Add new product (requires auth)
- `POST /api/admin/edit-product/:id` - Edit product (requires auth)
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product by ID

## Authentication

Include an `Authorization` header with a valid token:
```
Authorization: dev-token-123
```


