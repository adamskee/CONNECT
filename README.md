# Connect - Social Events Platform

Connect is a comprehensive Facebook-style social platform focused on events and experiences. It enables people to discover, share, and connect through local events, classes, and community experiences.

## 🚀 Live Demo

- **Development Server**: `http://localhost:3000`
- **Sign Up**: `http://localhost:3000/signup`
- **Sign In**: `http://localhost:3000/signin`
- **Explore**: `http://localhost:3000/explore`

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Database Schema](#-database-schema)
- [Authentication System](#-authentication-system)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Component Structure](#-component-structure)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

## ✨ Features

### 🔐 Authentication & User Management
- **Multi-Provider Authentication**: Google OAuth & Email/Password
- **Account Types**: Personal and Business accounts with different capabilities
- **Enhanced Auth Pages**: Password strength indicators, form validation, loading states
- **Session Management**: JWT-based sessions with automatic refresh
- **Email Verification**: Secure token-based email verification system
- **Password Reset**: Secure password recovery flow
- **Rate Limiting**: Protection against brute force attacks

### 🏠 Landing & Discovery
- **Hero Section**: Compelling landing page with clear value proposition
- **Feature Highlights**: Interactive sections showcasing platform capabilities
- **Call-to-Action**: Strategic CTAs for user acquisition
- **SEO Optimized**: Meta tags, Open Graph, and Twitter Cards

### 🔍 Explore & Search
- **Advanced Search**: Multi-criteria search with filters
- **Category Navigation**: Event categories with visual icons
- **Map Integration**: Location-based discovery
- **Side Quest**: AI-powered recommendations
- **Infinite Scroll**: Performance-optimized content loading
- **Real-time Filters**: Dynamic content filtering

### 👤 User Profiles
- **Personal Profiles**: Individual user profiles with preferences
- **Business Profiles**: Enhanced profiles for organizations
- **Account Switching**: Seamless switching between account types
- **Profile Verification**: Trust and safety verification system

### 🎯 Core Systems (Architecture Ready)
- **Listings System**: Events, classes, and rentals management
- **Calendar Integration**: Personal life calendar system
- **Messaging Platform**: Real-time communication system
- **Payment Processing**: Stripe Connect integration ready
- **Review System**: Rating and review functionality
- **Booking Management**: Complete reservation system
- **Notification Engine**: Multi-channel notifications

## 🛠 Technology Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom component library with Heroicons
- **Forms**: React Hook Form with Zod validation
- **State Management**: Zustand for global state
- **HTTP Client**: Native fetch with proper error handling
- **Toast Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js with Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5 with multiple providers
- **File Storage**: AWS S3 integration ready
- **Email Service**: Email provider integration ready
- **Payment Processing**: Stripe Connect ready
- **Real-time**: WebSocket support ready

### Development & DevOps
- **Package Manager**: npm
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier (ready to configure)
- **Git Hooks**: Husky with lint-staged (ready to configure)
- **Environment Management**: dotenv
- **Database Management**: Prisma migrations
- **Type Generation**: Prisma Client auto-generation

### Infrastructure Ready
- **CDN**: Cloudflare/AWS CloudFront ready
- **Monitoring**: Application monitoring ready
- **Analytics**: User analytics tracking ready
- **Error Tracking**: Error monitoring ready
- **Performance**: Web Vitals tracking ready

## 🏗 Architecture

### File Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages group
│   │   ├── signin/        # Sign in page
│   │   └── signup/        # Sign up page
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── listings/      # Listings management
│   │   ├── messages/      # Messaging system
│   │   └── payments/      # Payment processing
│   ├── explore/           # Discovery and search
│   ├── my-business/       # Business dashboard
│   ├── my-life/          # Personal calendar
│   └── profile/           # User profiles
├── components/            # Reusable React components
│   ├── auth/             # Authentication components
│   ├── explore/          # Discovery components
│   ├── layout/           # Layout components
│   ├── ui/               # Base UI components
│   └── forms/            # Form components
├── lib/                  # Utility libraries
│   ├── auth.ts           # NextAuth configuration
│   ├── auth-utils.ts     # Authentication utilities
│   ├── prisma.ts         # Database client
│   └── utils.ts          # General utilities
├── types/                # TypeScript type definitions
├── hooks/                # Custom React hooks
├── store/                # Global state management
└── utils/                # Helper utilities
```

### Design Patterns
- **Component Composition**: Reusable, composable UI components
- **Server Components**: Leverage Next.js 15 server components
- **Client Components**: Strategic client-side interactivity
- **API Route Handlers**: RESTful API design with proper HTTP methods
- **Middleware**: Route protection and request processing
- **Type-Safe APIs**: End-to-end type safety with TypeScript

## 🗄 Database Schema

### Core Models
- **User**: Personal and business user accounts
- **BusinessProfile**: Extended business account information
- **Listing**: Events, classes, and rentals
- **Booking**: Reservation and booking management
- **Message**: Real-time messaging system
- **Review**: Rating and review system
- **Payment**: Transaction and payment tracking
- **Notification**: Multi-channel notification system

### Key Features
- **Audit Logging**: Complete action tracking
- **Soft Deletes**: Data preservation with logical deletion
- **Timestamps**: Automatic created/updated tracking
- **Relationships**: Proper foreign key relationships
- **Indexes**: Optimized query performance
- **Enums**: Type-safe status and category management

## 🔒 Authentication System

### NextAuth.js v5 Configuration
- **Providers**: Google OAuth, Email/Password credentials
- **Session Strategy**: JWT with secure token management
- **Callbacks**: Custom user data persistence
- **Pages**: Custom authentication UI
- **Events**: Audit logging for security

### Security Features
- **Password Hashing**: bcryptjs with salt rounds
- **Rate Limiting**: Brute force protection
- **Email Verification**: Secure token-based verification
- **Session Management**: Secure JWT with refresh tokens
- **CSRF Protection**: Built-in CSRF protection
- **Secure Cookies**: HTTPOnly, Secure, SameSite cookies

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Google OAuth credentials (optional)
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Environment Variables

### Required Variables
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/connect"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Optional: Additional Services
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
AWS_S3_BUCKET="your-bucket-name"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Users
- `PUT /api/users/business-profile` - Update business profile
- `POST /api/users/switch-account-type` - Switch account type

### Listings (Ready for Implementation)
- `GET /api/listings` - Get listings with filters
- `POST /api/listings` - Create new listing
- `PUT /api/listings/[id]` - Update listing
- `DELETE /api/listings/[id]` - Delete listing

### Payments (Ready for Implementation)
- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/webhook` - Stripe webhook

## 🧩 Component Structure

### UI Components (`/components/ui/`)
- **Button**: Versatile button with variants and loading states
- **Input**: Form input with validation and error states
- **Label**: Accessible form labels
- **Alert**: Status messages with variants
- **Checkbox**: Custom checkbox with labels
- **LoadingSpinner**: Reusable loading indicator
- **Divider**: Section dividers with optional text

### Layout Components (`/components/layout/`)
- **Header**: Navigation with authentication state
- **Footer**: Site footer with links
- **MobileNav**: Mobile navigation drawer
- **AppLayout**: Main application layout wrapper

### Feature Components
- **Auth**: Authentication forms and flows
- **Explore**: Discovery and search components
- **Listings**: Event and listing components
- **Forms**: Business profile and other forms

## 💻 Development

### Available Scripts
```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with sample data
npm run db:studio    # Open Prisma Studio

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

### Development Guidelines
- **TypeScript**: Strict mode enabled, no `any` types
- **Components**: Functional components with proper typing
- **Hooks**: Custom hooks for reusable logic
- **Error Handling**: Comprehensive error boundaries and handling
- **Performance**: Optimized with React best practices
- **Accessibility**: WCAG compliant components

## 🚀 Deployment

### Production Considerations
- **Environment**: Set NODE_ENV=production
- **Database**: Use production PostgreSQL instance
- **Secrets**: Secure secret management
- **Performance**: Enable all Next.js optimizations
- **Monitoring**: Set up error tracking and analytics
- **CDN**: Configure static asset delivery

### Deployment Platforms
- **Vercel**: Optimized for Next.js applications
- **AWS**: Full infrastructure control
- **Google Cloud**: Comprehensive cloud platform
- **Railway**: Simple PostgreSQL + app deployment

## 📈 Roadmap

### Phase 1 (Completed)
- ✅ Project setup and configuration
- ✅ Database schema design
- ✅ Authentication system
- ✅ Core UI components
- ✅ Landing page
- ✅ Explore functionality
- ✅ Enhanced auth pages

### Phase 2 (Next)
- 🔄 Listings management system
- 🔄 Payment integration
- 🔄 Calendar system
- 🔄 Business dashboard

### Phase 3 (Future)
- 📋 Messaging system
- 📋 Review and rating system
- 📋 Advanced search and filtering
- 📋 Mobile app development

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

### Code Standards
- Follow TypeScript strict mode
- Use Prettier for formatting
- Write meaningful commit messages
- Include tests for new features
- Update documentation

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation wiki

---

**Built with ❤️ using Next.js 15, TypeScript, and modern web technologies.**