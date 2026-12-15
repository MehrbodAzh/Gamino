# Gamino

**Gamino** is a modern web platform for showcasing and selling PlayStation 5 games. It aims to provide users with a clean, intuitive, and user-friendly experience where they can explore games, view detailed information, check available editions and prices, and contact the seller to make a purchase.

## Tech Stack

The project is built using the following technologies:

- **React** – Component-based user interface development
- **TypeScript** – Type-safe JavaScript development
- **Vite** – Fast development environment and build tool
- **Tailwind CSS v4** – Utility-first CSS framework for styling
- **React Router DOM** – Client-side routing and navigation
- **Lucide React** – Icon library for UI components

## Getting Started

Follow these instructions to run Gamino locally on your machine.

### Prerequisites

Make sure you have the following tools installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git (optional, for version control)

### Installation

Clone the repository:

```bash
git clone https://github.com/MehrbodAzh/Gamino
```

Navigate to the project directory:

```bash
cd gamino
```

Install the dependencies:

```bash
npm install
```

### Run Development Server

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal. By default, Vite usually runs at:

```text
http://localhost:5173
```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

The main project structure is organized as follows:

```text
Gamino/
+---public/
|   +---images/
|   |   \---games/
|   |       +---FC27.jpg
|   |       +---GtaVI.jpg
|   |       +---TheLastOfUsPartI.jpg
|   |       +---Astrobot.jpg
|   |       +---EldenRing.jpg
|   |       +---GhostOfTsushima.jpg
|   |       +---GodOfWarRagnarok.jpg
|   |       \---SpiderMan2.jpg
|   +---favicon.jpg
|   \---games.json
+---src/
|   +---components/
|   |   +---FeaturedGames.tsx
|   |   +---Footer.tsx
|   |   +---Hero.tsx
|   |   +---Navbar.tsx
|   |   +---ScrollToTop.tsx
|   |   \---Spinner.tsx
|   +---hooks/
|   |   \---useGames.ts
|   +---pages/
|   |   +---About.tsx
|   |   +---BuyingGuide.tsx
|   |   +---GameDetails.tsx
|   |   +---Games.tsx
|   |   +---Home.tsx
|   |   +---Login.tsx
|   |   \---Reviews.tsx
|   +---types/
|   |   \---game.ts
|   +---App.css
|   +---App.tsx
|   +---index.css
|   \---main.tsx
+---index.html
+---package.json
\---README.md
```

## Features

- Modern dark-themed user interface
- Persian language support and Right-to-Left (RTL) layout
- Homepage with an introductory hero section
- Featured games section
- Game catalog with individual game pages
- Detailed game information, including genre and description
- Metacritic scores for supported games
- Available editions and pricing information
- Buying guide
- About Us and User Reviews pages
- Login, Sign Up, and Profile pages
- Responsive design for desktop, tablet, and mobile devices
- Client-side navigation using React Router

## Design

Gamino uses a dark visual theme combined with purple and cyan accents to create a modern gaming-oriented appearance.

| Color | Hex Code |
|---|---|
| Primary Purple | `#8f0dba` |
| Deep Purple | `#67008a` |
| Cyan | `#1196ad` |
| Deep Teal | `#076070` |
| Background | `#09090f` |

## Status

**Gamino is currently under active development.**

The current version focuses primarily on the frontend structure, visual design, and core user interface.

### Implemented

- Initial project setup with React, TypeScript, and Vite
- Main website pages and component structure
- Client-side routing
- Local game data management
- Homepage and featured games section
- Individual game detail pages
- Game information, editions, and pricing display
- Core UI components

### Planned

- Complete responsive optimization for mobile and tablet devices
- Further UI and UX improvements
- Backend integration and database setup
- Functional user authentication and registration
- User profile management
- User review and comment system
- Shopping and payment functionality
- Dynamic game, edition, and price management

## License

This project is currently developed for the Gamino website.  
License details have not been defined yet.
