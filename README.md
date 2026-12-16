# My To-Do List

A simple project and task management application built with JavaScript. It allows users to organize their work into projects and manage tasks within each project.

## Features

- Create projects.
- Add tasks to individual projects.
- Set task descriptions.
- Assign due dates.
- Set task priorities (Low, Medium, High).
- Remove projects.
- Save project and task data using the browser's Local Storage API.

## Built With

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Webpack
- Web Storage API (localStorage)

## Project Structure

```text
to-dolist/
├── src/
│   ├── index.html
│   ├── index.js
│   ├── task.js
│   ├── project.js
│   ├── storage.js
│   ├── dom.js
│   └── style.css
├── webpack.config.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/kayboneka-eng/to-dolist.git
   ```

2. Navigate into the project directory:

   ```bash
   cd to-dolist
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open your browser at:

   ```text
   http://localhost:8080
   ```

## What I Learned

Through this project, I am practising:

- JavaScript factory functions.
- Object methods and properties.
- Array methods such as `map()`, `filter()`, `find()`, and `push()`.
- DOM manipulation.
- Event listeners and event handling.
- ES6 modules and imports/exports.
- Webpack and module bundling.
- Browser local storage and JSON serialization.

## Future Improvements

- Complete loading saved projects when the application starts.
- Restore project and task methods after retrieving saved data.
- Add task completion functionality to the interface.
- Improve task and project management features.

## Author

**Kay Boneka**

GitHub: [@kayboneka-eng](https://github.com/kayboneka-eng)

---

This project is part of my journey learning Full Stack JavaScript through The Odin Project.