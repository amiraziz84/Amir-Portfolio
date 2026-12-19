# Amir Portfolio

## Run locally

1. Install dependencies in `backend` and `frintend` with `npm install`.
2. Configure `backend/.env` with a working `MONGODB_URI` and make sure MongoDB is running.
3. From the project root, run `npm run dev`.

This starts the API on port 5000 and the frontend on port 5173. Stop both with Ctrl+C.
If the portfolio has not been seeded yet, run `npm run seed` from `backend` before opening the site.

## Deploy

Deploy the frontend to Vercel and the API to Railway. Store production credentials in the hosting providers' environment-variable settings, not in source files.

### Railway API

1. Create a Railway service from this GitHub repository and set its root directory to `/backend`.
2. Set `MONGODB_URI` to a production MongoDB connection string (for example, from MongoDB Atlas).
3. Set `FRONTEND_URL` to the deployed Vercel origin, such as `https://your-project.vercel.app`.
4. Generate a public domain for the service. Railway uses the `start` script and `/api/health` health check.

### Vercel frontend

1. Import the same GitHub repository into Vercel and set the root directory to `frintend`.
2. Set `VITE_API_URL` to the Railway service URL followed by `/api`, for example `https://your-api.up.railway.app/api`.
3. Deploy or redeploy after setting the environment variable.

The Vercel rewrite keeps direct visits and refreshes on routes such as `/contact` working. In MongoDB Atlas, allow the Railway service to connect and use a strong database user password.
