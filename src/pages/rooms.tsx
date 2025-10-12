import { useAuthStore } from '@/stores/auth-store'
import { RoomList } from '@/components/room-list'
import { CreateRoomForm } from '@/components/create-room-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useNavigate } from 'react-router-dom'

export function RoomsPage() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Let Me Ask Agents</h1>
            <p className="text-muted-foreground">
              Welcome back, {user?.name}!
            </p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        {/* Create Room */}
        <Card>
          <CardHeader>
            <CardTitle>Create new room</CardTitle>
            <CardDescription>
              Start a new conversation room
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CreateRoomForm />
          </CardContent>
        </Card>

        {/* Recent Rooms */}
        <RoomList />
      </div>
    </div>
  )
}
