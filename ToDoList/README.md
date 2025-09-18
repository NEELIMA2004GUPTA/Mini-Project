<!-- To-Do App using React -->
A simple and interactive To-Do application built with React that allows users to **add, delete, and manage tasks**, with persistent storage in the browser.

## Features

- Add Task:Enter a task and add it to the list.
- Delete Task: Remove any task from the list.
- Mark Complete/Undo: Toggle the status of a task between completed and pending.
- Task Statistics: View total tasks, completed tasks, and pending tasks.
- Persistent Storage: Tasks are saved in localStorage and remain after page refresh.
- Navigation: Separate pages for tasks, adding tasks, and viewing statistics using React Router v6.
- Responsive UI: Attractive card-like task display with color-coded buttons and styled input form.

## Technologies

- React (Functional Components, Hooks: useState, useEffect)
- React Router v6
- CSS for styling
- UUID for unique task IDs
- Browser localStorage for persistence

## Installation

1. Clone the repository:
        git clone https://github.com/yourusername/react-todo-app.git
        cd react-todo-app

2. Install dependencies:
        npm install

3. Start the development server:
        npm run dev

4. Open your browser at http://localhost:5173

## Usage

- Navigate between pages using the header: Tasks, Add Task, Stats.
- Add a new task via the Add Task form.
- Mark tasks as Complete or Undo using the buttons.
- Delete tasks using the Delete button.
- View real-time statistics under the Stats page.

## Project Structure
src/
 ├─ assets/           
 ├─ components/
 │   ├─ Header.jsx              # Navigation bar
 │   ├─ TaskList.jsx            # Display list of tasks
 │   ├─ AddTaskForm.jsx         # Form to add tasks
 │   ├─ Stats.jsx               # Display task statistics
 ├─ App.jsx                     # Root component (state and routes)
 ├─ App.css                     # Global styles
 └─ main.jsx                    # React app entry point

## State Management

- State Lifting: Task state is centralized in App.jsx and passed to children via props.
- Prop Drilling: Props are passed down to TaskList, AddTaskForm, and Stats for task handling.
- Persistent Storage: Tasks are synced with localStorage via useEffect.

 
** HAPPY CODING ** 