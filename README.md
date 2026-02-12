# React Project Manager

A modern, intuitive web application for managing projects and tasks. Built with React, Vite, and Tailwind CSS, this project management tool helps you organize your work efficiently.

## Overview

React Project Manager is a single-page application (SPA) that allows users to create projects, manage tasks within those projects, and track their work in real-time. The application features a clean, responsive interface with a dark-themed sidebar and a light main content area.

## Features

### 📋 Project Management
- **Create Projects**: Add new projects with title, description, and due date
- **Project List**: View all projects in a sidebar for quick access
- **Select Projects**: Click on any project to view and manage its details
- **Delete Projects**: Remove projects you no longer need
- **Project Details**: View comprehensive project information including title, description, and due date

### ✅ Task Management
- **Add Tasks**: Create tasks within each project
- **Task List**: See all tasks associated with a project
- **Delete Tasks**: Remove completed or unwanted tasks with a "Clear" button
- **Task Organization**: Keep tasks organized within their respective projects

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Sidebar**: Dedicated sidebar with dark theme for project navigation
- **Modal Dialogs**: Input validation feedback through modal dialogs
- **Real-time Updates**: Instant feedback when adding or deleting items
- **Tailwind CSS Styling**: Modern, polished design with utility-first CSS

### 🔄 State Management
- **Local State Management**: Uses React hooks (useState) for efficient state handling
- **Immutable Updates**: Proper state mutations following React best practices
- **UUID Generation**: Unique IDs for all projects and tasks

## Tech Stack

### Core Technologies
- **React** (v19.2.4) - UI library
- **Vite** (v7.3.1) - Build tool and development server
- **Tailwind CSS** (v4.1.18) - Utility-first CSS framework
- **React DOM** (v19.2.4) - React rendering library

### Development Tools
- **ESLint** - Code quality and linting
- **Autoprefixer** - CSS vendor prefixing
- **PostCSS** - CSS processing
- **Tailwind CSS Vite Plugin** - Optimized Tailwind integration

## Project Structure

```
tasks-app/
├── public/
│   └── logo.png                 # Application logo
├── src/
│   ├── assets/
│   │   └── no-projects.png      # Empty state image
│   ├── components/
│   │   ├── App.jsx              # Main application component
│   │   ├── Button.jsx           # Reusable button component
│   │   ├── Input.jsx            # Reusable input/textarea component
│   │   ├── Modal.jsx            # Modal dialog component
│   │   ├── NewProject.jsx       # Create new project form
│   │   ├── NewTask.jsx          # Add task input
│   │   ├── NoProjectSelected.jsx# Empty state view
│   │   ├── ProjectDetails.jsx   # Project details and tasks
│   │   ├── ProjectsSidebar.jsx  # Projects navigation sidebar
│   │   └── Tasks.jsx            # Tasks list container
│   ├── index.css                # Global styles with Tailwind
│   └── main.jsx                 # Application entry point
├── index.html                   # HTML entry point
├── package.json                 # Project dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd C:\Users\DOIT\MyPROJECTS\tasks-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

   > **Note**: If you encounter dependency resolution errors, you can use:
   > ```bash
   > npm install --legacy-peer-deps
   > ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173` (or the port shown in your terminal)

### Available Scripts

- **`npm run dev`** - Start the development server with hot module replacement
- **`npm run build`** - Create an optimized production build
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

## Usage

### Creating a Project

1. Click the **"+ Add Project"** button in the sidebar
2. Fill in the project details:
   - **Title**: Project name
   - **Description**: Project description
   - **Due Date**: Project deadline
3. Click **"Save"** to create the project
4. The new project will appear in the projects list

### Adding Tasks

1. Select a project from the sidebar
2. In the Tasks section, enter a task title in the input field
3. Click **"Add Task"** to create the task
4. The task will appear in the task list below

### Deleting Items

- **Delete a Project**: Click the "Delete" button in the project header
- **Delete a Task**: Click the "Clear" button next to the task

### Switching Between Projects

Simply click on any project name in the sidebar to view and manage its tasks.

## Component Overview

### App.jsx
The main application component that manages all state and handles project/task operations. Implements the following handlers:
- `handleAddProject()` - Creates new projects
- `handleSelectProject()` - Switches between projects
- `handleAddTask()` - Adds tasks to projects
- `handleDeleteTask()` - Removes tasks from projects
- `onDeleteProject()` - Deletes entire projects

### ProjectsSidebar.jsx
Displays the list of all projects and provides navigation. Features:
- Project selection highlighting
- Add project button
- Active project indication

### ProjectDetails.jsx
Shows detailed information about the selected project including title, description, and due date. Contains the Tasks component.

### Modal.jsx
Reusable modal component for displaying validation errors and important messages. Uses React portals for rendering outside the DOM hierarchy.

### NewTask.jsx
Input component for adding new tasks. Features input validation and real-time state updates.

### Input.jsx
Reusable form input component supporting both text inputs and textareas with consistent styling.

## Styling

This project uses **Tailwind CSS** for all styling. Key design features:

- **Color Scheme**: Stone and slate colors for a professional appearance
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Dark Mode Sidebar**: High contrast dark sidebar with light text
- **Accessible Typography**: Clear hierarchy with varied font sizes and weights
- **Interactive Elements**: Hover states and smooth transitions

## Known Issues

### NPM Dependency Resolution
You may encounter an `ERESOLVE` error when installing dependencies due to ESLint v10 and eslint-plugin-react compatibility. Solutions:

1. **Use legacy peer deps flag** (Recommended):
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Downgrade ESLint** (Alternative):
   ```bash
   npm install eslint@9.7.0 --save-dev
   ```

## Future Enhancements

Potential features for future versions:
- Task priorities and categories
- Task due dates and reminders
- Task completion status tracking
- Project templates
- Data persistence (localStorage or backend)
- User authentication
- Collaborative features
- Export/import projects

## Contributing

Feel free to fork this project and submit pull requests with improvements.

## License

This project is private and for personal use.

## Support

For issues or questions, please check the code comments in the component files or refer to the React and Tailwind CSS documentation.

---

**Built with ❤️ using React and Vite**

