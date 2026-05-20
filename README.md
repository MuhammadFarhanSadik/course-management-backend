# Course Management Backend

A backend API for managing courses and user authentication using Node.js, Express, MongoDB, and JWT.

## Features

- User Registration
- User Login Authentication
- JWT Authentication
- Create Courses
- Get All Courses
- Update Courses
- Delete Courses
- Protected Routes

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- nodemon

## Installation

Clone the repository:

```bash
git clone https://github.com/MuhammadFarhanSadik/course-management-backend.git
```

Go to the project folder:

```bash
cd course-management-backend
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

## Run the Project

```bash
npm run dev
```

## API Routes

### Auth Routes

| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

### Course Routes

| Method | Route | Description |
|---|---|---|
| GET | /api/courses | Get All Courses |
| POST | /api/courses | Create Course |
| PUT | /api/courses/:id | Update Course |
| DELETE | /api/courses/:id | Delete Course |

## Author

Muhammad Farhan Sadik

GitHub: https://github.com/MuhammadFarhanSadik