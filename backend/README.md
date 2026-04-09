# Employee Management System - Backend

GraphQL API backend for the Employee Management System built with Express, Apollo Server, and MongoDB.

## Features

- **Authentication**: User signup and login with JWT tokens
- **Employee Management**: Full CRUD operations for employees
- **Search**: Search employees by department or position
- **Database**: MongoDB with Mongoose ODM
- **API**: GraphQL API with Apollo Server
- **Security**: JWT token-based authentication
- **Error Handling**: Comprehensive error messages

## Prerequisites

- Node.js 14+
- MongoDB (local or connection string)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_super_secret_key_change_in_production
NODE_ENV=development
```

## Running the Server

### Development Mode (with hot reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start at `http://localhost:4000`

GraphQL Playground available at: `http://localhost:4000/graphql`

## API Endpoints

### Mutations

#### Signup
```graphql
mutation {
  signup(
    username: "john_doe"
    email: "john@example.com"
    password: "password123"
  ) {
    token
    user {
      id
      username
      email
    }
  }
}
```

#### Login
```graphql
mutation {
  login(
    email: "john@example.com"
    password: "password123"
  ) {
    token
    user {
      id
      username
      email
    }
  }
}
```

#### Add Employee
```graphql
mutation {
  addEmployee(
    firstName: "John"
    lastName: "Doe"
    email: "john@company.com"
    gender: "Male"
    salary: 75000
    department: "Engineering"
    position: "Software Engineer"
    profilePicture: "url_to_image"
  ) {
    id
    firstName
    lastName
    email
    department
    position
  }
}
```

#### Update Employee
```graphql
mutation {
  updateEmployee(
    id: "employee_id"
    salary: 80000
    position: "Senior Engineer"
  ) {
    id
    firstName
    lastName
    salary
    position
    updatedAt
  }
}
```

#### Delete Employee
```graphql
mutation {
  deleteEmployee(id: "employee_id")
}
```

### Queries

#### Get All Employees
```graphql
query {
  getAllEmployees {
    id
    firstName
    lastName
    email
    department
    position
    salary
  }
}
```

#### Get Employee by ID
```graphql
query {
  getEmployeeById(id: "employee_id") {
    id
    firstName
    lastName
    email
    gender
    salary
    department
    position
    profilePicture
    createdAt
  }
}
```

#### Search Employees
```graphql
query {
  searchEmployees(department: "Engineering") {
    id
    firstName
    lastName
    department
    position
  }
}
```

## Database Models

### User Model
- `username` (String, unique)
- `email` (String, unique)
- `password` (String, hashed with bcrypt)
- `createdAt` (Date)

### Employee Model
- `firstName` (String)
- `lastName` (String)
- `email` (String, unique)
- `gender` (String: Male/Female/Other)
- `salary` (Number)
- `department` (String)
- `position` (String)
- `profilePicture` (String, optional)
- `createdAt` (Date)
- `updatedAt` (Date)

## Authentication

The backend uses JWT (JSON Web Token) for authentication:

1. After signup/login, receive a token
2. Include token in request headers: `Authorization: Bearer <token>`
3. Token expires in 7 days

## CORS

CORS is enabled for all origins. Update in production to specific domains in `server.js`:
```javascript
app.use(cors({
  origin: 'http://localhost:4200', // Your frontend URL
  credentials: true
}));
```

## Deployment

### Before Deployment

1. Update `.env` with production values:
   - Use strong `JWT_SECRET`
   - Use production MongoDB connection string
   - Set `NODE_ENV=production`

2. Install production dependencies:
```bash
npm install --only=production
```

### Deploy to Heroku

1. Create `Procfile`:
```
web: node server.js
```

2. Deploy:
```bash
heroku create
heroku config:set MONGODB_URI=<your_production_db>
heroku config:set JWT_SECRET=<strong_secret>
git push heroku main
```

### Deploy to AWS, Azure, or DigitalOcean

Use similar environment configuration as above. Ensure MongoDB access is configured for your hosting provider.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`

### Token Expired
- Re-login to get a new token
- Token validity is set to 7 days

### Port Already in Use
- Change PORT in `.env` or use: `PORT=5000 npm start`

## Support

For issues or questions, check the main README in the project root directory.
