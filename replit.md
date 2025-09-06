# AI Resume & Cover Letter Maker

## Overview

This is a full-stack AI-powered resume and cover letter builder designed to help job seekers create professional, ATS-optimized documents quickly. The application features a React-based frontend with a comprehensive template system, AI content generation via Hugging Face's Mistral-7B model, and a freemium business model with Stripe payment integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18 with TypeScript**: Modern component-based architecture with full type safety
- **Tailwind CSS + shadcn/ui**: Utility-first styling with a comprehensive component library for consistent UI/UX
- **Wouter**: Lightweight client-side routing for single-page application navigation
- **TanStack Query**: Server state management with caching, background updates, and optimistic UI
- **React Hook Form + Zod**: Form handling with client-side validation and type-safe schemas
- **jsPDF**: Client-side PDF generation for resume downloads

### Backend Architecture
- **Express.js with TypeScript**: RESTful API server with type safety
- **In-memory Storage**: Simple storage solution using Maps, designed to be easily upgraded to PostgreSQL
- **Modular Storage Interface**: Abstracted storage layer (`IStorage`) allowing seamless database migration
- **Template System**: Predefined resume templates with premium/free tiers

### Data Storage Design
- **Database-Ready Schema**: Drizzle ORM configuration with PostgreSQL schema definitions
- **User Management**: Support for authentication, subscription status, and usage tracking
- **Resume Data**: Structured storage for user inputs and AI-generated content
- **Template Management**: Categorized templates with premium access control

### AI Integration
- **Hugging Face Inference API**: Integration with Mistral-7B-Instruct-v0.2 for content generation
- **Structured Prompting**: Engineered prompts to generate both resume and cover letter content
- **Error Handling**: Graceful fallback for AI service failures with user feedback

### Payment System
- **Stripe Integration**: Checkout system for premium templates and subscriptions
- **Freemium Model**: 
  - Free tier: 1 basic template, 3 free edits
  - Premium: $9.99/month for unlimited access to all templates
  - One-time: $4.99 for single premium template access

### Security & Performance
- **Environment-based Configuration**: Secure API key management
- **CORS Support**: Cross-origin resource sharing for frontend-backend communication
- **Request Logging**: Comprehensive logging for API monitoring
- **Error Boundaries**: Graceful error handling throughout the application

## External Dependencies

### Third-Party Services
- **Hugging Face Inference API**: AI content generation using Mistral-7B model
- **Stripe**: Payment processing and subscription management
- **SendGrid**: Email delivery service for user communications
- **Neon Database**: PostgreSQL hosting (configured but not yet implemented)

### Key Libraries
- **Frontend**: React, TanStack Query, React Hook Form, Zod, jsPDF, Lucide React
- **Backend**: Express.js, Drizzle ORM, Connect-PG-Simple for sessions
- **UI Components**: Radix UI primitives with custom styling via Tailwind CSS
- **Development**: Vite for build tooling, TypeScript for type safety
- **Database**: Drizzle Kit for migrations, @neondatabase/serverless for connection

### API Integrations
- **Resume Generation**: POST `/api/generate-resume` - AI-powered content creation
- **Templates**: GET `/api/templates` - Template catalog with premium filtering
- **Payment Processing**: Stripe Checkout for subscription and one-time payments

The application is architected for scalability with clear separation of concerns, making it easy to extend features, swap storage backends, or integrate additional AI services.