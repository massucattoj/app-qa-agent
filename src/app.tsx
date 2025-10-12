import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/login'
import { RegisterPage } from './pages/register'
import { RoomsPage } from './pages/rooms'
import { Room } from './pages/room'
import { RecordRoomAudio } from './pages/record-room-audio'

const queryClient = new QueryClient()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<LoginPage />} path="/login" />
          <Route element={<RegisterPage />} path="/register" />
          <Route element={<RoomsPage />} path="/rooms" />
          <Route element={<Room />} path="/room/:roomId" />
          <Route element={<RecordRoomAudio />} path="/room/:roomId/audio" />
          {/* Redirect root to login */}
          <Route element={<LoginPage />} index />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
