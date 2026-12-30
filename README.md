# School Management System

Pyramid School is a school management portal for students, teachers, and administrators. Students can check their marks and assignments, teachers can manage their classes, and administrators can look after school records.

The frontend uses React, Vite, and Tailwind CSS. The backend is built with Express and MongoDB.

## Features

- **Students** — View attendance, exam marks, progress reports, assignments, class notes, and notifications. Play Tic Tac Toe, Rock Paper Scissors, Memory Match, and Math Challenge.
- **Teachers** — Record attendance and marks, publish assignments, review submissions, upload notes, and view assigned classes.
- **Administrators** — Manage students and teachers, assign teachers to classes and subjects, review marks, and send notifications.
- **Shared tools** — Responsive layouts, light and dark themes, PDF progress reports, and Cloudinary file uploads.

## Application previews

### School portal

The landing page gives a quick introduction to the portal and the three workspaces. Visitors can sign in or go to registration from here.

![School portal landing page](docs/images/welcome.jpg)

### Sign in

Users sign in with their school account to open their workspace. There are also links to reset a password or create an account.

![School portal sign-in page](docs/images/login.jpg)

### Math Challenge

Math Challenge gives students 30 seconds to answer as many questions as they can. The screen shows their attempts, correct answers, and wrong answers as they play.

![Math Challenge in dark mode](docs/images/math-challenge.png)

### Student profile

Students can check their attendance, see how many assignments they have submitted, and follow their marks across exams. They can also download a PDF report card.

![Student profile showing attendance, submissions, and marks analysis](docs/images/student-profile.png)

### Role workspaces

| Workspace | Main activities |
| --- | --- |
| Student | Review marks and attendance, open class notes, submit assignments, read notifications, and play learning games. |
| Teacher | Manage assigned classes, record attendance and exam marks, publish notes and assignments, and review submissions. |
| Administrator | Manage school records, allocate teachers to classes and subjects, review academic information, and send notifications. |

### How the workspaces connect

1. An administrator assigns teachers to classes and subjects.
2. Teachers publish notes and assignments for their classes, record attendance, and enter exam marks.
3. Students open their class materials, submit assignments, and review their results and progress reports.
4. Notifications bring school updates and new classroom activity into the portal.

The frontend sends requests to the Express API. The API handles school records in MongoDB and uploads files to Cloudinary. The backend also generates the PDF progress reports.

## System architecture

![Architecture diagram showing school users, React frontend, Express API, MongoDB, Cloudinary, and PDFKit](docs/images/architecture.svg)

The frontend is hosted on Vercel and the API runs on Render. The backend uses Mongoose to work with MongoDB and PDFKit to create report cards.

## API overview

The API groups related operations under `/api`.

| Route | Purpose |
| --- | --- |
| `/api/auth` | Account registration, sign in, and password recovery |
| `/api/student` | Student dashboard and profile data |
| `/api/teacher` | Teacher classes and classroom workflows |
| `/api/admin` | School administration and teacher allocation |
| `/api/attendance` | Attendance records and summaries |
| `/api/marks` | Exam marks and analysis |
| `/api/assignments` | Assignment management |
| `/api/submissions` | Student assignment submissions |
| `/api/notes` | Class notes |
| `/api/notifications` | School and classroom notifications |
| `/api/report-card` | PDF progress reports |

## Security

The application uses account sign in and role based access for student, teacher, and administrator workflows. Keep database credentials, the JWT secret, and Cloudinary credentials in backend environment settings.

## Project structure

```text
SMS/
├── frontend/              React application
│   └── src/
│       ├── api/           API client
│       ├── components/    Shared components and layout
│       ├── context/       Authentication state
│       └── pages/         Role specific pages
├── backend/               Express API
│   ├── controllers/       Request handlers
│   ├── models/            MongoDB schemas
│   ├── routes/            API routes
│   ├── middlewares/       Request and upload handling
│   └── utils/             Shared utilities
└── docker-compose.yml     Docker services
```

## Local setup

Use Node.js 22.12 or newer, npm, and a MongoDB database. Cloudinary is needed for new file uploads.

### 1. Install dependencies

From the project root, run the following commands in separate terminals or return to the root between steps.

```bash
cd backend
npm ci
```

```bash
cd frontend
npm ci
```

### 2. Configure the backend

Create `backend/.env` with your own values.

```dotenv
PORT=1000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Keep actual credentials in your local environment file or deployment environment settings. Do not commit them to Git.

### 3. Start the application

From the project root, start the backend.

```bash
cd backend
npm run dev
```

In another terminal, start the frontend.

```bash
cd frontend
npm run dev
```

Open the Vite address printed in the terminal, usually `http://localhost:5173`. The backend defaults to port `1000`. Vite forwards local API requests to that port.

## Docker

With Docker installed and `backend/.env` configured, run from the project root.

```bash
docker compose up --build
```

The frontend is available at `http://localhost` and the backend at `http://localhost:1000`.

## Deployment

The live frontend is hosted on Vercel, and the backend runs on Render.

| Service | Link |
| --- | --- |
| Live application | [School Management System](https://sms27.vercel.app) |
| Backend | [Render API](https://sms-iw3c.onrender.com) |

- **Render** — Set the backend environment variables in the service settings. Use `npm ci` as the build command and `npm start` as the start command, with `backend` as the root directory.
- **Vercel** — Set `frontend` as the project root and build with `npm run build`. The output directory is `dist`.
- Set `VITE_API_URL` in the frontend deployment to the backend URL, for example `https://your-backend.onrender.com`.

## Useful commands

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend` | `npm run dev` | Start Vite |
| `frontend` | `npm run build` | Build the production frontend |
| `backend` | `npm run dev` | Start the backend with Nodemon |
| `backend` | `npm start` | Start the backend |

## File storage

New notes, assignments, submissions, and profile photos go to Cloudinary. MongoDB stores the file URLs alongside the corresponding records. Older local links still work as long as the files are available on the backend.

## Author

**Nammika Parthiv**
