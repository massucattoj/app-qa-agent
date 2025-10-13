# Let Me Ask Agents

A modern Q&A application that allows users to create rooms, ask questions, and receive AI-powered answers. Features real-time audio recording capabilities for voice-based interactions.

## Overview

Let Me Ask Agents is a web application built with React and TypeScript that enables users to:

- Create and manage question rooms
- Submit text-based questions
- Record audio for voice-based interactions
- View and manage questions in real-time

The application uses a clean, modern interface with dark theme styling and responsive design.

## Features

- **Room Management**: Create rooms with custom names and descriptions
- **Question System**: Submit and view questions in real-time
- **Audio Recording**: Record audio clips for voice-based questions
- **Real-time Updates**: Live question updates using React Query
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Form Validation**: Client-side validation using Zod schemas
- **Type Safety**: Full TypeScript implementation

## Tech Stack

### Frontend

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation

### UI & Styling

- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Class Variance Authority** - Component variant management

### Development

- **Biome** - Linting and formatting
- **Ultracite** - Code quality tools
- **Vitest** - Unit testing framework
- **Testing Library** - React component testing utilities

## Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/massucattoj/app-qa-agent
cd app-qa-agent
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3333

# App Configuration
VITE_APP_NAME=Let Me Ask Agents
VITE_APP_VERSION=1.0.0
VITE_NODE_ENV=development
```

**Required Variables:**
- `VITE_API_BASE_URL`: Backend API URL (default: http://localhost:3333)

**Optional Variables:**
- `VITE_APP_NAME`: Application name (default: Let Me Ask Agents)
- `VITE_APP_VERSION`: Application version (default: 1.0.0)
- `VITE_NODE_ENV`: Environment mode (development/production/test)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, etc.)
│   ├── create-room-form.tsx
│   ├── question-form.tsx
│   ├── question-item.tsx
│   └── question-list.tsx
├── pages/              # Page components
│   ├── login.tsx
│   ├── register.tsx
│   ├── rooms.tsx
│   ├── room.tsx
│   └── record-room-audio.tsx
├── stores/              # State management
│   └── auth-store.ts   # Authentication store
├── http/               # API integration
│   ├── types/          # TypeScript types for API
│   └── use-*.ts        # React Query hooks
├── test/               # Test setup
│   └── setup.ts        # Test configuration
├── lib/                # Utility functions
└── app.tsx             # Main application component
```

## API Integration

The application integrates with a backend API for:

- Room creation and management
- Question submission and retrieval
- Audio file uploads

API endpoints:

- `POST /rooms` - Create new room
- `GET /rooms` - List all rooms
- `POST /rooms/:id/questions` - Submit question
- `GET /rooms/:id/questions` - Get room questions
- `POST /rooms/:id/audio` - Upload audio file

## Testing

The application includes comprehensive unit tests using Vitest and Testing Library:

### Test Coverage

- **Authentication Store** - Login/logout functionality
- **Login Form** - Form rendering and user interaction
- **Register Form** - Form rendering and user interaction
- **Component Tests** - UI component behavior

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure

Tests follow a consistent pattern:
- **Setup** - Mock dependencies and create test wrappers
- **Render** - Render components with necessary providers
- **Interact** - Simulate user interactions
- **Assert** - Verify expected behavior

## Browser Support

- Modern browsers with MediaRecorder API support
- Audio recording requires HTTPS in production
