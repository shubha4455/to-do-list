# React To-Do List App

A simple and modern To-Do List built with React, Vite, and browser localStorage.

## Features

- Add new tasks with a date/time
- Mark tasks as completed with strike-through styling
- Edit task text and time
- Delete individual tasks
- Filter tasks by All, Completed, or Pending
- Clear all tasks at once
- Tasks persist after refresh using `localStorage`
- Clean responsive UI with modern styling

## Project Structure

- `package.json` - npm package information and scripts
- `vite.config.js` - Vite config for React
- `index.html` - App entry HTML file
- `src/main.jsx` - React entry point
- `src/App.jsx` - Main To-Do app component
- `src/App.css` - Styling for the app

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

To build the project for production:

```bash
npm run build
```

## Notes

- Use Node.js and npm.
- No external UI libraries are used; styling is pure CSS.

## GitHub Push

1. Initialize git (if not already):

```bash
git init
```

2. Add files:

```bash
git add .
```

3. Commit changes:

```bash
git commit -m "Initial React To-Do app"
```

4. Push to GitHub:

```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
