# QuizCore

A REST API for managing educational assessments, classes, quizzes and student evaluations.

## Features

- JWT authentication and role-based access control.
- Class creation and learner invitations.
- Quiz creation and publication.
- Multiple-choice and open-ended questions.
- Automatic and manual grading.
- Assessment results and score tracking.

## Tech Stack

- **Backend:** NestJS, TypeScript, Node.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT
- **Validation:** Class Validator
- **Documentation:** Swagger
- **Testing:** Jest

## Architecture

Controllers → Services → Repositories → Models → MongoDB

## Installation

```bash
git clone https://github.com/AAYOUBhou44a/QuizCore.git
cd QuizCore/quizcore
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27019/quizcore
```

Start the application:

```bash
npm run start:dev
```

API documentation: `http://localhost:3000/api-docs`

---

**Status:** In development.