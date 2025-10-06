# Let Me Ask Agents - Web Frontend

A modern React application for managing and joining rooms, built with TypeScript and modern web technologies.

## 🚀 Features

- **Room Management**: Browse and join available rooms
- **Real-time Data**: Efficient data fetching with TanStack Query
- **Modern UI**: Beautiful interface using shadcn/ui components
- **Type Safety**: Full TypeScript support
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Client-side Routing**: Smooth navigation with React Router

## 🛠️ Tech Stack

- **React 19** - UI library with latest features
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **TanStack Query** - Server state management and caching
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
web/
├── src/
│   ├── components/
│   │   └── ui/            # Reusable UI components (shadcn/ui)
│   ├── pages/             # Page components
│   │   ├── create-room.tsx # Home page with room list
│   │   └── room.tsx       # Individual room page
│   ├── lib/
│   │   └── utils.ts       # Utility functions
│   ├── app.tsx            # Main app component with routing
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json
├── vite.config.ts         # Vite configuration
└── tsconfig.json          # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

## 📱 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally

## 🎨 UI Components

This project uses shadcn/ui components built on top of Radix UI primitives:

### Available Components

- **Button** - Customizable button with variants
- **Icons** - Lucide React icons (Loader2, etc.)

### Adding New Components

```bash
npx shadcn@latest add [component-name]
```

## 🔧 Key Features Explained

### Data Fetching with TanStack Query

The application uses TanStack Query for efficient server state management:

```typescript
const { data, isLoading } = useQuery({
  queryKey: ["get-rooms"],
  queryFn: async () => {
    const response = await fetch("http://localhost:3333/rooms");
    return response.json();
  },
});
```

**Benefits:**

- **Automatic caching** - Reduces unnecessary API calls
- **Background updates** - Keeps data fresh automatically
- **Loading states** - Built-in loading and error handling
- **Optimistic updates** - Better user experience

### Client-side Routing

React Router provides smooth navigation without page reloads:

```typescript
<Routes>
  <Route element={<CreateRoom />} index />
  <Route element={<Room />} path="/room/:roomId" />
</Routes>
```

**Benefits:**

- **Faster navigation** - No full page reloads
- **Preserved state** - React state persists between routes
- **Better UX** - Smooth transitions and loading states

### Modern React Patterns

- **React 19** - Latest React features and improvements
- **TypeScript** - Full type safety across the application
- **Custom hooks** - Reusable logic and state management
- **Component composition** - Modular and maintainable code

## 🎯 Pages

### Home Page (`/`)

- Lists all available rooms
- Shows loading spinner while fetching data
- Each room is a clickable link to join

### Room Page (`/room/:roomId`)

- Displays individual room details
- Handles invalid room IDs with redirect

## 🎨 Styling

The project uses Tailwind CSS for styling:

- **Utility-first** - Rapid UI development
- **Responsive design** - Mobile-first approach
- **Custom design system** - Consistent spacing and colors
- **Dark mode ready** - Built-in dark mode support

## 🔧 Development

### Code Quality

- **Biome** - Fast linting and formatting
- **TypeScript** - Compile-time type checking
- **ESLint** - Code quality rules

### File Naming

- Components: PascalCase (`CreateRoom.tsx`)
- Pages: kebab-case (`create-room.tsx`)
- Utilities: camelCase (`utils.ts`)

## 🌐 API Integration

The frontend communicates with a backend API:

- **Base URL**: `http://localhost:3333`
- **Endpoints**:
  - `GET /rooms` - Fetch all available rooms

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_URL=http://localhost:3333
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run the linter (`npm run lint`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is part of the Let Me Ask Agents application.
