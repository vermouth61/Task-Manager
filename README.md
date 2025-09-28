# 📋 Task Manager

A modern, responsive task management application built with Vue.js 3, featuring a clean interface, real-time updates, and comprehensive task organization capabilities.

![Task Manager](https://img.shields.io/badge/Vue.js-3.5.21-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.13-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
### Framework Choice Justification

I decided to use **Vue.js** for this project because it is the framework I worked with during my ITI training.  
In my experience, Vue feels lighter and more straightforward compared to React.  
Additionally, I had already built a similar project using React before, so I wanted to challenge myself by implementing it in Vue this time.

## Features

### Core Features
-  **Task Management**: Create, read, update, and delete tasks
-  **Due Date Tracking**: Set and manage task deadlines
-  **Category Organization**: Organize tasks by custom categories
-  **Priority Levels**: Mark tasks as Low, Medium, or High priority
-  **Search & Filter**: Find tasks quickly with search and category filters
-  **Completion Status**: Mark tasks as completed or pending
-  **Responsive Design**: Works seamlessly on desktop and mobile devices

### Advanced Features
-  **Modern UI/UX**: Clean, intuitive interface with smooth animations
-  **Real-time Updates**: Instant UI updates with optimistic state management
-  **Task Views**: Separate views for All, Today, Upcoming, and Completed tasks
-  **Smart Filtering**: Filter tasks by date, completion status, and category
-  **Pagination**: Efficient loading with 20 tasks per page
-  **Loading States**: Skeleton loaders and loading indicators
-  **Error Handling**: Comprehensive error states and user feedback
-  **Toast Notifications**: Success and error notifications
-  **Image Support**: Task images with fallback placeholders


##  Architecture

### Component Architecture
```
src/
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components
│   │   ├── button.vue   # Custom button component
│   │   ├── modal.vue    # Modal dialog component
│   │   ├── myInput.vue  # Custom input component
│   │   ├── select.vue   # Custom select component
│   │   └── badge.vue    # Badge component for categories/status
│   ├── taskCard.vue     # Task display card
│   ├── sidebar.vue      # Navigation sidebar
│   ├── cardSkeleton.vue # Loading skeleton for cards
│   ├── taskSkeleton.vue # Loading skeleton for task details
│   └── error.vue        # Error display component
├── pages/               # Route components
│   ├── Home.vue         # All tasks view
│   ├── Today.vue        # Today's tasks
│   ├── Upcoming.vue     # Upcoming tasks
│   ├── Completed.vue    # Completed tasks
│   └── TaskDetails.vue  # Individual task details
├── layout/              # Layout components
│   └── layout.vue       # Main application layout
├── store/               # Vuex state management
│   ├── index.js         # Store configuration
│   └── modules/         # Store modules
│       ├── tasks.js     # Task state management
│       └── categories.js # Category state management
├── router/              # Vue Router configuration
│   └── index.js         # Route definitions
├── data/                # Static data
│   └── index.js         # Priority levels and constants
└── assets/              # Static assets
    └── placeholder.png  # Default task image
```

### State Management Approach

The application uses **Vuex 4** with a modular architecture:

#### Tasks Module (`store/modules/tasks.js`)
- **State**: `list`, `singleTask`, `loading`, `error`
- **Actions**: 
  - `fetchTasks()` - Retrieve tasks with filtering and pagination
  - `getTask()` - Get single task details
  - `createTask()` - Create new task
  - `updateTask()` - Update existing task
  - `deleteTask()` - Remove task
  - `toggleCompletion()` - Toggle task completion status

#### Categories Module (`store/modules/categories.js`)
- **State**: `list`, `loading`, `error`
- **Actions**:
  - `fetchCategories()` - Retrieve all categories

### API Integration
- **Supabase REST API** for backend operations
- **Environment Variables** for API configuration
- **Axios** for HTTP requests with proper error handling
- **Optimistic Updates** for better user experience

##  Setup and Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Supabase account and project

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_SUPABASE_ID=your_supabase_project_id
VITE_SUPABASE_KEY=your_supabase_anon_key
```

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

##  Responsive Design

The application is fully responsive with:
- **Mobile-first approach** using Tailwind CSS
- **Breakpoint system**: sm, md, lg, xl, 2xl
- **Flexible grid layouts** for task cards
- **Responsive navigation** with mobile sidebar
- **Touch-friendly interactions** for mobile devices

##  UI/UX Features

### Design System
- **Consistent Color Palette**: Blue primary, gray neutrals
- **Typography Scale**: Clear hierarchy with proper font weights
- **Spacing System**: Consistent margins and padding
- **Component Library**: Reusable UI components

### Animations & Transitions
- **Page Transitions**: Smooth route transitions
- **Loading Animations**: Skeleton loaders and spinners
- **Hover Effects**: Interactive feedback on buttons and cards
- **Modal Animations**: Smooth modal open/close transitions

##  Known Limitations

### Current Limitations
 **No User Authentication**: Single-user application
 **No File Upload**: Task images must be external URLs
 **No Bulk Operations**: Cannot select multiple tasks

### Future Enhancements
- [ ] User authentication and multi-user support
- [ ] File upload for task images
- [ ] Bulk task operations
- [ ] Task dependencies and project management
- [ ] Time tracking and reporting
- [ ] Push notifications and reminders
- [ ] Data export (CSV, PDF)
- [ ] Dark mode theme
- [ ] Advanced filtering and sorting

## Screenshots

### Home Page
![Home Screenshot](public/Home.png)

### Task Details Page
![Task Details Screenshot](public/TaskDetails.png)

