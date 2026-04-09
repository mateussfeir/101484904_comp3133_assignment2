# Employee Management System - Frontend

Modern Angular frontend for the Employee Management System with GraphQL integration, authentication, and employee management features.

## Features

- **Authentication**: User signup and login with JWT tokens
- **Employee Management**: Full CRUD operations with beautiful UI
- **Search**: Real-time search by department or position
- **GraphQL**: Apollo Angular for efficient data fetching
- **Routing**: Protected routes with auth guard
- **Forms**: Reactive forms with validation
- **UI**: Angular Material for professional design
- **Responsive**: Works on desktop, tablet, and mobile
- **Custom Pipe**: FullName pipe for displaying employee names
- **Directives**: Uses *ngIf, *ngFor for template logic

## Prerequisites

- Node.js 14+
- npm or yarn
- Angular CLI 15+

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend is running on `http://localhost:4000`

## Running the Frontend

### Development Mode:
```bash
npm start
```

The application will be available at `http://localhost:4200`

### Build for Production:
```bash
npm run build
```

Output will be in `dist/employee-management`

## Application Structure

```
src/
├── app/
│   ├── components/          # Angular components
│   │   ├── navbar/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── employee-list/
│   │   ├── add-employee/
│   │   ├── employee-details/
│   │   └── update-employee/
│   ├── services/            # Angular services
│   │   ├── auth.service.ts
│   │   └── employee.service.ts
│   ├── guards/              # Route guards
│   │   └── auth.guard.ts
│   ├── interceptors/        # HTTP interceptors
│   │   └── auth.interceptor.ts
│   ├── pipes/               # Custom pipes
│   │   └── full-name.pipe.ts
│   ├── models/              # TypeScript interfaces
│   │   └── index.ts
│   ├── graphql/             # GraphQL queries & mutations
│   │   └── queries.ts
│   ├── app.module.ts        # Main module
│   ├── app.component.ts     # Root component
│   └── app-routing.module.ts # Routing configuration
├── environments/            # Environment configs
├── index.html              # Main HTML
└── main.ts                 # Entry point
```

## Key Features Explained

### Authentication
- Users can signup with username, email, and password
- JWT token stored in localStorage
- Token automatically included in GraphQL requests
- Auth guard protects employee routes

### Employee Management
- **View All**: See all employees in a styled table
- **Search**: Filter by department or position in real-time
- **Add**: Create new employee with validation
- **View Details**: See full employee information
- **Update**: Edit employee information
- **Delete**: Remove employee from system

### Components

#### NavbarComponent
- Sticky navbar with app title
- Login/Signup links when not authenticated
- Employee and Add Employee links when authenticated
- Logout button

#### LoginComponent
- Email and password validation
- Beautiful gradient background
- Error handling with snack bar messages
- Link to signup page

#### SignupComponent
- Username, email, password inputs
- Client-side validation
- Auto-login after signup
- Link to login page

#### EmployeeListComponent
- Table view of all employees
- Search by department and position
- Profile pictures with fallback
- Actions: View, Edit, Delete
- Responsive table design

#### AddEmployeeComponent
- Form for creating new employee
- All required fields with validation
- Optional profile picture URL
- Cancel button to return to list

#### EmployeeDetailsComponent
- Full employee information display
- Profile picture section
- All employee details
- Edit and Delete buttons
- Back navigation

#### UpdateEmployeeComponent
- Form to edit employee details
- Pre-filled with current data
- Field validation
- Cancel navigation

### Services

#### AuthService
- `signup()` - Create new user account
- `login()` - Authenticate user
- `logout()` - Clear token and user data
- `isAuthenticated()` - Check if user is logged in
- `getToken()` - Retrieve JWT token
- `getCurrentUser()` - Get current user info

#### EmployeeService
- `getAllEmployees()` - Fetch all employees
- `getEmployeeById()` - Fetch single employee
- `searchEmployees()` - Search by department/position
- `addEmployee()` - Create new employee
- `updateEmployee()` - Update employee details
- `deleteEmployee()` - Remove employee

### Custom Pipe

#### FullNamePipe
Combines firstName and lastName into full name:
```html
{{ employee.firstName | fullName: employee.lastName }}
```

### Guards

#### AuthGuard
- Protects all authenticated routes
- Redirects to login if not authenticated
- Checks token in localStorage

### Styling

- **Material Design**: Angular Material components
- **Responsive**: Mobile-first approach
- **Colors**: Professional color scheme
- **Cards**: Clean card layout for content
- **Tables**: Styled with hover effects
- **Forms**: Inline validation messages

## GraphQL Integration

Uses Apollo Angular to communicate with backend GraphQL API.

### Example Queries:
```typescript
// Get all employees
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

// Search employees
query SearchEmployees($department: String, $position: String) {
  searchEmployees(department: $department, position: $position) {
    id
    firstName
    lastName
    email
    department
    position
  }
}
```

## Environment Configuration

### Development (`environment.ts`)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4000/graphql'
};
```

### Production (`environment.prod.ts`)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api.com/graphql'
};
```

## Deployment

### Build for Production
```bash
npm run build -- --configuration production
```

### Deploy to Static Hosting

#### Firebase Hosting
```bash
npm install -g firebase-tools
firebase init hosting
npm run build
firebase deploy
```

#### Netlify
```bash
npm run build
# Drag and drop dist/employee-management to Netlify
```

#### GitHub Pages
```bash
npm install -g angular-cli-ghpages
npm run build -- --base-href="/<repo-name>/"
ngh
```

### Environment Variables

Update `environment.prod.ts` with your production API URL:
```typescript
apiUrl: 'https://your-backend-api.com/graphql'
```

## Troubleshooting

### CORS Error
- Ensure backend has CORS enabled
- Add your frontend URL to CORS whitelist in backend

### GraphQL Not Connecting
- Check if backend is running on correct port
- Verify `apiUrl` in environment configuration
- Open browser DevTools to see network errors

### Token Not Persisting
- Check if localStorage is enabled
- Verify token is being saved after login

### Images Not Loading
- Use absolute URLs for profile pictures
- Check image URL format in GraphQL response

## Best Practices

1. **Components**: Focused, reusable, single responsibility
2. **Services**: Handle business logic and API calls
3. **Pipes**: Custom pipe for common transformations
4. **Guards**: Protect sensitive routes
5. **Interceptors**: Centralized auth token handling
6. **Forms**: Reactive forms for validation
7. **Styling**: Responsive design for all devices
8. **Error Handling**: User-friendly error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support

For issues or questions, refer to the main README in the project root directory.
