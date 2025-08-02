# Overview

VJY Store is an interactive e-commerce web application featuring a modern purple-themed design inspired by contemporary online stores. The application allows users to browse products with advanced search and filtering capabilities, view detailed product information, and manage a shopping cart. Built as a full-stack solution with a React frontend and Express backend, it demonstrates a clean separation of concerns while leveraging external APIs for product data.

## Recent Changes (August 2025)
- ✓ Redesigned with modern purple gradient hero section matching contemporary e-commerce aesthetics
- ✓ Added interactive search functionality with real-time filtering
- ✓ Implemented category-based filtering with dynamic chip selection
- ✓ Enhanced responsive design with CSS Grid layout for product cards
- ✓ Updated branding from "LocalDiscover" to "VJY Store" with new logo and color scheme
- ✓ Converted all pricing from USD to Indian Rupees (INR) with ₹ symbol
- ✓ Comprehensive filtering system with ratings, categories, and price range controls
- ✓ Improved SEO with updated meta tags and structured content hierarchy

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React and TypeScript, utilizing a component-based architecture with modern React patterns:

- **UI Framework**: Material-UI (MUI) components for consistent design language and accessibility
- **Styling**: Hybrid approach combining Tailwind CSS for utilities with Material-UI's theming system
- **Component Library**: Radix UI primitives via shadcn/ui for accessible, unstyled components
- **State Management**: React Context API for cart state management with useReducer for complex state transitions
- **Data Fetching**: TanStack Query (React Query) for server state management, caching, and background updates
- **Routing**: Wouter for lightweight client-side routing
- **Type Safety**: Zod schemas for runtime validation and TypeScript integration

## Backend Architecture
The server follows a minimalist Express.js architecture focused on serving the frontend and providing health checks:

- **Framework**: Express.js with TypeScript for type safety
- **Development Setup**: Vite integration for hot module replacement in development
- **Storage**: In-memory storage implementation with extensible interface for future database integration
- **Static Serving**: Production build serves React app as static files

## Data Layer
The application uses a flexible data architecture that accommodates both external APIs and future database needs:

- **Schema Definition**: Centralized Zod schemas in shared directory for consistent validation across client and server
- **Database ORM**: Drizzle ORM configured for PostgreSQL with migration support
- **External Data**: Primary product data sourced from Fake Store API with proper error handling and validation

## Authentication & Authorization
Basic infrastructure exists for user management with extensible storage interface, though authentication is not currently implemented in the UI.

## Development & Build Process
- **Bundling**: Vite for fast development builds and optimized production bundles
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Linting**: ESModule configuration for modern JavaScript standards
- **Database Management**: Drizzle Kit for schema migrations and database operations

The architecture prioritizes developer experience with fast builds, type safety, and clear separation of concerns while maintaining flexibility for future enhancements.

# External Dependencies

## Core Frameworks
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Lightweight Node.js web framework for backend API
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Build tool and development server for fast hot module replacement

## UI & Styling
- **Material-UI (MUI)**: React component library for consistent design system
- **Radix UI**: Unstyled, accessible UI primitives via shadcn/ui
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Emotion**: CSS-in-JS library for Material-UI styling

## Data & State Management
- **TanStack Query**: Server state management with caching and background synchronization
- **Zod**: Schema validation library for runtime type checking
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight routing library for single-page application navigation

## Database & Storage
- **Drizzle ORM**: Type-safe SQL ORM for database operations
- **Neon Database**: Serverless PostgreSQL database platform
- **PostgreSQL**: Primary database system (configured but not actively used)

## External APIs
- **Fake Store API**: Third-party REST API providing product catalog data
- **Replit Services**: Development environment integration for the online IDE

## Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing tool for Tailwind CSS compilation
- **tsx**: TypeScript execution engine for development server

The dependency structure supports a modern web application with emphasis on type safety, performance, and developer experience while maintaining compatibility with cloud deployment platforms.