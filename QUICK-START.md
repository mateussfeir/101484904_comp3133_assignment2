# COMP3133 Assignment 2 - Employee Management System
# Quick Start Guide

## Prerequisites
- Node.js 14+
- npm or yarn
- MongoDB running locally or Atlas connection
- Angular CLI 15+

## Step 1: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Step 2: Configure Backend

Create `.env` file in backend folder:
```bash
cd backend
cp .env.example .env
```

Edit `.env` with your settings:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_secure_secret_key_change_in_production
NODE_ENV=development
```

## Step 3: Ensure MongoDB is Running

```bash
# Terminal 1: Start MongoDB
mongod
```

## Step 4: Start Backend

```bash
# Terminal 2: Start Express + GraphQL server
cd backend
npm run dev
```

Expected output:
```
========================================
🚀 Server is running!
📍 http://localhost:4000
📊 GraphQL Playground: http://localhost:4000/graphql
========================================
```

## Step 5: Start Frontend

```bash
# Terminal 3: Start Angular development server
cd frontend
npm start
```

Expected output:
```
✔ Compiled successfully.
The application will automatically reload if you change any of the source files.
NG Live Development Server is listening on localhost:4200
```

## Step 6: Access the Application

Open your browser and navigate to:
```
http://localhost:4200
```

## Step 7: Create Test Account

1. Click "Sign up here" on the login page
2. Enter:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
3. Click "Sign Up"
4. You'll be logged in automatically

## Step 8: Test Features

### Add Employee
1. Click "Add Employee" button
2. Fill in the form:
   - First Name: John
   - Last Name: Doe
   - Email: john@company.com
   - Gender: Male
   - Salary: 75000
   - Department: Engineering
   - Position: Software Engineer
3. Click "Add Employee"

### View Employee
1. Click on the employee row or visibility icon in the table

### Update Employee
1. Click on the employee row or edit icon in the table
2. Modify the information
3. Click "Update Employee"

### Search Employees
1. Use the search fields to filter by department or position
2. Click "Clear" to reset

### Delete Employee
1. Click the delete icon (trash) in the employee row
2. Confirm the action

### Logout
1. Click "Logout" button in navbar
2. You'll be redirected to login page

## Troubleshooting

### Backend connection error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- Try restarting backend server

### GraphQL connection error
- Check if backend is running at `http://localhost:4000`
- Verify `apiUrl` in `frontend/src/environments/environment.ts`

### Login fails
- Clear browser localStorage: F12 → Application → Clear Storage
- Create new account
- Check backend logs for errors

### Port already in use
- Backend: `PORT=5000 npm run dev`
- Frontend: `ng serve --port 4201`

## File Structure

Backend:
- `server.js` - Main server file
- `models/` - User and Employee models
- `graphql/` - Schema and resolvers
- `middleware/` - Authentication middleware

Frontend:
- `src/app/components/` - Component files
- `src/app/services/` - Service files
- `src/app/guards/` - Route guards
- `src/app/pipes/` - Custom pipes
- `src/app/graphql/` - GraphQL queries

## Next Steps

Check individual README files for:
- Detailed API documentation: `backend/README.md`
- Component details: `frontend/README.md`
- Deployment guide: `README.md`

## Support

For errors or questions, refer to the full documentation in the README files.

Good luck with your assignment! 🚀
