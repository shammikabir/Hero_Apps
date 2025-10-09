# HERO.IO

## Description

HERO.IO is a web application showcasing productive apps.  
Users can explore, install, and manage apps with live search, sorting, and detailed app information.  
The platform provides an intuitive, responsive, and user-friendly interface for discovering apps efficiently.

## Features

- **Home Page:**  
  A center-aligned banner with App Store and Play Store buttons, three styled state cards, and a Top Apps section displaying 8 apps. Includes a “Show All” button to navigate to the complete apps list.

- **All Apps Page:**  
  Displays all apps from JSON data with a live, case-insensitive search. Shows total apps count and displays “No App Found” when search yields no results. Each app card navigates to the App Details page.

- **App Details Page:**  
  Shows detailed information including app title, image, downloads, reviews, average rating, and description. The Install button becomes disabled and changes to “Installed” after click with a success toast notification. Includes a responsive review chart built with Recharts.

- **Installation Page:**  
  Lists all installed apps stored in localStorage. Users can uninstall apps, which updates both the UI and localStorage, and triggers a relevant toast notification. Includes a dropdown to sort apps by downloads (High-Low / Low-High).

- **Header & Footer:**  
  Header features logo navigation, navigation links with active route indication, and a GitHub contribution button. Footer is custom-designed with social links, contact information, and relevant app sections.

- **Error Handling & Loading:**  
  Custom 404 page for invalid routes, loading animations during page navigation and search, and clear “Not Found” messages when an app is missing.

## Technologies

- React.js, Tailwind CSS
- React Hooks (useState, useEffect)
- Recharts (for review charts)
- LocalStorage (app installation tracking)
- JavaScript (ES6+), HTML5, CSS3
