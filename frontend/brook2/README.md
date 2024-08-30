# React + Vite

This project is a modern React application compatible with Node.js version 18.20.4 and npm version 10.7.0. The project is named `brook2` and was bootstrapped using Vite. The frontend is developed using JavaScript, and a routing system has been implemented using TanStack Router.

### Folder Structure

The core functionality of the application resides within the `src/` directory.

```
src/
|-- assets/
|-- components/
|   |-- common/
|   |-- page/
|-- libs/
|-- routes/
|   |-- __root.jsx
|   |-- index.jsx
|   |-- (about.jsx for /about route)
|-- styles/
|   |-- button.module.css
|-- index.css
|-- main.jsx
|-- routeTree.gen.ts
```

### Detailed Folder Breakdown

1. **assets/** - Contains all static assets for the application (e.g., images, fonts).
2. **components/** - Holds all the components used in the application.
   - **common/** - Contains reusable UI components.
   - **page/** - Contains components that represent different functional sections of the application, such as `LoginPage`.
3. **libs/** - Reserved for utility libraries and custom hooks (if any).
4. **routes/** - Contains the routing components.
   - **\_\_root.jsx** - The root component for the routes.
   - **index.jsx** - The main entry point for defining routes.
   - To add a new route, create a file named after the desired route (e.g., `about.jsx` will automatically generate the route `/about`).
5. **styles/** - Contains all the CSS styles.
   - **button.module.css** - A CSS module for button styling.
   - **button.css** - A global CSS file for button styling.
   - _Note:_ Using CSS modules is safer in cases where class names might conflict between components.
6. **index.css** - Global CSS for the application.
7. **main.jsx** - The main entry point of the application.
8. **routeTree.gen.ts** - Auto-generated file that contains the route tree; no manual editing is required.

### Features Checklist

- [x] New up-to-date React application.
- [x] Utilizes TanStack for web routing.
- [x] Migrated all previous components to the new React application.
- [x] Integrated `react-hook-form` for easier error handling and validation.
- [x] Created components using `forwardRef` for enhanced flexibility.
