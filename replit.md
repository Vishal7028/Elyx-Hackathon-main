# Health Journey Web Application

## Overview

This is a single-patient health journey web application built for Rohan Patel that provides comprehensive health tracking, timeline visualization, and AI-powered insights. The application features a modern React frontend with server-side capabilities for future expansion, focusing on health metrics monitoring, decision tracking, and interactive timeline management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Tailwind CSS** with custom health-themed color variables for consistent styling
- **shadcn/ui** component library providing accessible, customizable UI primitives
- **Zustand** for lightweight client-side state management
- **TanStack Query** for server state management and caching
- **Recharts** for health metrics visualization and data charting

### Component Structure
- Page-based routing with Dashboard, Timeline, and Decisions views
- Reusable UI components following atomic design principles
- Specialized health components (MetricCharts, TimelineMessage, DecisionCard)
- AI Assistant panel with chat interface and status indicators

### State Management
- **Zustand store** managing health data, filters, AI status, and UI state
- Centralized filtering system for messages, dates, and health pillars
- Real-time AI status tracking (loading, ready, error states)
- Persistent filter state across page navigation

### Data Architecture
- **Zod schemas** for runtime type validation and data integrity
- Structured health journey data with member profiles, messages, and travel windows
- Health metrics with trend analysis and historical data points
- Decision tracking with pillar categorization and AI explanations

### AI Integration Strategy
- **Web-LLM integration** planned for browser-based AI processing
- Graceful fallback system when AI is unavailable or loading
- Chat interface with message history and typing indicators
- AI-powered health summaries and decision explanations
- Lightweight summary generation as backup for full AI features

### Styling System
- **CSS custom properties** for consistent theming and health-specific colors
- Responsive design with mobile-first approach
- Dark mode support through CSS variables
- Health pillar color coding for visual categorization

### Backend Architecture
- **Express.js** server with TypeScript for API development
- **Vite middleware integration** for seamless development experience
- Modular route registration system for clean API organization
- In-memory storage interface with extensible CRUD operations
- Error handling middleware with structured error responses

## External Dependencies

### Database and ORM
- **Drizzle ORM** configured for PostgreSQL with type-safe database operations
- **Neon Database** serverless PostgreSQL for production deployment
- Migration system for schema management and version control

### UI and Styling
- **Radix UI primitives** for accessible component foundations
- **Tailwind CSS** with PostCSS for utility-first styling
- **Lucide React** for consistent iconography
- **class-variance-authority** for component variant management

### Charts and Visualization
- **Recharts** for health metrics visualization and trend analysis
- **Embla Carousel** for image and content carousels
- **date-fns** for date manipulation and formatting

### Forms and Validation
- **React Hook Form** with Zod resolvers for form state management
- **Zod** for schema validation and type inference

### Development Tools
- **ESBuild** for production bundle optimization
- **tsx** for TypeScript execution in development
- **Replit integration** for development environment and deployment

### Planned AI Dependencies
- **@mlc-ai/web-llm** for browser-based large language model execution
- Browser-native AI processing without external API dependencies
- Local model storage and caching for offline capability