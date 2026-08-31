# InterPrep

<p align="center"><strong>AI-powered interview preparation tailored to your resume and target job.</strong></p>

<p align="center">InterPrep analyzes your resume, self-description, and job description to generate a personalized interview preparation report with technical questions, behavioral questions, skill gaps, a preparation roadmap, and an ATS-friendly resume.</p>

<p align="center">
<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black">
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white">
<img src="https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white">
<img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white">
<img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white">
<img src="https://img.shields.io/badge/Gemini-AI-4285F4?style=for-the-badge&logo=google">
</p>

---

## Overview

InterPrep is a full-stack AI interview preparation platform designed to turn a candidate's existing experience into a focused interview strategy.

Users provide their resume, a self-description, and a target job description. Google Gemini then generates a structured interview report containing a role match score, technical questions, behavioral questions, skill gaps, and a day-by-day preparation plan. The application can also generate an ATS-friendly resume PDF tailored to the selected role.

## Features

### Authentication
- User registration and login
- Password hashing with bcryptjs
- JWT-based authentication
- HTTP cookie-based sessions
- Protected routes
- Logout with token blacklist support

### AI Interview Reports
- Resume and job-description analysis
- Match score from 0–100
- Role-specific technical questions
- Behavioral questions
- Interview intention and model answer for each question
- Skill-gap identification with severity
- Multi-day preparation roadmap
- Structured JSON output validated with Zod

### Resume Tools
- PDF resume upload
- Resume text extraction
- AI-generated ATS-friendly resume content
- HTML-to-A4-PDF conversion using Puppeteer

### Reports
- View previously generated interview reports
- Open an individual report
- Review match scores
- Review technical and behavioral questions
- Identify skill gaps
- Follow the generated preparation roadmap

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, React Router, Vite, Axios, Sass |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI | Google Gemini via `@google/genai` |
| Authentication | JWT, bcryptjs, cookies |
| File Handling | Multer, pdf-parse |
| PDF Generation | Puppeteer |
| Validation | Zod, zod-to-json-schema |

## Architecture

```text
                         ┌─────────────────────┐
                         │      React UI       │
                         │      + Vite         │
                         └──────────┬──────────┘
                                    │
                                    │ Axios / HTTP
                                    ▼
                         ┌─────────────────────┐
                         │    Express API      │
                         │      Node.js        │
                         └──────────┬──────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              ▼                     ▼                     ▼
       ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
       │     Auth     │      │  Interview   │      │ File Upload  │
       │  JWT/Cookie  │      │   Reports    │      │    + PDF     │
       └──────┬───────┘      └──────┬───────┘      └──────┬───────┘
              │                     │                     │
              ▼                     ▼                     ▼
       ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
       │   MongoDB    │      │ Gemini AI    │      │  pdf-parse   │
       └──────────────┘      └──────┬───────┘      └──────┬───────┘
                                    │                     │
                                    └──────────┬──────────┘
                                               ▼
                                      Structured AI Report
                                               │
                                               ▼
                                         Zod Validation
                                               │
                                               ▼
                                            MongoDB
```

## Application Flow

### Generate an Interview Report

```text
Resume PDF
    +
Self Description
    +
Job Description
       │
       ▼
   Express API
       │
       ▼
 PDF text extraction
       │
       ▼
   Gemini AI
       │
       ▼
Structured JSON
       │
       ▼
  Zod validation
       │
       ▼
 MongoDB
       │
       ▼
 Interview Report
```

### Generate a Tailored Resume

```text
Existing Resume
      +
Self Description
      +
Job Description
      │
      ▼
    Gemini
      │
      ▼
ATS-friendly HTML
      │
      ▼
   Puppeteer
      │
      ▼
    A4 PDF
```

## Project Structure

```text
inter-prep/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   └── file.middleware.js
│   │   ├── models/
│   │   │   ├── blacklist.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── user.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js
│   │   └── app.js
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   ├── style/
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   ├── main.jsx
│   │   └── style.scss
│   ├── public/
│   └── package.json
│
└── README.md
```

## API Routes

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Get current user |

### Interview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/interview/` | Generate an interview report |
| GET | `/api/interview/` | Get the logged-in user's reports |
| GET | `/api/interview/report/:interviewId` | Get one interview report |
| POST | `/api/interview/resume/pdf/:interviewReportId` | Generate a tailored resume PDF |

The interview generation endpoint accepts the resume as a multipart upload using the `resume` field.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB / MongoDB Atlas
- Google Gemini API key

### Clone

```bash
git clone https://github.com/aroaannn/inter-prep.git
cd inter-prep
```

### Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

The Vite development server normally runs on `http://localhost:5173`.

## Production Build

```bash
cd Frontend
npm run build
```

For production deployment, configure the backend environment variables on your hosting platform and update the backend CORS configuration with the deployed frontend URL.

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `GOOGLE_GENAI_API_KEY` | Google Gemini API key |

> Never commit `.env` files or API keys to GitHub.

## Structured AI Output

The interview service requests structured JSON from Gemini and validates it with Zod:

```json
{
  "title": "Software Engineer",
  "matchScore": 82,
  "technicalQuestions": [
    {
      "question": "Example technical question",
      "intention": "What the interviewer is evaluating",
      "answer": "Model answer"
    }
  ],
  "behavioralQuestions": [
    {
      "question": "Example behavioral question",
      "intention": "What the interviewer is evaluating",
      "answer": "Model answer"
    }
  ],
  "skillGaps": [
    {
      "skill": "System Design",
      "severity": "medium"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "Core fundamentals",
      "tasks": [
        "Review key concepts",
        "Practice interview questions"
      ]
    }
  ]
}
```

This structured approach keeps AI-generated data predictable for the frontend and database layer.

## Security

- Passwords are hashed before storage
- JWTs are used for authenticated sessions
- Protected routes require authentication
- Logged-out tokens can be blacklisted
- User reports are scoped to the authenticated user
- Secrets are kept in environment variables

## Frontend Structure

The frontend follows a feature-based architecture:

```text
features/
├── auth/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   └── auth.context.jsx
│
└── interview/
    ├── hooks/
    ├── pages/
    ├── services/
    ├── style/
    └── interview.context.jsx
```

The application includes authentication pages and protected interview pages for the dashboard, interview report, and report history.

## Future Improvements

- Real-time mock interviews with AI feedback
- Voice-based interview practice
- Interview performance analytics
- Report search and filtering
- Resume version management
- Streaming AI responses
- Automated tests and CI/CD
- Additional document formats
- More granular role-specific interview modes

## Contributing

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add your feature"
git push origin feature/your-feature
```

Then open a pull request.

## Author

**Aroan Victor**

GitHub: https://github.com/aroaannn

---

<p align="center"><strong>Built to make interview preparation more personalized, structured, and practical.</strong></p>
