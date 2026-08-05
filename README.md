# AI-Interview-Prep

A full-stack AI-powered interview preparation application.

This project includes:
- `Backend/` - Node.js + Express API with user authentication, interview report generation, and resume PDF generation.
- `Frontend/` - React + Vite app for login/register, submitting job/resume details, viewing AI interview reports, and downloading resumes.

## Project Overview

AI-Interview-Prep helps users prepare for technical interviews by generating:
- Personalized technical and behavioral interview questions
- Match score for a job description
- Skill gap summary
- Day-by-day preparation plan
- Downloadable resume PDF tailored to the job description

The backend uses Google Gemini AI via `@google/genai` and Puppeteer to generate structured interview reports and convert resume HTML to PDF.

## Technology Stack

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- Google Gemini AI (`@google/genai`)
- Puppeteer
- Multer for file upload handling
- JWT for authentication
- Zod for schema and response validation

### Frontend
- React
- Vite
- React Router DOM
- Axios
- Sass

## Folder Structure

```
AI-Interview-Prep/
  Backend/
    package.json
    server.js
    src/
      app.js
      config/database.js
      controllers/
        auth.controller.js
        ai.controller.js
        interview.controller.js
      models/
        user.model.js
        interview.model.js
        blacklist.model.js
      routes/
        auth.routes.js
        ai.routes.js
        interview.routes.js
    middlewares/
      auth.middleware.js
      file.middleware.js

  Frontend/
    package.json
    vite.config.js
    src/
      App.jsx
      app.routes.jsx
      index.css
      main.jsx
      features/
        auth/
          auth.context.jsx
          hooks/useAuth.js
          pages/AuthPage.jsx
          pages/Home.jsx
          services/auth.api.js
        Interview/
          interview.context.jsx
          hook/useInterview.jsx
          pages/Home.jsx
          pages/Interview.jsx
          services/interview.api.js
```

## Environment Variables

Create a `.env` file inside `Backend/` with the following variables:

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
```

> The frontend does not currently require its own environment variables as it communicates with `http://localhost:3000`.

## Backend Setup

### 1. Install dependencies

Open a terminal in `Backend/` and run:

```bash
cd Backend
npm install
```

### 2. Configure environment

Create `Backend/.env` with the required values shown above.

### 3. Start the backend server

```bash
npm start
```

The backend listens on `http://localhost:3000`.

## Frontend Setup

### 1. Install dependencies

Open a terminal in `Frontend/` and run:

```bash
cd Frontend
npm install
```

### 2. Start the frontend app

```bash
npm run dev
```

The frontend will typically run at `http://localhost:5173`.

## How the Backend Works

### `Backend/server.js`
- Loads environment variables with `dotenv`
- Connects to MongoDB
- Starts the Express server on port `3000`

### `Backend/src/app.js`
- Configures middleware:
  - `express.json()` for JSON body parsing
  - `cookie-parser()` for cookie handling
  - `cors()` to allow the frontend at `http://localhost:5173`
- Mounts routes under `/api/auth`, `/api/ai`, and `/api/interview`

### Authentication Flow
- `POST /api/auth/register` to register a new user
- `POST /api/auth/login` to login and receive a JWT cookie
- `GET /api/auth/logout` to logout and blacklist the token
- `GET /api/auth/get-me` to fetch currently logged-in user details

### Interview Report Flow
- `POST /api/interview/` with `jobDescription`, `selfDescription`, and optional `resume` file
- The server extracts text from PDF resumes and sends data to the AI service
- Generated reports are saved in MongoDB

### Resume PDF Flow
- `GET /api/interview/resume/pdf/:interviewReportId` generates a downloadable resume PDF from AI-generated HTML

### AI Endpoints
- `POST /api/ai/interview-report` for raw interview report generation
- `POST /api/ai/resume-pdf` for resume HTML → PDF generation

## How the Frontend Works

### Main app
- `Frontend/src/App.jsx` wraps the app with `AuthProvider`
- `Frontend/src/app.routes.jsx` defines public and protected routes

### Authentication
- `AuthProvider` checks current user at startup via `/api/auth/get-me`
- `useAuth` handles login and registration using `auth.api.js`
- Protected routes block access unless user is authenticated

### Interview pages
- `Frontend/src/features/Interview/pages/Home.jsx` collects job description, self description, and resume upload
- `useInterview` handles API calls for generation, fetching reports, and downloading PDF resumes
- `Frontend/src/features/Interview/pages/Interview.jsx` shows the generated report with:
  - Technical questions
  - Behavioral questions
  - Preparation roadmap
  - Match score
  - Skill gaps

## Running the App Step by Step

1. Start MongoDB and ensure `MONGO_URL` points to the database.
2. In `Backend/`, install packages and run the server.
3. In `Frontend/`, install packages and run the Vite development server.
4. Open the frontend in the browser and register a new account.
5. Login and provide a job description plus resume or self-description.
6. Generate the AI interview report and view the interview plan.
7. Download the PDF resume from the interview report page.

## Notes

- The backend expects the frontend to run at `http://localhost:5173`.
- Uploaded resumes are processed in memory and are not stored as files on disk.
- Blacklisted JWT tokens are stored in MongoDB to prevent reuse after logout.
- Generated AI content uses Google Gemini via `@google/genai`.

## Suggested Improvements

If you want to extend this project, consider:
- Adding test coverage for backend and frontend
- Supporting `.docx` resume parsing in the backend
- Adding more detailed frontend form validation
- Securing the app for production (HTTPS, stronger CORS rules, rate limiting)
- Adding a persistence layer for uploaded resume files

---

Feel free to update this README as the app grows or if you add configuration and deployment details.
