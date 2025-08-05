# Design Document: Affordmed URL Shortener

## 1. Introduction

This document outlines the design and architectural choices for the frontend of the Affordmed URL Shortener application. The application is built entirely on the client-side using React, as per the project requirements, and provides functionality for shortening URLs, tracking clicks, and viewing statistics.

## 2. Technology Selections

-   **React:** Chosen as the core framework as required. Its component-based architecture is ideal for building a modular and maintainable user interface.
-   **React Router (`react-router-dom`):** Used for all client-side routing. It enables the creation of a single-page application (SPA) experience, handling navigation between the Shortener page, Statistics page, and the dynamic redirection routes without full page reloads.
-   **Material-UI (MUI):** Used as the exclusive component and styling library, as required. MUI provides a comprehensive set of pre-built, responsive, and accessible components (like `Paper`, `TextField`, `Button`, `Accordion`, `Table`) that accelerate development and ensure a consistent, professional look and feel.
-   **JavaScript (ES6+):** Used for all application logic, including state management, data manipulation, and event handling.

## 3. Application Architecture

### Component-Based Architecture
The application follows a standard component-based architecture. A top-level `App` component manages global state and routing, delegating rendering to specialized "page" and "presentational" components.

### Component Breakdown
-   **`App.js`**: The root component. It initializes the main state (`links`), handles data persistence to `localStorage`, defines all application routes, and passes state and handler functions down to child components.
-   **`URLShortenerPage.js`**: The main landing page. It acts as a container for the input form and the results display.
-   **`URLInputForm.js`**: A reusable form component that handles the state and validation for the 5 URL input groups. It is responsible for gathering user input and passing it up to `App.js` for processing.
-   **`ResultsList.js`**: A presentational component that receives the results of a shortening operation (both successes and errors) and displays them clearly to the user.
-   **`StatisticsPage.js`**: The page responsible for displaying all historical link data. It uses an `Accordion` layout to show summary data for each link with an expandable section for detailed click-tracking information.
-   **`RedirectHandler.js`**: A functional component that handles the dynamic `/:shortcode` route. Its sole responsibility is to find the corresponding long URL, track the click event, and perform the redirection.

## 4. State Management

The application employs a "lifting state up" strategy. The single source of truth, the `links` array, is managed in the top-level `App.js` component using the `useState` hook. This state is then passed down as props to child components that need to read or update it. This centralized approach simplifies state management for an application of this scale.

## 5. Data Persistence

Client-side persistence is achieved using the browser's **`localStorage`**. The `useEffect` hook in `App.js` monitors the `links` state. Whenever the `links` state changes, the `useEffect` hook triggers, saving the updated array to `localStorage` as a JSON string. When the application first loads, the `useState` initial value function attempts to read from `localStorage` to restore the previous session's data.

## 6. Routing Strategy

Routing is handled by `react-router-dom` with three defined routes:
1.  **`/`**: Renders the main `URLShortenerPage`.
2.  **`/stats`**: Renders the `StatisticsPage`.
3.  **`/:shortcode`**: A dynamic route that renders the `RedirectHandler`. This component uses the `useParams` hook to extract the `shortcode` from the URL, finds the matching link, tracks the click, and redirects the user.

A navigation bar in `App.js` provides clear links for the user to navigate between the main pages.

## 7. Assumptions & Limitations

-   **Logging Middleware**: The application is built to accommodate the required custom logging middleware. In its absence, no logging is performed in the final code.
-   **Geolocation**: The requirement for "coarse-grained geographical location" was noted. Implementing this robustly requires an external IP-to-Geolocation API service, which was considered out of scope for this time-limited, client-side-only evaluation. The click tracking data structure includes a `source` (referrer) field instead.
-   **Backend**: The application operates entirely on the client side. In a production environment, all data would be stored in a centralized database managed by a backend API, which this frontend would communicate with. `localStorage` serves as a mock for this database.
