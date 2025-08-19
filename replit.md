# Overview

BRAVE Foundation is a comprehensive web application for a non-profit organization dedicated to empowering girls through education in Manenberg, Cape Town. The platform serves as the foundation's primary digital presence, showcasing their programs, impact stories, and providing engagement opportunities for donors and volunteers. Built as a full-stack application with React frontend and Express backend, it emphasizes community connection and educational empowerment through a clean, accessible design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing with simple path-based navigation
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom BRAVE brand colors and responsive design system
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: In-memory storage with extensible interface for future database integration
- **Development**: Hot module replacement and error overlay for enhanced developer experience

## Design System
- **Component Library**: Comprehensive UI component system with South African cultural elements
- **Typography**: Montserrat for headings and Open Sans for body text
- **Color Scheme**: BRAVE brand colors enhanced with South African flag-inspired palette (gold, green, blue, red) and Ubuntu purple
- **Cultural Elements**: Ubuntu patterns, rainbow nation borders, African-inspired gradients and terminology
- **Localization**: South African terminology (Mzansi, Ubuntu, Abantu, Amantombazana), local references (Mother City, Western Cape)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Focus on WCAG compliance through Radix UI primitives

## Data Architecture
- **Schema**: Shared TypeScript schemas between frontend and backend using Drizzle-Zod
- **Validation**: Zod for runtime type validation and form handling
- **Database Migrations**: Drizzle Kit for schema migrations and database management
- **Type Safety**: End-to-end TypeScript coverage from database to UI components

## External Dependencies

- **Database**: Neon Database serverless PostgreSQL for scalable data storage
- **Deployment**: Replit-optimized configuration with development banners and cartographer integration
- **Icons**: Lucide React for consistent iconography and React Icons for social media icons
- **Forms**: React Hook Form with Hookform Resolvers for robust form handling
- **UI Components**: Extensive Radix UI component library for accessible interactions
- **Fonts**: Google Fonts integration for Montserrat and Open Sans typography
- **Development Tools**: ESBuild for production bundling and TSX for development server