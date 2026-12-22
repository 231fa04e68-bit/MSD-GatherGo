# GatherGO Backend API

Backend REST API for GatherGO Event Management Platform built with Node.js, Express, and MongoDB.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your configuration.

3. **Start the server:**
   ```bash
   npm run dev    # Development with nodemon
   npm start      # Production
   ```

## 📁 Structure

```
backend/
├── config/          # Configuration files
│   └── database.js  # MongoDB connection
├── controllers/     # Request handlers
├── middleware/      # Custom middleware (auth, upload)
├── models/          # MongoDB schemas
├── routes/          # API route definitions
├── uploads/         # Uploaded files storage
├── utils/           # Utility functions
├── server.js        # Entry point
└── package.json
```

## 🔌 API Endpoints

See main README.md for complete API documentation.

## 🔐 Authentication

JWT tokens are required for protected routes. Include in headers:
```
Authorization: Bearer <token>
```

## 🗄️ Database

MongoDB connection is configured in `config/database.js`. Set `MONGODB_URI` in `.env`.

## 📦 Models

- **User** - User accounts and authentication
- **Venue** - Event venues and locations
- **Booking** - User bookings and reservations

## 🛠️ Middleware

- **auth.js** - JWT authentication verification
- **upload.js** - File upload handling with Multer

## 📝 Environment Variables

See `.env.example` for required variables.

## Email and SMS notifications

Account welcome emails and booking, catering order, and payment notifications
use the registered email address and phone number. Email requires
`EMAIL_USER`, `EMAIL_PASS`, and `EMAIL_FROM`. SMS delivery uses Twilio and
requires `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_PHONE_NUMBER`
in the backend `.env` file. Restart the backend after configuring these
values. SMS delivery cannot work until valid Twilio credentials and a sender
number are configured.

