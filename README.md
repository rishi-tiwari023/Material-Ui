# Material-UI Portfolio Demo

A comprehensive React portfolio application showcasing Material-UI components and modern web development practices.

## Project Structure

```
material-ui/
├── public/                 # Static assets
│   ├── index.html         # Main HTML template
│   ├── manifest.json      # PWA manifest
│   ├── robots.txt         # SEO robots file
│   └── logo.png          # Application logo
├── src/                   # Source code
│   ├── App.jsx           # Main application component
│   └── index.js          # Application entry point
├── build/                # Production build output
├── package.json          # Project dependencies
└── README.md            # Project documentation
```

## App.jsx Component Sections

### 1. **Imports & Setup** (Lines 1-82)
- Material-UI component imports (AppBar, Cards, Dialogs, etc.)
- Icon imports from Material-UI icons
- React hooks (useState, useRef)
- Theme configuration

### 2. **State Management** (Lines 83-89)
- Mobile drawer state (`mobileOpen`)
- Contact dialog state (`contactOpen`)
- Snackbar notifications (`snackbarOpen`, `snackbarMessage`)
- Interactive components state (rating, slider, switch)
- Navigation refs for smooth scrolling

### 3. **Navigation Functions** (Lines 91-141)
- `scrollToRef()`: Smooth scrolling to sections
- `handleNavigate()`: Navigation between sections
- `handleDrawerToggle()`: Mobile drawer control
- Contact dialog handlers
- Menu handlers for user actions

### 4. **Drawer Component** (Lines 143-169)
- Responsive navigation drawer
- Mobile and desktop variants
- Navigation menu items with icons

### 5. **Data Arrays** (Lines 171-229)
- **Services**: Web development, mobile apps, UI/UX, data analytics
- **Projects**: E-commerce, task management, portfolio demos
- **Skills**: Technical skills with proficiency levels

### 6. **Main Layout** (Lines 231-807)
- **App Bar**: Fixed header with navigation and user menu
- **Drawer**: Side navigation for mobile/desktop
- **Main Content**: Scrollable content area with sections:

#### Content Sections:
- **Hero Section**: Welcome banner with call-to-action buttons
- **Services Section**: Service cards with hover animations
- **Skills Section**: Technical skills with progress bars and interactive components
- **Projects Section**: Featured project cards with ratings and tags
- **Experience Tabs**: Professional experience, education, and certifications
- **FAQ Accordion**: Expandable frequently asked questions
- **Contact Section**: Contact call-to-action with social links

### 7. **Interactive Components** (Lines 707-806)
- **Contact Dialog**: Modal form for user inquiries
- **Snackbar**: Success notifications
- **Speed Dial**: Quick access to social media links
- **Floating Action Button**: Scroll-to-top functionality

## Key Features

- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Material-UI Components**: Comprehensive showcase of UI components
- **Smooth Navigation**: Anchor-based scrolling between sections
- **Interactive Elements**: Ratings, sliders, switches, and forms
- **Modern UI Patterns**: Cards, tabs, accordions, and dialogs
- **Accessibility**: Proper ARIA labels and keyboard navigation

## Technologies Used

- React 18+ with functional components and hooks
- Material-UI (MUI) v5 for component library
- Modern JavaScript (ES6+)
- Responsive design principles
- CSS-in-JS styling with Material-UI's sx prop

## Getting Started

```bash
npm install
npm start
```

The application will open in your browser at `http://localhost:3000`.
