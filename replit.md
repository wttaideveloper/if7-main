# IFS7 White - Interactive Faith Solutions

## Overview

IFS7 White is a React-based web application for Interactive Faith Solutions (IFS), a faith-inspired educational technology company. The application serves as a landing page showcasing their flagship platform IBLU (Interactive Bible Learning University) and promotes their mission of transforming how individuals and families engage with Scripture through innovative technology.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for server bundling

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Centralized schema definition in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Development Storage**: In-memory storage implementation for development

## Key Components

### Frontend Components
- **Header**: Fixed navigation with mobile-responsive menu
- **HeroSection**: Main landing section with call-to-action buttons
- **MissionSection**: Company mission and feature highlights
- **FeaturedPlatform**: IBLU platform showcase with feature grid
- **CommunitySection**: Community engagement section
- **Footer**: Site footer with links and social media

### Backend Components
- **Storage Interface**: Abstracted storage layer with in-memory implementation
- **Routes**: Express route registration system (currently empty, ready for API endpoints)
- **Vite Integration**: Development server with HMR and production static file serving

### Shared Resources
- **Schema**: User model with Zod validation
- **Type Definitions**: Shared TypeScript types between client and server

## Data Flow

### Current Implementation
1. **Static Content**: All content is currently hardcoded in React components
2. **Asset Loading**: Images loaded from Unsplash URLs
3. **Development**: Vite dev server serves React app with Express backend
4. **Production**: Built React app served as static files by Express

### Database Schema
- **Users Table**: Basic user model with id, username, and password fields
- **Validation**: Zod schemas for type-safe data validation
- **Storage Interface**: CRUD operations abstracted for easy database switching

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Query
- **UI Framework**: Radix UI primitives, Tailwind CSS, Shadcn/ui
- **Database**: Drizzle ORM, Neon Database driver
- **Development**: Vite, TypeScript, tsx, esbuild
- **Styling**: PostCSS, Autoprefixer, class-variance-authority, clsx

### Asset Management
- **Fonts**: Google Fonts (Inter)
- **Images**: Unsplash stock photography
- **Icons**: Lucide React icon library

## Deployment Strategy

### Development Environment
- **Platform**: Replit with Node.js 20, PostgreSQL 16
- **Hot Reload**: Vite HMR with tsx for server restart
- **Port Configuration**: Development server on port 5000

### Production Build
- **Frontend**: Vite builds React app to `dist/public`
- **Backend**: esbuild bundles server to `dist/index.js`
- **Deployment**: Autoscale deployment target on Replit
- **Static Files**: Express serves built React app in production

### Database Management
- **Migrations**: Drizzle Kit push command for schema updates
- **Environment**: DATABASE_URL environment variable required
- **Development**: In-memory storage fallback for development

## Changelog

```
Changelog:
- June 27, 2025. Initial setup
- June 29, 2025. Added character animations to mission section:
  * Replaced purple background image (BG_1751177283247.png)
  * Added 4 character animations at corners (250px size)
  * Boy with VR: gentle bounce animation
  * Boy with laptop: simple jump animation 
  * Girl with headphones: sway animation
  * Lion Elohim: dynamic jump with scale (LION 1_1751181047999.png)
  * Custom CSS keyframes for all animations
- June 29, 2025. Content updates and products section:
  * Changed "MEET IBLU" to "FEATURED PLATFORM: IBLU"
  * Updated platform description to professional messaging
  * Replaced feature points with spiritual learning focus
  * Added ELOHIM merchandise section with 3 products
  * Integrated authentic ELOHIM merchandise images (T-shirt, cap, water bottle)
  * Integrated shopping cart functionality with pricing
- June 30, 2025. Complete navigation system and child-friendly pages:
  * Updated header navigation to use proper routing with Link components
  * Created 7 new pages: About, IBLU Platform, Our Approach, Features, Products, Blog, Donate
  * All pages feature child-friendly designs with character animations
  * Used authentic IFS character images (Boy with VR, Girl with headphones, Elohim Lion)
  * Implemented consistent gradient backgrounds and playful UI elements
  * Added Products page with dedicated ELOHIM merchandise showcase
  * Fixed mobile padding issues and horizontal overflow prevention
- July 1, 2025. Added comprehensive character animations across all pages:
  * Enhanced Features page with Boy with VR (bouncing) and Girl with headphones (swaying)
  * Added Elohim Lion (jumping animation) to Features page advanced technology section
  * Enhanced Approach page with Boy with VR and Girl with headphones in hero section
  * Added Elohim Lion jumping animation to Approach methodology section
  * Enhanced Blog page with character animations in hero and articles sections
  * Enhanced Donate page with all three characters in hero section
  * Enhanced Products page with character trio animations
  * All animations use custom timing delays and durations for natural feel
  * Mobile-responsive positioning prevents overflow on smaller screens
- July 1, 2025. Enhanced comprehensive mobile responsiveness across all pages:
  * Improved hero section typography with responsive text sizes (text-3xl sm:text-4xl md:text-5xl lg:text-6xl)
  * Enhanced grid layouts with mobile-first approach (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
  * Optimized card padding and spacing for mobile devices (p-4 md:p-6, p-6 md:p-8)
  * Added proper text scaling and line heights for mobile readability
  * Enhanced blog post cards and feature section layouts for touch interaction
  * Improved character animation positioning with mobile-specific sizing
  * Added consistent responsive spacing (py-12 md:py-16, mb-8 md:mb-12)
  * All pages now provide optimal experience across mobile, tablet, and desktop devices
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```