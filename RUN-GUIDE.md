# 🚀 COMPLETE RUN GUIDE - Employee Management System

## 📋 Table of Contents
1. Prerequisites
2. File Structure  
3. Installation Steps
4. Running Commands
5. Testing the Application
6. Deployment Information

---

## ✅ Prerequisites

Make sure you have installed:
- ✅ Node.js 14+ → https://nodejs.org/
- ✅ npm (comes with Node.js)
- ✅ MongoDB → https://www.mongodb.com/try/download/community
- ✅ Angular CLI (optional) → `npm install -g @angular/cli`

Verify installation:
```bash
node --version    # Should show v14+
npm --version     # Should show 8+
mongod --version  # Should show v4+
```

---

## 📁 Complete File Structure

```
Assignment2/
├── README.md (Main documentation)
├── QUICK-START.md (Quick start guide)
├── RUN-GUIDE.md (This file)
├── CHECKLIST.md (Implementation checklist)
├── SETUP.sh (Automated setup script)
│
├── backend/
│   ├── server.js (Main server file)
│   ├── package.json
│   ├── .env.example (Copy to .env)
│   ├── .gitignore
│   ├── README.md
│   │
│   ├── models/
│   │   ├── User.js (User model with auth)
│   │   └── Employee.js (Employee model)
│   │
│   ├── graphql/
│   │   ├── schema.js (GraphQL type definitions)
│   │   └── resolvers.js (Queries and mutations)
│   │
│   └── middleware/
│       └── auth.js (JWT authentication)
│
└── frontend/
    ├── package.json
    ├── angular.json
    ├── tsconfig.json
    ├── tsconfig.app.json
    ├── tsconfig.spec.json
    ├── .gitignore
    ├── README.md
    ├── .editorconfig
    │
    └── src/
        ├── main.ts
        ├── index.html
        ├── styles.scss
        ├── favicon.ico
        │
        ├── environments/
        │   ├── environment.ts (Development)
        │   └── environment.prod.ts (Production)
        │
        └── app/
            ├── app.component.ts (Root component)
            ├── app.module.ts (Main module)
            ├── app-routing.module.ts (Routes)
            │
            ├── components/ (7 components)
            │   ├── navbar/
            │   │   └── navbar.component.ts
            │   ├── login/
            │   │   └── login.component.ts
            │   ├── signup/
            │   │   └── signup.component.ts
            │   ├── employee-list/
            │   │   └── employee-list.component.ts
            │   ├── add-employee/
            │   │   └── add-employee.component.ts
            │   ├── employee-details/
            │   │   └── employee-details.component.ts
            │   └── update-employee/
            │       └── update-employee.component.ts
            │
            ├── services/
            │   ├── auth.service.ts
            │   └── employee.service.ts
            │
            ├── guards/
            │   └── auth.guard.ts
            │
            ├── interceptors/
            │   └── auth.interceptor.ts
            │
            ├── pipes/
            │   └── full-name.pipe.ts
            │
            ├── models/
            │   └── index.ts (TypeScript interfaces)
            │
            └── graphql/
                └── queries.ts (All GraphQL queries)
```

---

## 🔧 Installation & Setup (Step by Step)

### Step 1: Navigate to Project
```bash
cd /path/to/Assignment2
```

### Step 2: Setup Backend

#### 2a. Create .env file
```bash
cd backend
cp .env.example .env
```

#### 2b. Edit .env file
Open `backend/.env` and verify/update:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

#### 2c. Install dependencies
```bash
npm install
```

### Step 3: Setup Frontend

#### 3a. Install dependencies
```bash
cd ../frontend
npm install
```

---

## ▶️ Running Commands (3 Terminal Windows)

### Terminal 1: Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or run MongoDB directly
mongod

# You should see:
# [initandlisten] 27017 waiting for connections
```

### Terminal 2: Start Backend (GraphQL Server)
```bash
cd backend
npm run dev

# Expected output:
# ========================================
# 🚀 Server is running!
# 📍 http://localhost:4000
# 📊 GraphQL Playground: http://localhost:4000/graphql
# ========================================
```

**Keep this terminal running!**

### Terminal 3: Start Frontend (Angular App)
```bash
cd frontend
npm start

# Expected output:
# ✔ Compiled successfully.
# The application will automatically reload...
# NG Live Development Server is listening on localhost:4200
```

**Keep this terminal running!**

---

## 🧪 Testing the Application

### Access Application
1. Open browser: **http://localhost:4200**
2. You should see the login page

### Test 1: Create Account (Signup)
```
1. Click "Sign up here" link
2. Fill form:
   - Username: testuser
   - Email: test@example.com
   - Password: password123
3. Click "Sign Up"
4. Should redirect to Employee List (empty)
```

### Test 2: Add Employee
```
1. Click "Add Employee" button
2. Fill form:
   - First Name: John
   - Last Name: Doe
   - Email: john@company.com
   - Gender: Male
   - Salary: 75000
   - Department: Engineering
   - Position: Software Engineer
   - Profile Picture: (optional)
3. Click "Add Employee"
4. Should appear in table
```

### Test 3: Search Employee
```
1. Type "Engineering" in Department search
2. Table should filter
3. Click "Clear" button
4. Table should show all employees
```

### Test 4: View Employee Details
```
1. Click visibility icon or employee row
2. Should show full details
3. Click "Back" to return
```

### Test 5: Update Employee
```
1. Click edit icon
2. Change Salary to: 85000
3. Click "Update Employee"
4. Should return to details
5. Salary should be updated
```

### Test 6: Delete Employee
```
1. Click delete icon
2. Confirm dialog
3. Employee should disappear from table
```

### Test 7: Logout
```
1. Click "Logout" button
2. Should redirect to login
3. Token cleared from localStorage
```

### Test 8: Login Again
```
1. Enter credentials: test@example.com / password123
2. Click "Login"
3. Should show employee list
4. Employees should still be there (persistent in DB)
```

---

## 🌐 API Endpoints

### GraphQL Endpoint
```
POST http://localhost:4000/graphql
```

### Health Check
```
GET http://localhost:4000/health
```

### GraphQL Playground
```
http://localhost:4000/graphql
```

---

## 📊 GraphQL Queries & Mutations Examples

### Via GraphQL Playground (http://localhost:4000/graphql)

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
    gender
    profilePicture
  }
}
```

#### Add Employee
```graphql
mutation {
  addEmployee(
    firstName: "Jane"
    lastName: "Smith"
    email: "jane@company.com"
    gender: "Female"
    salary: 80000
    department: "HR"
    position: "HR Manager"
    profilePicture: "https://example.com/photo.jpg"
  ) {
    id
    firstName
    lastName
    email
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

#### Update Employee
```graphql
mutation {
  updateEmployee(
    id: "employee_id_here"
    salary: 90000
    position: "Senior Engineer"
  ) {
    id
    firstName
    lastName
    salary
    position
  }
}
```

---

## 🐛 Troubleshooting

### Backend won't start
**Problem**: `Error: connect ECONNREFUSED`
```
Solution: Start MongoDB first!
Windows: mongod
macOS: brew services start mongodb-community
```

**Problem**: `EADDRINUSE: address already in use :::4000`
```
Solution: Port 4000 is taken
Kill process: lsof -ti:4000 | xargs kill -9
Or use different port: PORT=5000 npm run dev
```

**Problem**: `MongooseError: Cannot connect to MongoDB`
```
Solution: Check MONGODB_URI in .env
Ensure MongoDB is running and accessible
```

### Frontend won't load
**Problem**: `Cannot connect to GraphQL API`
```
Solution 1: Ensure backend is running
Solution 2: Check apiUrl in frontend/src/environments/environment.ts
Solution 3: Check CORS settings in backend/server.js
```

**Problem**: `Port 4200 already in use`
```
Solution: Use different port: ng serve --port 4201
```

### Login not working
**Problem**: `Login failed - User not found`
```
Solution: Make sure account exists, or create new account via signup
```

**Problem**: `Token not saving`
```
Solution: 
- Clear localStorage: F12 → Application → Clear Storage
- Try signup/login again
- Check browser console for errors
```

### Images not loading
**Problem**: `Profile pictures not display`
```
Solution: Use absolute URLs (starting with http:// or https://)
Local file paths don't work in browser
Example: https://example.com/photo.jpg
```

---

## 📦 Deployment Checklist

### Before Deploying

#### Backend
- [ ] Update `JWT_SECRET` to strong random string
- [ ] Update `MONGODB_URI` to production database
- [ ] Set `NODE_ENV=production`
- [ ] Update CORS origins to your domain
- [ ] Remove console.logs (optional)
- [ ] Test all endpoints

#### Frontend
- [ ] Update `apiUrl` in `environment.prod.ts`
- [ ] Run `npm run build`
- [ ] Test build: `npx http-server dist/employee-management`
- [ ] Check for console errors

### Deploy Backend Options

#### Option 1: Heroku
```bash
cd backend
heroku login
heroku create your-app-name
heroku config:set MONGODB_URI='your_atlas_uri'
heroku config:set JWT_SECRET='your_secret'
git push heroku main
```

#### Option 2: Railway.app
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

#### Option 3: Render.com
1. Connect GitHub repo
2. Create backend service
3. Link MongoDB
4. Deploy

### Deploy Frontend Options

#### Option 1: Vercel
```bash
npm i -g vercel
vercel
# Follow prompts
```

#### Option 2: Netlify
```bash
npm run build
# Drag dist/employee-management to netlify.com
```

#### Option 3: Firebase
```bash
npm install -g firebase-tools
firebase init hosting
npm run build
firebase deploy
```

---

## 📚 Documentation References

- **Backend Details**: `backend/README.md`
- **Frontend Details**: `frontend/README.md`
- **Quick Start**: `QUICK-START.md`
- **All Features**: `README.md`
- **Implementation Checklist**: `CHECKLIST.md`

---

## 🎯 What You Have Built

✅ **Full-Stack Application** with:
- Node.js + Express GraphQL Backend
- Angular 15 Frontend with Material Design
- MongoDB Database
- JWT Authentication
- Complete CRUD Operations
- Search Functionality
- Responsive UI
- Route Guards
- Interceptors
- Custom Pipes
- Production-Ready Setup

---

## 📞 Support

For issues:
1. Check troubleshooting section above
2. Review README.md files
3. Check browser console (F12)
4. Check backend terminal for errors
5. Check MongoDB connection

---

## ✨ Next Steps After Running

1. ✅ Test all features
2. ✅ Add multiple employees
3. ✅ Test search functionality
4. ✅ Test logout and login again
5. ✅ Try on mobile (responsive design)
6. ✅ Prepare for deployment
7. ✅ Deploy to production
8. ✅ Share with classmates!

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Modern backend architecture
- ✅ GraphQL API design
- ✅ Angular component-based development
- ✅ Reactive programming with RxJS
- ✅ Authentication & security
- ✅ Database design
- ✅ RESTful principles
- ✅ Frontend-backend integration
- ✅ Responsive design
- ✅ Code organization

---

**You're all set! 🚀**

Run the three commands (MongoDB, Backend, Frontend) in different terminals and visit http://localhost:4200

Good luck with COMP3133 Assignment 2! 📚
