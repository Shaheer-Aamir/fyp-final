# Dashboard Components

This directory contains all the components for the Yummy AI Dashboard.

## Components

### Sidebar.jsx
- Left navigation sidebar with menu items and settings
- Responsive design with mobile overlay
- Dark mode support
- Includes logout functionality

### Topbar.jsx
- Top navigation bar with search functionality
- User actions (notifications, settings, profile)
- Dark mode toggle
- Mobile menu button

### RecipeCard.jsx
- Individual recipe card component
- Displays recipe image, name, type, cook time
- Bookmark functionality
- Hover animations

### RecipeGrid.jsx
- Grid layout for displaying recipe cards
- Category filtering
- Action buttons (filters, sort, share)
- Empty state handling

### FloatingAddButton.jsx
- Floating action button for adding recipes
- Positioned at bottom-right corner

### DarkModeToggle.jsx
- Toggle between light and dark modes
- Persists user preference in localStorage
- Respects system preference

## Usage

The dashboard layout is automatically applied to all pages in `/app/dashboard/` through the `layout.jsx` file.

## Features

- ✅ Fully responsive design
- ✅ Dark mode support
- ✅ Mobile-friendly sidebar
- ✅ Recipe card grid with filtering
- ✅ Bookmark functionality
- ✅ Search functionality
- ✅ Modern UI with smooth animations
- ✅ Accessibility features

## Styling

All components use Tailwind CSS with:
- Primary color: Theme accent (#e7b231)
- Dark backgrounds: Theme dark (#151515) and theme secondary (#212121)
- Accent color: Warm yellow (#e7b231)
- Dark mode: Theme-dark and theme-secondary backgrounds
- Inter/Poppins fonts
- Rounded corners and soft shadows
