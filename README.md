# CipherSQLStudio

A browser-based SQL learning platform with real-time execution and AI-powered hints.

## Features
- **Assignment Listing**: Browse SQL challenges by difficulty.
- **Interactive Workspace**: Monaco Editor for writing SQL.
- **Real-time Execution**: Run queries against a PostgreSQL sandbox.
- **AI Hints**: Get intelligent hints via Google Gemini API (without revealing full solutions).
- **Responsive Design**: Mobile-first UI using Vanilla SCSS.

## Tech Stack
- **Frontend**: React (Vite), SCSS, Monaco Editor.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Metadata), PostgreSQL (Sandbox).
- **AI**: Google Gemini.

## Setup Instructions

### Prerequisites
- Node.js installed.
- PostgreSQL database running.
- MongoDB Atlas URI or local instance.

### 1. Environment Variables
Create a `.env` file in the `server` directory:
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_connection_string
PG_USER=your_postgres_user
PG_PASSWORD=your_postgres_password
PG_HOST=localhost
PG_DATABASE=postgres
PG_PORT=5432
GEMINI_API_KEY=your_gemini_api_key
\`\`\`

### 2. Install Dependencies
**Server:**
\`\`\`bash
cd server
npm install
\`\`\`

**Client:**
\`\`\`bash
cd client
npm install
\`\`\`

### 3. Seed Database
Populate the initial assignments:
\`\`\`bash
cd server
node seed.js
\`\`\`
*Note: Ensure databases are running before seeding.*

### 4. Run Application
**Server:**
\`\`\`bash
cd server
npm run dev
\`\`\`

**Client:**
\`\`\`bash
cd client
npm run dev
\`\`\`

## Data Flow Diagram

\`\`\`mermaid
sequenceDiagram
    participant User
    participant Frontend (React)
    participant Backend (Express)
    participant DB_Mongo (Assignments)
    participant DB_Postgres (Sandbox)
    participant LLM (Gemini)

    User->>Frontend: Clicks "Execute Query"
    Frontend->>Backend: POST /api/run { query }
    Backend->>Backend: Sanitize Query (Block DROP/DELETE)
    Backend->>DB_Postgres: Execute SELECT ...
    DB_Postgres-->>Backend: Return Rows
    Backend-->>Frontend: Return JSON Results
    Frontend-->>User: Display Table

    User->>Frontend: Clicks "Get Hint"
    Frontend->>Backend: POST /api/hint { query, assignmentId }
    Backend->>DB_Mongo: Fetch Assignment Context
    Backend->>LLM: Generate Hint(Question, Schema, UserQuery)
    LLM-->>Backend: Hint Text
    Backend-->>Frontend: Return Hint
    Frontend-->>User: Display Hint
\`\`\`

## Folder Structure
- \`client/\`: Frontend React app.
- \`server/\`: Backend API.
  - \`config/\`: DB connections.
  - \`models/\`: Mongoose schemas.
  - \`routes/\`: API endpoints.
  - \`services/\`: Biz logic (Query Execution, LLM).
