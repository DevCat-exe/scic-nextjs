# SCIC Store

A simple e-commerce application built with Next.js 16 and Express.js, featuring public pages, authentication, and product management.

## Project Description

SCIC Store is a minimal e-commerce platform that demonstrates core web development concepts including:
- Public landing page with marketing sections
- User authentication with cookie-based sessions
- Product catalog with details view
- Protected admin functionality for adding products
- RESTful API backend with Express.js

## Features Implemented

### Core Features
- ✅ **Landing Page** with 7 sections (Hero, Features, Products, Testimonials, Stats, Newsletter, CTA)
- ✅ **Authentication System** with mock login and cookie-based sessions
- ✅ **Product Catalog** displaying items from Express API
- ✅ **Product Details** page with full item information
- ✅ **Protected Add Item** page for authenticated users
- ✅ **Toast Notifications** for user feedback
- ✅ **Responsive Design** using Tailwind CSS

### Technical Features
- Next.js 16 with App Router
- Express.js REST API
- Cookie-based authentication
- Client-side state management
- Responsive UI with Tailwind CSS
- Toast notification system

## Setup & Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd scic-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd api && npm install
   ```

3. **Start the servers**
   
   **Terminal 1 - API server:**
   ```bash
   cd api
   npm start
   ```
   
   **Terminal 2 - Frontend:**
   ```bash
   cd ..
   npm run dev
   ```

### **Access the application**
- Frontend: [Vercel](https://devcat-scic12a10.vercel.app/)
- API: [ExpressJS](https://scic-nextjs-server.vercel.app/)

## Route Summary

| Route | Description | Authentication Required |
|-------|-------------|------------------------|
| `/` | Landing page with 7 sections | No |
| `/login` | User authentication page | No |
| `/items` | Product catalog/listing | No |
| `/items/[id]` | Individual product details | No |
| `/items/add` | Add new product form | Yes |

## Login Credentials

For testing the authentication system:

- **Email:** `admin@scic.com`
- **Password:** `admin123`

## API Endpoints

The Express.js server provides the following endpoints:

- `GET /api/items` - Fetch all products
- `GET /api/items/:id` - Fetch single product by ID  
- `POST /api/items` - Create new product (protected)
- `GET /api/health` - Health check endpoint

## Technologies Used

- **Frontend:** Next.js 16, React 19, Tailwind CSS
- **Backend:** Express.js, Node.js
- **Authentication:** Cookie-based sessions with js-cookie
- **Styling:** Tailwind CSS v4
- **HTTP Client:** Fetch API

## Build & Deployment

### Build for production
```bash
npm run build
```

### Start production server
```bash
npm start
```
