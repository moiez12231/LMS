# 🎓 EduLearn LMS - Frontend Project Structure

## 📁 Project Architecture

```
src/
├── App.jsx                          # Root component with providers
├── main.jsx                         # Entry point
├── index.css                        # Global styles
│
├── assets/                          # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── components/                      # Reusable components
│   ├── common/                      # Layout & general components
│   │   ├── ErrorBoundary.jsx       # Error handling wrapper
│   │   ├── Header.jsx              # Top navigation
│   │   ├── Sidebar.jsx             # Side navigation
│   │   ├── Footer.jsx              # Footer
│   │   ├── Loading.jsx             # Loading & skeleton states
│   │   └── ThemeToggle.jsx         # Theme switcher
│   │
│   ├── ui/                          # Reusable UI components
│   │   ├── Button.jsx              # Customizable button
│   │   ├── Input.jsx               # Input field with validation
│   │   ├── Card.jsx                # Card container
│   │   ├── Modal.jsx               # Modal dialog
│   │   ├── Badge.jsx               # Status badge
│   │   ├── Alert.jsx               # Alert messages
│   │   └── VideoPlayer.jsx         # Video player
│   │
│   ├── forms/                       # Form components
│   │   ├── LoginForm.jsx           # Login form with validation
│   │   ├── RegisterForm.jsx        # Registration form
│   │   └── [other forms]/
│   │
│   └── layouts/                     # Page layout wrappers
│       ├── AdminLayout.jsx
│       ├── InstructorLayout.jsx
│       └── StudentLayout.jsx
│
├── context/                         # React Context for state management
│   ├── AuthContext.jsx             # Authentication state
│   ├── auth/                       # Auth-related contexts
│   ├── socket/                     # WebSocket contexts
│   └── theme/
│       └── ThemeContext.jsx        # Theme state
│
├── hooks/                           # Custom React hooks
│   ├── useApi.js                   # API request hook
│   ├── useLocalStorage.js          # LocalStorage hook
│   ├── useAsync.js                 # Async operation hook
│   └── index.js                    # Barrel export
│
├── pages/                           # Page components (route components)
│   ├── LandingPage.jsx             # Home page
│   │
│   ├── auth/
│   │   ├── Login.jsx               # Login page
│   │   └── Register.jsx            # Registration page
│   │
│   ├── student/                    # Student feature pages
│   │   ├── Dashboard.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetail.jsx
│   │   ├── CourseCatalog.jsx
│   │   ├── Assignments.jsx
│   │   └── Profile.jsx
│   │
│   ├── instructor/                 # Instructor feature pages
│   │   ├── Dashboard.jsx
│   │   ├── Courses.jsx
│   │   └── CourseCreate.jsx
│   │
│   ├── admin/                      # Admin feature pages
│   │   ├── Dashboard.jsx
│   │   ├── Users.jsx
│   │   └── Courses.jsx
│   │
│   └── common/
│       └── NotFound.jsx            # 404 page
│
├── routes/                          # Routing configuration
│   ├── index.jsx                   # All routes definition
│   ├── PrivateRoute.jsx            # Protected route wrapper
│   └── PublicRoute.jsx             # Public route wrapper
│
├── services/                        # API service layer
│   ├── api.js                      # Axios instance & interceptors
│   ├── course.service.js           # Course API calls
│   └── index.js                    # Barrel export
│
├── styles/                          # Global and scoped styles
│   └── App.css
│
└── utils/                           # Utility functions
    ├── constants/
    │   ├── app.constants.js        # App-wide constants
    │   └── index.js                # Barrel export
    │
    ├── helpers/
    │   ├── validation.js           # Form & data validation
    │   ├── formatting.js           # Data formatting utilities
    │   └── index.js                # Barrel export
    │
    └── index.js                    # Main barrel export
```

## 🏗️ Architecture Patterns

### 1. **Components**
- **UI Components**: Reusable, presentation-only, no business logic
- **Form Components**: Encapsulated form logic with validation
- **Layout Components**: Page structure wrappers
- **Common Components**: Shared features (Header, Footer, etc.)

### 2. **State Management**
- **React Context**: Used for global state (Auth, Theme)
- **Local State**: useState for component-specific state
- **localStorage**: For persistent user preferences

### 3. **API Layer**
- **Centralized**: All API calls through `services/`
- **Interceptors**: Authentication tokens, error handling
- **Service Methods**: Organized by feature (e.g., courseService)

### 4. **Custom Hooks**
- **useApi**: Simplified API requests with loading/error states
- **useLocalStorage**: Persistent state in localStorage
- **useAsync**: Async operations with state management

### 5. **Code Organization**
- **Feature-based**: Pages organized by user role
- **Reusability**: Shared components in `/components`
- **Separation of Concerns**: Logic, UI, and styles separated

## 📋 Usage Examples

### Import Components
```javascript
// ❌ Bad
import Button from '../../../components/ui/Button';

// ✅ Good
import { Button } from '@/components/ui';
```

### Using Custom Hooks
```javascript
// Using useApi for API calls
const { loading, error, get, post } = useApi();

// Using useLocalStorage for persistent state
const [user, setUser] = useLocalStorage('user', null);

// Using useAsync for complex operations
const { execute, status, data } = useAsync(fetchCourses);
```

### Using Services
```javascript
import { courseService } from '@/services';

const courses = await courseService.getAllCourses();
const course = await courseService.getCourseById(id);
```

### Using Utils
```javascript
import { validateEmail, formatDate, ROUTES } from '@/utils';

if (validateEmail(email)) {
  navigate(ROUTES.STUDENT_DASHBOARD);
}
```

## 🎯 Best Practices

### ✅ DO:
- Keep components small and focused
- Use descriptive names for files and functions
- Extract reusable logic into custom hooks
- Organize imports with barrel exports
- Handle loading and error states
- Add PropTypes or TypeScript types
- Use constants instead of magic strings
- Validate user input before submission

### ❌ DON'T:
- Mix business logic with UI components
- Create deeply nested folder structures
- Use inline styles for repeated patterns
- Import from deep relative paths
- Ignore error handling
- Store sensitive data in localStorage
- Create duplicate components

## 🚀 Improvements Made

1. ✅ **Fixed File Naming**: Removed double `.js` extension
2. ✅ **Created UI Components**: Button, Input, Card, Modal, Badge, Alert
3. ✅ **Created Form Components**: LoginForm, RegisterForm with validation
4. ✅ **Added Custom Hooks**: useApi, useLocalStorage, useAsync
5. ✅ **Organized Utils**: Constants and helper functions
6. ✅ **Added Error Boundary**: Graceful error handling
7. ✅ **Added Loading States**: Skeleton loaders and spinners
8. ✅ **Created Service Layer**: Centralized API management
9. ✅ **Added Validation**: Form and data validation helpers

## 📦 Next Steps

1. **Update Routes**: Use constants from `ROUTES` instead of hardcoded paths
2. **Implement Auth Context**: Complete authentication logic
3. **Add Form Validation**: Use validation helpers in all forms
4. **Create More Services**: auth.service.js, user.service.js, etc.
5. **Add Tests**: Unit tests for utilities and components
6. **Setup ESLint Rules**: Import alias path rules
7. **TypeScript**: Gradually add type safety

## 🔗 Import Aliases (Coming Soon)
Configure `vite.config.js` for cleaner imports:
```javascript
// After setup:
import Button from '@/components/ui/Button';
import { courseService } from '@/services';
```

---

**Maintained by**: Development Team  
**Last Updated**: April 2026
