<div align="center">


# 🚗 BLAR APP

<div align="center">

**AI-Powered Vehicle Diagnostics & Health Monitoring Platform**

[![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

[Features](#-features) • [Documentation](#-documentation) • [Getting Started](#-getting-started) • [Tech Stack](#-tech-stack) • [Architecture](#-architecture)

</div>

---

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
  - [Core Features](#core-features)
  - [AI-Powered Diagnostics](#ai-powered-diagnostics)
  - [Vehicle Management](#vehicle-management)
  - [Analytics & Insights](#analytics--insights)
  - [Security & Privacy](#security--privacy)
- [Documentation](#-documentation)
  - [General Usage Documentation](#general-usage-documentation)
  - [Developer Documentation](#developer-documentation)
  - [Documentation Structure](#documentation-structure)
- [Tech Stack](#-tech-stack)
  - [Frontend Framework](#frontend-framework)
  - [UI Libraries & Components](#ui-libraries--components)
  - [Animation & Motion](#animation--motion)
  - [Backend & Database](#backend--database)
  - [Development Tools](#development-tools)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Building for Production](#building-for-production)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
  - [System Architecture](#system-architecture)
  - [Component Architecture](#component-architecture)
  - [Data Flow](#data-flow)
- [Key Components](#-key-components)
- [Documentation Standards](#-documentation-standards)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**BLAR** is a cutting-edge AI-powered vehicle diagnostics and health monitoring platform that revolutionizes how car owners understand and maintain their vehicles. By combining advanced machine learning algorithms, real-time sound recognition, and comprehensive vehicle data analysis, BLAR provides unprecedented insights into vehicle health, age, and value.

### Mission Statement

BLAR empowers car owners to make informed decisions about their vehicles by providing:
- **Real-time health monitoring** through AI-powered sound recognition
- **Comprehensive vehicle profiles** combining mileage, history, and live data
- **Accurate market valuations** based on real-time market data
- **Proactive maintenance alerts** to prevent costly repairs
- **Detailed analytics** to optimize vehicle performance and efficiency

### Target Audiences

This documentation is designed for multiple reader personae:

1. **End Users** - Car owners seeking to understand and maintain their vehicles
2. **Developers** - Engineers integrating BLAR's API and SDK into their applications
3. **Product Managers** - Stakeholders understanding features and capabilities
4. **Technical Writers** - Contributors maintaining and expanding documentation

---

## ✨ Features

### Core Features

#### 🧠 AI-Powered Sound Recognition
BLAR's proprietary AI technology analyzes vehicle engine sounds to detect potential issues before they become serious problems. The system uses advanced machine learning algorithms trained on millions of vehicle sound patterns to achieve over 95% accuracy in detecting common automotive issues.

**Key Capabilities:**
- Real-time acoustic pattern analysis
- Automatic issue identification
- Comprehensive vehicle diagnostics
- Maintenance insights generation
- No special equipment required (uses smartphone microphone)

**Technical Details:**
- CNN-based deep learning model for sound classification
- Real-time audio processing pipeline
- Pattern recognition for engine, transmission, and exhaust systems
- Continuous learning and model improvement

#### 📊 Vehicle Health Scoring
BLAR calculates comprehensive health scores by analyzing multiple data points:

- **Mileage Analysis** - Understanding true vehicle wear
- **Registration History** - Verifying vehicle authenticity
- **Accident History** - Assessing structural integrity
- **Service Records** - Evaluating maintenance quality
- **Live Vehicle Data** - Real-time performance metrics

**Health Score Components:**
```
Health Score = f(
  Mileage Factor,
  Accident History,
  Service Quality,
  Current Performance,
  Age Factor
)
```

#### 🔍 VIN Scanning & Vehicle Profiles
Automated vehicle identification and profile creation through VIN (Vehicle Identification Number) scanning:

- Instant vehicle information retrieval
- Automatic profile generation
- Historical data aggregation
- Market value calculation
- Service history integration

#### 💰 Real-Time Market Valuation
BLAR provides live market value calculations based on:
- Current market trends
- Vehicle condition assessment
- Regional pricing variations
- Historical depreciation patterns
- Comparable vehicle analysis

### AI-Powered Diagnostics

#### Sound Analysis Engine
The sound recognition system processes audio signals through multiple stages:

```
Audio Input → Preprocessing → Feature Extraction → CNN Classification → Issue Detection → Recommendations
```

**Supported Issue Detection:**
- Engine problems (knocking, misfiring, timing issues)
- Transmission issues (gear problems, fluid issues)
- Brake system concerns (squealing, grinding)
- Exhaust problems (leaks, muffler issues)
- Cooling system issues
- Electrical system problems

#### Health Calculation Algorithm
BLAR's health calculation combines multiple factors:

1. **Base Health Score** (0-100)
   - Derived from vehicle age and mileage
   - Adjusted for vehicle make/model reliability

2. **History Adjustments**
   - Accident history impact (-5 to -20 points)
   - Service quality impact (+5 to +15 points)
   - Maintenance frequency impact (+3 to +10 points)

3. **Real-Time Performance**
   - Current diagnostic results
   - Recent sound analysis outcomes
   - Performance metrics

4. **Final Health Score**
   - Weighted combination of all factors
   - Normalized to 0-100 scale
   - Categorized: Excellent (90+), Good (75-89), Fair (60-74), Poor (<60)

### Vehicle Management

#### Vehicle Profile System
Comprehensive vehicle profiles include:

- **Basic Information**
  - Make, model, year, VIN
  - Color, trim level, options
  - Registration details

- **Historical Data**
  - Ownership history
  - Service records
  - Accident reports
  - Title status

- **Current Status**
  - Health score
  - Market value
  - Maintenance alerts
  - Performance metrics

#### Service History Tracking
- Upload and manage service records
- Automatic service reminder generation
- Cost tracking and analysis
- Service provider information
- Warranty tracking

### Analytics & Insights

#### Statistics Dashboard
Detailed analytics on:

- **Usage Statistics**
  - Miles driven per period
  - Fuel efficiency trends
  - Driving pattern analysis
  - Cost per mile calculations

- **Performance Metrics**
  - Health score trends over time
  - Maintenance cost analysis
  - Depreciation tracking
  - Value retention analysis

- **Driving Insights**
  - Efficiency recommendations
  - Fuel-saving opportunities
  - Maintenance optimization
  - Cost reduction strategies

#### Reporting System
- Comprehensive vehicle reports
- Maintenance recommendations
- Cost estimates for repairs
- Timeline for service needs
- Export capabilities (PDF, CSV)

### Security & Privacy

#### Data Protection
BLAR implements enterprise-grade security measures:

- **Encryption**
  - End-to-end encryption for sensitive data
  - TLS/SSL for data in transit
  - AES-256 for data at rest

- **Privacy Controls**
  - GDPR compliance
  - User data ownership
  - Right to access/deletion
  - No third-party data sharing

- **Authentication**
  - Secure user authentication
  - API key management
  - OAuth 2.0 support
  - Multi-factor authentication (MFA)

---

## 📚 Documentation

BLAR provides comprehensive documentation for both end users and developers, organized into two main categories:

### General Usage Documentation

Designed for car owners and end users, covering:

#### Getting Started
- Account creation and setup
- Adding your first vehicle
- Understanding the dashboard
- Basic navigation guide

**Quick Links:**
- [Getting Started Guide](/docs/getting-started)
- [Mobile App Features](/docs/mobile)
- [Troubleshooting Hub](/docs/troubleshooting)
- [FAQ](/docs/faq)

#### App Features

**Vehicle Management**
- [Adding Vehicles](/docs/vehicle-management/add)
- [VIN Scanning](/docs/vehicle-management/vin)
- [Vehicle Profiles](/docs/vehicle-management/profiles)

**Diagnostics & Health**
- [Sound Analysis](/docs/diagnostics/sound)
- [Health Scores](/docs/diagnostics/health)
- [Maintenance Alerts](/docs/diagnostics/alerts)
- [Health Calculation](/docs/Health-Calculation)

**Account & Settings**
- [Profile Management](/docs/account-settings/profile)
- [Privacy Controls](/docs/account-settings/privacy)
- [Notification Settings](/docs/account-settings/notifications)

#### Product Documentation
- [Mobile App](/docs/mobile)
- [AI Features](/docs/Sound-Recognition)
- [Market Value](/docs/analytics)
- [Statistics](/docs/analytics)
- [Reports](/docs/api-usage)

### Developer Documentation

Comprehensive technical documentation for developers integrating with BLAR:

#### API Documentation
- RESTful API reference
- Authentication and authorization
- Rate limiting and quotas
- Error handling
- Webhook configuration

**Key Endpoints:**
```
POST   /api/vehicles          - Add vehicle
GET    /api/vehicles/:id      - Get vehicle details
POST   /api/diagnostics       - Run diagnostics
GET    /api/health/:id        - Get health score
GET    /api/market-value/:id  - Get market value
POST   /api/webhooks          - Configure webhooks
```

#### SDK & Integration
- JavaScript/TypeScript SDK
- React components library
- Mobile SDK (iOS/Android)
- Integration examples
- Best practices

#### Technical Guides
- [Component Guidelines](/docs/Component-Guidelines)
- [Cloud Infrastructure](/docs/Cloud-Infrastructure)
- [CNN Model Architecture](/docs/CNN-Model)
- [Image Processing](/docs/Image-Processing)
- [Storage Systems](/docs/storage)
- [Monitoring & Analytics](/docs/monitoring)

#### Security
- [Security Overview](/docs/security)
- Authentication methods
- API key management
- Data encryption
- Compliance (GDPR, CCPA)

### Documentation Structure

```
/docs
├── getting-started/          # Onboarding guides
├── vehicle-management/       # Vehicle features
│   ├── add/
│   ├── vin/
│   └── profiles/
├── diagnostics/              # Diagnostic features
│   ├── sound/
│   ├── health/
│   └── alerts/
├── account-settings/         # User settings
│   ├── profile/
│   ├── privacy/
│   └── notifications/
├── developer/                # Developer resources
│   └── changelog/
├── Component-Guidelines/     # Component standards
├── Cloud-Infrastructure/    # Infrastructure docs
├── CNN-Model/                # AI model docs
├── Image-Processing/         # Image processing docs
├── Sound-Recognition/        # Sound AI docs
├── Health-Calculation/       # Health algorithm docs
├── troubleshooting/          # Support resources
├── faq/                      # Frequently asked questions
└── changelog/                # Version history
```

---

## 🛠 Tech Stack

### Frontend Framework

<div align="center">

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 15.4.5 | React framework with SSR, routing, and optimization |
| **React** | 19.1.0 | UI library for building interactive interfaces |
| **TypeScript** | 5.0 | Type-safe JavaScript for better developer experience |

</div>

**Why Next.js?**
- Server-side rendering (SSR) for improved SEO
- Automatic code splitting and optimization
- Built-in API routes
- Image optimization
- File-based routing system

### UI Libraries & Components

<div align="center">

| Library | Purpose |
|---------|---------|
| **Radix UI** | Accessible, unstyled component primitives |
| **Headless UI** | Unstyled, accessible UI components |
| **Lucide React** | Beautiful, customizable icon library |
| **React Icons** | Popular icon library with multiple sets |

</div>

**Component System:**
- Modular, reusable components
- Consistent design system
- Accessibility-first approach
- Responsive design patterns

### Animation & Motion

<div align="center">

| Library | Purpose |
|---------|---------|
| **Framer Motion** | Production-ready motion library for React |
| **GSAP** | Professional-grade animation library |
| **Lenis** | Smooth scrolling library |
| **Motion** | Additional motion utilities |

</div>

**Animation Features:**
- Smooth page transitions
- Scroll-triggered animations
- Interactive micro-interactions
- Performance-optimized animations

### Backend & Database

<div align="center">

| Technology | Purpose |
|------------|---------|
| **Supabase** | Backend-as-a-Service (BaaS) for database and auth |
| **Next.js API Routes** | Serverless API endpoints |

</div>

**Data Management:**
- PostgreSQL database via Supabase
- Real-time data synchronization
- User authentication and authorization
- File storage capabilities

### 3D & Graphics

<div align="center">

| Library | Purpose |
|---------|---------|
| **Three.js** | 3D graphics library |
| **React Three Fiber** | React renderer for Three.js |
| **OGL** | Minimal WebGL library |

</div>

### Development Tools

<div align="center">

| Tool | Purpose |
|------|---------|
| **ESLint** | Code linting and quality |
| **Tailwind CSS** | Utility-first CSS framework |
| **PostCSS** | CSS processing and optimization |
| **TypeScript** | Static type checking |

</div>

### Styling & Design

- **Tailwind CSS 4.0** - Utility-first CSS framework
- **CSS Modules** - Scoped styling
- **Custom CSS** - Component-specific styles
- **Responsive Design** - Mobile-first approach

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher (or yarn/pnpm)
- **Git** for version control
- **Code Editor** (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/blar-landing-page.git
   cd blar-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_API_URL=your_api_url
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Development

#### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

#### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the component guidelines
   - Write TypeScript types
   - Add appropriate styling
   - Test your changes

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

4. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

### Building for Production

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

3. **Deploy to Vercel** (Recommended)
   ```bash
   vercel
   ```

   Or connect your GitHub repository to Vercel for automatic deployments.

---

## 📁 Project Structure

```
blar-landing-page/
├── public/                    # Static assets
│   ├── App-Images/           # Application screenshots
│   ├── BLAR-Logos/           # Brand assets
│   ├── Misc-Images/          # Additional images
│   ├── Slider-Logos/         # Partner/tech logos
│   └── Timeline-Images/      # Timeline graphics
│
├── src/
│   ├── app/                  # Next.js app directory
│   │   ├── about/           # About page
│   │   ├── contact/          # Contact page
│   │   ├── docs/            # Documentation pages
│   │   │   ├── account-settings/
│   │   │   ├── diagnostics/
│   │   │   ├── vehicle-management/
│   │   │   ├── developer/
│   │   │   └── ...
│   │   ├── howitworks/      # How it works page
│   │   ├── privacy/         # Privacy policy
│   │   ├── support/         # Support page
│   │   ├── api/             # API routes
│   │   │   └── submit-form/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   │
│   ├── components/          # React components
│   │   ├── auth/            # Authentication components
│   │   ├── docs/            # Documentation components
│   │   ├── ui/              # Reusable UI components
│   │   ├── Header.tsx       # Site header
│   │   ├── Footer.tsx       # Site footer
│   │   ├── Hero.tsx         # Hero section
│   │   ├── Features.tsx     # Features section
│   │   ├── HowItWorks.tsx   # How it works section
│   │   └── ...
│   │
│   ├── lib/                 # Utility libraries
│   │   ├── google-forms.ts  # Google Forms integration
│   │   ├── google-forms-api.ts
│   │   └── utils.ts         # Utility functions
│   │
│   ├── data/                # Static data
│   │   └── docContentSearchEntries.ts
│   │
│   └── types/               # TypeScript type definitions
│       └── docs.ts
│
├── cache/                   # Build cache
├── node_modules/            # Dependencies
├── .gitignore              # Git ignore rules
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
├── postcss.config.mjs      # PostCSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

---

## 🏗 Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Layer                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Web App    │  │  Mobile App  │  │  API Clients │      │
│  │  (Next.js)   │  │  (React)     │  │  (SDK)       │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
└─────────┼──────────────────┼──────────────────┼─────────────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────┐
│                    API Gateway Layer                      │
│  ┌──────────────────────────────────────────────────┐   │
│  │         Next.js API Routes / Supabase            │   │
│  │  - Authentication & Authorization                 │   │
│  │  - Request Validation                             │   │
│  │  - Rate Limiting                                  │   │
│  └──────────────────────────────────────────────────┘   │
└────────────────────────────┼─────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────┐
│                    Service Layer                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Vehicle    │  │  Diagnostics│  │   Analytics  │    │
│  │   Service   │  │   Service   │  │   Service    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Sound AI   │  │   Market    │  │   Storage    │    │
│  │   Service   │  │   Service   │  │   Service    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└────────────────────────────┼─────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────┐
│                    Data Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  PostgreSQL  │  │   File      │  │   Cache      │    │
│  │  (Supabase)  │  │   Storage   │  │   (Redis)    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└────────────────────────────────────────────────────────────┘
```

### Component Architecture

```
App Layout
├── Header
│   ├── Navigation
│   ├── Logo
│   └── Auth Buttons
│
├── Main Content
│   ├── Hero Section
│   ├── Features Section
│   ├── How It Works
│   ├── Statistics
│   ├── Testimonials
│   └── FAQ
│
└── Footer
    ├── Links
    ├── Social Media
    └── Legal

Documentation Layout
├── Sidebar Navigation
│   ├── General Usage
│   └── Developer Docs
│
├── Content Area
│   ├── Breadcrumbs
│   ├── Page Content
│   └── Related Links
│
└── Search & Filters
```

### Data Flow

```
User Action
    │
    ├─→ Frontend Component
    │       │
    │       ├─→ State Management (React State/Context)
    │       │
    │       └─→ API Call (fetch/axios)
    │               │
    │               ├─→ Next.js API Route
    │               │       │
    │               │       ├─→ Supabase Client
    │               │       │       │
    │               │       │       └─→ PostgreSQL Database
    │               │       │
    │               │       └─→ External APIs (if needed)
    │               │
    │               └─→ Response Handling
    │                       │
    │                       └─→ UI Update
```

---

## 🧩 Key Components

### Core Components

#### Header Component
- Responsive navigation menu
- Mobile hamburger menu
- Authentication state management
- Active route highlighting

#### Hero Section
- Animated text effects
- Call-to-action buttons
- App preview images
- Responsive layout

#### Features Section
- Grid-based feature cards
- Icon-based visual hierarchy
- Hover animations
- Responsive design

#### Documentation Layout
- Collapsible sidebar navigation
- Search functionality
- Breadcrumb navigation
- Dark/light theme support
- Tab-based content organization

### UI Components

Located in `src/components/ui/`:

- **Button** - Consistent button styling
- **Input** - Form input components
- **Textarea** - Multi-line text input
- **Label** - Form labels
- **Avatar** - User avatar components
- **Timeline** - Timeline visualization
- **Bento Grid** - Grid layout component
- **Infinite Slider** - Carousel component
- **Magic Text** - Animated text effects
- **Gradient Blur BG** - Background effects

---

## 📖 Documentation Standards

This project follows industry best practices for technical documentation:

### Documentation Principles

1. **Clarity & Accessibility**
   - Write in clear, concise language
   - Avoid unnecessary jargon
   - Use examples and code snippets
   - Include visual aids (diagrams, screenshots)

2. **Audience Awareness**
   - **End Users**: Simple, step-by-step guides
   - **Developers**: Technical details, API references, code examples
   - **Product Managers**: Feature overviews, use cases, business value

3. **Documentation Types**
   - **Getting Started Guides**: Onboarding new users
   - **Feature Documentation**: Detailed feature explanations
   - **API Documentation**: Technical reference for developers
   - **Tutorials**: Step-by-step learning paths
   - **Troubleshooting**: Problem-solving guides
   - **FAQs**: Common questions and answers

4. **Visual Communication**
   - Architecture diagrams (ASCII/text-based)
   - Flow charts for processes
   - Component hierarchy diagrams
   - Data flow visualizations

5. **Maintenance & Iteration**
   - Regular updates with feature releases
   - Version control for documentation
   - Feedback collection mechanisms
   - Continuous improvement process

### Documentation as Part of Development

Documentation is treated as a first-class citizen in the development process:

- **Pre-Development**: Requirements and specifications documented
- **During Development**: Inline code comments and component documentation
- **Post-Development**: Feature documentation and user guides
- **Release Process**: Changelog updates and migration guides

### Documentation Structure Standards

Each documentation page should include:

1. **Title & Description** - Clear heading and overview
2. **Prerequisites** - What users need before starting
3. **Step-by-Step Instructions** - Clear, numbered steps
4. **Code Examples** - Syntax-highlighted code blocks
5. **Visual Aids** - Screenshots, diagrams, or videos
6. **Troubleshooting** - Common issues and solutions
7. **Related Links** - Links to related documentation

---

## 🤝 Contributing

We welcome contributions to the BLAR Landing Page project! Here's how you can help:

### Contribution Guidelines

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
   - Follow the code style guidelines
   - Write or update tests
   - Update documentation as needed
4. **Commit your changes** (`git commit -m 'feat: add amazing feature'`)
5. **Push to the branch** (`git push origin feature/amazing-feature`)
6. **Open a Pull Request**

### Code Style

- Follow TypeScript best practices
- Use ESLint for code quality
- Write meaningful commit messages
- Add comments for complex logic
- Follow the existing component structure

### Documentation Contributions

When contributing to documentation:

- Follow the documentation standards outlined above
- Use clear, accessible language
- Include code examples where relevant
- Add diagrams for complex concepts
- Test all code examples
- Update the table of contents if adding new sections

---

## 📄 License

This project is proprietary software. All rights reserved.

---

## 🔗 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)

---

<div align="center">

**Built with ❤️ by the BLAR Team**

[Website](https://blar.com) • [Documentation](/docs) • [Support](/support) • [Privacy Policy](/privacy)

</div>
