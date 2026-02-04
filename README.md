# YouTube Uploader - Frontend

A modern React + TypeScript web application for uploading, managing, and analyzing YouTube videos. Built with Vite for fast development and optimized production builds.

## 🚀 Features

- **Video Upload**: Upload videos with metadata, categories, and privacy settings
- **Video Library**: Organize and manage your video content with search and filtering
- **Analytics Dashboard**: Track views, watch hours, engagement, and revenue metrics
- **Studio AI**: AI-powered content generation for titles, descriptions, and tags
- **Settings**: Manage profile information and account preferences
- **Support Center**: FAQ, contact form, and documentation resources
- **Modern UI**: Responsive design with shadcn/ui components
- **Authentication**: Secure login and user authentication

## 📁 Project Structure

### `/src` - Source Code Directory

```
src/
├── pages/              # Page components (full-page views)
├── components/         # Reusable UI components
├── layouts/           # Layout wrapper components
├── routes/            # React Router configuration
├── hooks/             # Custom React hooks
├── services/          # API calls and business logic
├── types/             # TypeScript type definitions
├── utils/             # Utility functions and helpers
├── constants/         # App-wide constants
├── context/           # React Context providers
├── store/             # State management (Redux, Zustand, etc.)
├── styles/            # Global styles and themes
├── assets/            # Images, icons, and static files
└── __tests__/         # Unit and integration tests
```

## 📂 Folder Details

### **`pages/`** - Page Components
Contains full-page components that represent different routes in the application. Each page is a complete view rendered when a route is accessed.

**Files:**
- `Home.tsx` - Dashboard/home landing page
- `Login.tsx` - User authentication and login interface
- `Upload.tsx` - Video upload interface with comprehensive form
  - File upload with progress tracking
  - Video metadata (title, description, tags)
  - Category and visibility settings
  - Form validation
- `Library.tsx` - Video library management
  - Grid and list view modes
  - Search and filter functionality
  - Sort by date, name, size
  - Favorite marking system
- `StudioAI.tsx` - AI-powered content creation studio
  - Project management dashboard
  - AI content generator (titles, descriptions, tags)
  - Analytics overview
- `Analytics.tsx` - Channel analytics and performance metrics
  - Key metrics (views, watch hours, subscribers)
  - Audience demographics
  - Video performance table
  - Export data functionality
- `Settings.tsx` - User account settings
  - Profile information management
  - Account preferences
  - Danger zone for account deletion
- `Support.tsx` - Support center
  - FAQ with expandable items
  - Contact form
  - Documentation links
  - Alternative contact methods

### **`components/`** - Reusable Components
Reusable UI components organized by feature. These are smaller, focused components used throughout the application.

**Subdirectories:**
- `Header/` - Navigation header
  - Header.tsx - Top navigation bar with logo and links
  - Header.css - Header styling
- `Sidebar/` - Navigation sidebar
  - Sidebar.tsx - Custom sidebar (original)
  - Sidebar.css - Sidebar styling
- `AppSidebar.tsx` - shadcn/ui based app sidebar with navigation menu
- `Footer/` - Footer component
  - Footer.tsx - Footer with links and copyright
  - Footer.css - Footer styling
- `ui/` - shadcn/ui primitive components
  - button.tsx - Button component
  - input.tsx - Input component
  - sidebar.tsx - Sidebar provider component
  - And other UI primitives

### **`layouts/`** - Layout Components
Wrapper components that define the overall page structure and layout for different sections of the app.

**Files:**
- `MainLayout.tsx` - Main application layout
  - Wraps Header, Sidebar, and Footer
  - Provides SidebarProvider context
  - Uses Outlet for nested routes
- `AuthenticationLayout.tsx` - Authentication pages layout
  - Used for login and registration pages
  - Centered layout for auth forms
- `LoginLayout.tsx` - Legacy login layout (superceded by AuthenticationLayout)

### **`routes/`** - Router Configuration
Central routing configuration for the entire application.

**Files:**
- `index.tsx` - React Router v6 configuration
  - Defines all application routes
  - Nested route structures
  - Layout assignments

**Route Structure:**
```
/                    → Home page (MainLayout)
/upload              → Video upload page
/studio-ai           → AI studio and content generator
/analytic            → Analytics dashboard
/library             → Video library and management
/support             → Support center with FAQ and contact
/setting             → User account settings
/auth/login          → Login page (AuthenticationLayout)
/*                   → 404 Not Found page
```

### **`hooks/`** - Custom React Hooks
Custom React hooks for shared stateful logic and side effects.

**Files:**
- `use-mobile.ts` - Mobile device detection hook
  - Detects if user is on mobile device
  - Used by responsive components

### **`services/`** - API & Business Logic
Services layer for API integration and business logic.

**Purpose:**
- API client configuration
- Request/response handling
- Data transformation
- Error handling
- Loading states

**Typical content:**
- API client setup (axios, fetch)
- Auth service (login, logout, token management)
- Video service (upload, fetch, delete)
- User service (profile, preferences)

### **`types/`** - TypeScript Definitions
Global TypeScript interfaces and types for type safety across the application.

**Typical files:**
- `user.ts` - User-related types
- `video.ts` - Video metadata types
- `analytics.ts` - Analytics data types
- `api.ts` - API request/response types
- `common.ts` - Common shared types

### **`utils/`** - Utility Functions
Helper functions used across the application for common operations.

**Typical utilities:**
- `formatters.ts` - String and number formatting
- `validators.ts` - Data validation functions
- `date-utils.ts` - Date/time manipulation
- `file-utils.ts` - File handling utilities
- `request.ts` - HTTP request helpers

### **`constants/`** - Application Constants
Global constants and configuration values.

**Typical files:**
- `api-endpoints.ts` - API endpoint URLs
- `app-config.ts` - Application settings
- `enums.ts` - Enum values
- `messages.ts` - App messages and notifications

### **`context/`** - React Context Providers
React Context for global state management without Redux.

**Typical files:**
- `AuthContext.tsx` - User authentication context
- `ThemeContext.tsx` - Theme (light/dark mode) context
- `NotificationContext.tsx` - Toast/notification context

### **`store/`** - State Management
Centralized state management store configuration.

**Supports:**
- Redux (if using Redux)
- Zustand (if using Zustand)
- Recoil (if using Recoil)

**Typical files:**
- `store.ts` - Store configuration
- `slices/` - Redux slices
- `atoms.ts` - Recoil atoms

### **`styles/`** - Global Styles
Global styling, CSS variables, and theme configuration.

**Typical files:**
- `global.css` - Global CSS rules
- `variables.css` - CSS custom properties
- `theme.ts` - Theme configuration
- `tailwind.config.ts` - Tailwind CSS config (if using)

### **`assets/`** - Static Assets
Static files and resources used throughout the application.

**Typical content:**
- Images (PNG, JPG, SVG)
- Icons (custom or icon sets)
- Fonts (if self-hosted)
- Videos or other media

### **`__tests__/`** - Test Files
Unit tests, integration tests, and test utilities.

**Typical organization:**
- `components/` - Component tests
- `hooks/` - Hook tests
- `utils/` - Utility function tests
- `services/` - Service tests
- `integration/` - Integration tests

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI Framework |
| TypeScript | 5.9.3 | Type Safety |
| Vite | 7.2.5 | Build Tool & Dev Server |
| React Router | Latest | Client-side Routing |
| shadcn/ui | Latest | UI Component Library |
| Tailwind CSS | Latest | Utility CSS Framework |
| Lucide React | Latest | Icon Library |
| ESLint | 9.39.1 | Code Linting |

## 📦 Installation & Setup

### Prerequisites
- Node.js v18 or higher
- npm or yarn package manager

### Install Dependencies
```bash
npm install
```

### Development Server
Start the development server with hot module replacement (HMR):
```bash
npm run dev
```
Access the app at `http://localhost:5173`

### Build for Production
Create an optimized production build:
```bash
npm run build
```

### Preview Production Build
Preview the built application locally:
```bash
npm run preview
```

### Lint Code
Check code quality with ESLint:
```bash
npm run lint
```

## 📄 Complete File Structure

```
youtube-uploader-fe/
├── src/
│   ├── pages/                    # 8 page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Upload.tsx
│   │   ├── Library.tsx
│   │   ├── StudioAI.tsx
│   │   ├── Analytics.tsx
│   │   ├── Settings.tsx
│   │   ├── Support.tsx
│   │   └── NotFound.tsx
│   │
│   ├── components/               # Reusable components
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   ├── Footer/
│   │   ├── AppSidebar.tsx
│   │   └── ui/                   # shadcn/ui components
│   │
│   ├── layouts/                  # Layout wrappers
│   │   ├── MainLayout.tsx
│   │   ├── AuthenticationLayout.tsx
│   │   ├── LoginLayout.tsx
│   │   └── *.css files
│   │
│   ├── routes/                   # Router config
│   │   └── index.tsx
│   │
│   ├── hooks/                    # Custom hooks
│   │   └── use-mobile.ts
│   │
│   ├── services/                 # API services
│   │   ├── auth.ts
│   │   ├── video.ts
│   │   └── analytics.ts
│   │
│   ├── types/                    # TypeScript types
│   │   ├── user.ts
│   │   ├── video.ts
│   │   └── api.ts
│   │
│   ├── utils/                    # Utilities
│   │   ├── formatters.ts
│   │   ├── validators.ts
│   │   └── cn.ts
│   │
│   ├── constants/                # Constants
│   │   ├── api-endpoints.ts
│   │   └── config.ts
│   │
│   ├── context/                  # Context providers
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   │
│   ├── store/                    # State management
│   │   └── store.ts
│   │
│   ├── styles/                   # Global styles
│   │   ├── global.css
│   │   └── variables.css
│   │
│   ├── assets/                   # Static assets
│   │   ├── react.svg
│   │   └── images/
│   │
│   ├── __tests__/                # Tests
│   │   ├── components/
│   │   └── utils/
│   │
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Root styles
│
├── public/                        # Public static files
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript config
├── tsconfig.app.json             # App-specific TS config
├── tsconfig.node.json            # Node-specific TS config
├── eslint.config.js              # ESLint configuration
├── package.json                  # Dependencies
├── package-lock.json             # Dependency lock file
└── README.md                      # This file
```

## 🎯 Component Hierarchy

```
App (RouterProvider)
│
├── AuthenticationLayout (/auth/*)
│   └── Login
│
└── MainLayout (/ and sub-routes)
    ├── SiteHeader
    │   └── Navigation Links
    ├── AppSidebar
    │   ├── Menu Items
    │   └── Settings Links
    └── Main Content Area
        ├── Home
        ├── Upload
        ├── Library
        ├── StudioAI
        ├── Analytics
        ├── Support
        ├── Settings
        └── NotFound (catch-all)
    └── Footer
```

## 🔐 Security & Best Practices

### Code Quality
- **Type Safety**: Full TypeScript coverage for type safety
- **Linting**: ESLint configured for code quality
- **Component Architecture**: Modular, reusable components

### Security
- Input validation on all forms
- Secure API communication (HTTPS ready)
- Protected routes with authentication
- Environment variable support for sensitive data
- XSS protection through React's built-in escaping

### Performance
- Code splitting with React Router
- Lazy loading of components
- Optimized builds with Vite
- CSS module support for scoped styles

## 📋 Development Workflow

### Adding a New Page
1. Create component in `src/pages/YourPage.tsx`
2. Add route in `src/routes/index.tsx`
3. Import the component in routes
4. Define navigation links if needed

### Adding a Reusable Component
1. Create in `src/components/YourComponent.tsx`
2. Import and use in page components
3. Add TypeScript props interface
4. Keep component focused and single-responsibility

### Adding Business Logic
1. Create service in `src/services/yourService.ts`
2. Define types in `src/types/yourType.ts`
3. Use in components or custom hooks
4. Handle errors appropriately

### Adding Global State
1. Use React Context for simple state
2. Use store (Redux/Zustand) for complex state
3. Provide context at appropriate level
4. Use hooks to consume context

## 🚀 Deployment

### Build Optimization
```bash
npm run build  # Creates optimized dist/ folder
```

### Environment Configuration
Create `.env` files for different environments:
- `.env.development`
- `.env.production`
- `.env.staging`

### Deploy Options
- Vercel (recommended for Vite apps)
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Docker container

## 📞 Support & Documentation

For more information:
- View the **Support Center** at `/support` route
- Check **FAQ** for common questions
- Contact support via the contact form
- Review **Documentation** section

## 🤝 Contributing Guidelines

When contributing to this project:

1. **Follow the structure**: Place files in appropriate folders
2. **Use TypeScript**: Always add proper type annotations
3. **Create components**: Keep components small and focused
4. **Test your code**: Write tests for new features
5. **Follow naming conventions**: Use camelCase for variables/functions, PascalCase for components
6. **Document your code**: Add comments for complex logic
7. **Update routes**: Register new pages in `src/routes/index.tsx`

## 📝 Naming Conventions

- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Utilities/Functions**: camelCase (e.g., `formatDate.ts`)
- **Types/Interfaces**: PascalCase (e.g., `UserData.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_FILE_SIZE`)
- **Folders**: kebab-case (e.g., `user-profile/`)

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### TypeScript Errors
```bash
npm run build  # Check for build errors
```

### Hot Module Replacement Not Working
- Clear `.vite` cache
- Restart dev server
- Check browser console for errors

---

**Built with ❤️ using React, TypeScript, and Vite**

For questions or issues, please visit the [Support Center](/support) or create an issue in the repository.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
