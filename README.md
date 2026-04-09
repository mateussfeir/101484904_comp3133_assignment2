# Employee Management System - Full Stack

A complete full-stack Employee Management System built with modern technologies.

## Tech Stack

**Backend:**
- Node.js + Express
- GraphQL (Apollo Server)
- MongoDB + Mongoose
- JWT Authentication
- CORS enabled

**Frontend:**
- Angular 15
- Apollo Angular (GraphQL Client)
- Angular Material (UI)
- Reactive Forms
- TypeScript

## Project Structure

```
Assignment2/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Employee.js
│   ├── graphql/
│   │   ├── schema.js
│   │   └── resolvers.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── navbar/
│   │   │   │   ├── login/
│   │   │   │   ├── signup/
│   │   │   │   ├── employee-list/
│   │   │   │   ├── add-employee/
│   │   │   │   ├── employee-details/
│   │   │   │   └── update-employee/
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── employee.service.ts
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── pipes/
│   │   │   │   └── full-name.pipe.ts
│   │   │   ├── models/
│   │   │   ├── graphql/
│   │   │   ├── app.module.ts
│   │   │   └── app-routing.module.ts
│   │   ├── environments/
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.scss
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
└── README.md (this file)
```

## Prerequisites

- Node.js 14+ and npm
- MongoDB running locally
- Angular CLI 15+

## Quick Start

### 1. Setup Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The backend will start at `http://localhost:4000`

### 2. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The frontend will start at `http://localhost:4200`

### 3. First Time User

1. Go to http://localhost:4200
2. Click "Sign up here" link
3. Create an account (e.g., username: test, email: test@example.com, password: password123)
4. After signup, you'll be automatically logged in and redirected to Employee List
5. Add some employees and test the system!

## Features

### Authentication
✅ User signup with validation
✅ User login with JWT
✅ Password hashing with bcryptjs
✅ Token stored in localStorage
✅ Auto logout on token expiry
✅ Protected routes with auth guard

### Employee Management
✅ Add new employee
✅ View all employees in table
✅ View employee details
✅ Update employee information
✅ Delete employee
✅ Search by department
✅ Search by position
✅ Profile picture support

### UI/UX
✅ Angular Material components
✅ Responsive design
✅ Form validation with error messages
✅ Loading states
✅ Success/error notifications
✅ Professional color scheme
✅ Sticky navbar
✅ Beautiful gradient backgrounds

### Technologies
✅ GraphQL API
✅ Apollo Angular client
✅ Reactive Forms
✅ Custom pipe (FullName)
✅ Route guards
✅ HTTP interceptors
✅ Services architecture

## API Endpoints

### GraphQL Endpoint
`POST http://localhost:4000/graphql`

### Health Check
`GET http://localhost:4000/health`

## Available Commands

### Backend

```bash
# Install dependencies
npm install

# Development mode (with hot reload)
npm run dev

# Production mode
npm start
```

### Frontend

```bash
# Install dependencies
npm install

# Development mode
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
ng lint
```

## Environment Configuration

### Backend (.env)

```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### Frontend (environment.ts for development)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4000/graphql'
};
```

## GraphQL Example Queries

### Signup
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

### Add Employee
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
    profilePicture: "https://example.com/photo.jpg"
  ) {
    id
    firstName
    lastName
    email
  }
}
```

### Get All Employees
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

### Search Employees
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

## Deployment Guide

### Backend Deployment

#### Option 1: Heroku
```bash
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=<atlas_connection_string>
heroku config:set JWT_SECRET=<strong_secret>
git push heroku main
```

#### Option 2: Azure App Service
```bash
# Create app service and deploy
az webapp create --resource-group mygroup --plan myplan --name myapp --runtime "NODE|16"
az webapp deployment source config-zip --resource-group mygroup --name myapp --src deployment.zip
```

### Frontend Deployment

#### Option 1: Firebase Hosting
```bash
cd frontend
npm run build -- --configuration production
firebase init hosting
firebase deploy
```

#### Option 2: Netlify
```bash
cd frontend
npm run build
# Drag dist/employee-management folder to Netlify dashboard
```

#### Option 3: GitHub Pages
```bash
cd frontend
npm run build -- --base-href="/Assignment2/" --configuration production
# Deploy dist folder to gh-pages branch
```

## Database Setup

### MongoDB Local Setup
```bash
# Start MongoDB service
mongod

# Create database (automatic on first insert)
# Collections created:
# - users (for authentication)
# - employees (for employee data)
```

### MongoDB Atlas Cloud Setup
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Add to backend `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_management
   ```

## Troubleshooting

### Backend Won't Start
- Check if port 4000 is available
- Ensure MongoDB is running
- Check `.env` configuration

### Frontend Won't Connect to Backend
- Ensure backend is running on port 4000
- Check `apiUrl` in `environment.ts`
- Check browser console for CORS errors

### Login Not Working
- Verify user exists in MongoDB
- Check JWT_SECRET in `.env`
- Clear browser localStorage and try again

### Images Not Loading
- Use absolute URLs for image links
- Check image URL format in employee form

## Git Workflow

```bash
# Initialize git (if needed)
git init

# Add all files
git add .

# Commit
git commit -m "Initial full-stack setup"

# Push to repository
git push -u origin main
```

## Key Components Explained

### NavbarComponent
- Displays app title
- Shows authenticated user links
- Logout functionality

### LoginComponent
- Email and password validation
- JWT token handling
- Stores token in localStorage

### EmployeeListComponent
- Displays all employees in table
- Real-time search functionality
- Edit, View, Delete actions
- Profile picture display

### AddEmployeeComponent
- Form for adding new employee
- Client-side validation
- GraphQL mutation integration

### EmployeeDetailsComponent
- Full employee information
- Profile picture display
- Edit and Delete buttons

### UpdateEmployeeComponent
- Pre-filled form with employee data
- Update functionality
- Field validation

## Services

### AuthService
- Handles user authentication
- Manages JWT tokens
- Stores user info locally

### EmployeeService
- Fetches employees from backend
- Handles employee CRUD operations
- Uses GraphQL queries and mutations

## Testing

### Backend Testing
```bash
# Test GraphQL endpoint
# Use GraphQL Playground at http://localhost:4000/graphql
```

### Frontend Testing
```bash
# Run unit tests
npm test

# Run e2e tests
ng e2e
```

## Performance Tips

1. **Backend**: Use MongoDB indexing on frequently searched fields
2. **Frontend**: Lazy load modules for better initial load time
3. **Both**: Implement pagination for large datasets
4. **GraphQL**: Use query fragments to avoid code duplication

## Security Considerations

1. **Passwords**: Use bcryptjs for password hashing ✅
2. **JWT**: Use strong secret key in production
3. **CORS**: Whitelist specific origins in production
4. **Validation**: Validate input on both client and server
5. **HTTPS**: Use HTTPS in production
6. **Sensitive Data**: Never expose JW secrets in frontend code

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push branch: `git push origin feature/your-feature`
4. Create pull request

## License

This project is licensed under the MIT License.

## Support

For detailed setup and troubleshooting:
- Backend: See `backend/README.md`
- Frontend: See `frontend/README.md`

## Summary

This full-stack application demonstrates:
- ✅ Node.js + Express backend
- ✅ GraphQL API design
- ✅ MongoDB database integration
- ✅ JWT authentication
- ✅ Angular frontend
- ✅ Material Design UI
- ✅ Reactive forms
- ✅ Route guards
- ✅ HTTP interceptors
- ✅ Custom pipes and directives
- ✅ Responsive design
- ✅ Complete CRUD operations
- ✅ Search functionality
- ✅ Production-ready setup

Happy coding! 🚀
