# CivicPulse AI

**Problem statement:** Community Hero - Hyperlocal Problem Solver

**Pitch:** CivicPulse AI turns citizen reports into verified, prioritized, and trackable civic action using image AI, community trust, and live accountability dashboards.

## What It Does

CivicPulse AI is an AI-powered civic-tech command center for reporting and resolving hyperlocal issues such as potholes, water leakage, garbage overflow, broken streetlights, blocked drains, and damaged roads.

Core demo flow:

1. Citizen reports an issue with an image, description, and location.
2. Gemini analyzes the report and returns structured civic intelligence.
3. CivicPulse checks for nearby unresolved duplicates.
4. The issue appears on the live map and public timeline.
5. Community members verify, reject, or mark it fixed.
6. The Civic Trust Score updates from AI confidence, community signals, reporter credibility, and merged evidence.
7. Admin prioritizes, assigns, generates a department note, and marks resolved.
8. Impact analytics update across category, status, area, and department workload.

## Features

- Premium SaaS-style landing page
- Citizen report flow with image upload preview
- Gemini-powered issue analysis with mock fallback
- Duplicate detection by category, radius, and unresolved status
- Live Leaflet + OpenStreetMap civic issue map
- Community verification board
- Civic Trust Score calculation
- Admin priority queue and status management
- AI-generated department notes
- Public issue timeline
- Recharts impact dashboard
- Demo City Mode with 40+ realistic reports
- MongoDB/Mongoose-ready data layer with in-memory fallback
- Dockerfile and Google Cloud Run deployment notes

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- MongoDB/Mongoose
- Gemini API from Google AI Studio
- Leaflet + OpenStreetMap
- Recharts
- Google Cloud Run compatible Docker deployment

## Demo Credentials

Authentication is intentionally lightweight for hackathon speed:

- Continue as Citizen: `citizen@demo.local`
- Continue as Admin: `admin@demo.local`

The header includes role entry points for the demo. Full session-backed auth can be added with NextAuth later.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

```bash
GEMINI_API_KEY=
MONGODB_URI=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
IMAGE_STORAGE_KEY=
```

If `GEMINI_API_KEY` is missing, the app uses realistic mock AI analysis and note generation.

If `MONGODB_URI` is missing, the app uses an in-memory data store so the demo still works locally.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Use **Load Demo City Data** to seed 40+ realistic reports for the map, dashboards, priority queue, and analytics.

## Google Cloud Run Deployment

Build and deploy with Cloud Run:

```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/civicpulse-ai
gcloud run deploy civicpulse-ai \
  --image gcr.io/PROJECT_ID/civicpulse-ai \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=YOUR_KEY,MONGODB_URI=YOUR_MONGO_URI,NEXTAUTH_SECRET=YOUR_SECRET,NEXTAUTH_URL=YOUR_URL
```

The included `Dockerfile` exposes port `8080`, which is compatible with Cloud Run.

## Screenshots

Add screenshots here during the final hackathon submission:

- Landing page
- Citizen report AI analysis
- Duplicate detection
- Live civic map
- Community verification
- Admin dashboard
- Impact analytics

## Future Scope

- Real mobile geolocation and camera capture
- Cloud Storage backed image/video uploads
- Full NextAuth role sessions
- SMS/WhatsApp citizen notifications
- Municipal department SLA workflows
- Heatmap clustering and ward-level analytics
- Reporter credibility history and anti-spam scoring
