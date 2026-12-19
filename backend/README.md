# Portfolio API

## Local setup

1. Install dependencies with `npm install`.
2. Create `.env` from `.env.example` and set `MONGODB_URI` to your MongoDB connection string.
3. Run `npm run seed` to insert or update the portfolio content.
4. Run `npm run dev` to start the API on port 5000.

The public portfolio endpoint is `GET /api/portfolio`. The contact form submits to `POST /api/contact`; valid messages are stored in MongoDB. Configure `FRONTEND_URL` (or `CLIENT_URL`) with the frontend origin when deploying.
