import { useRef, useState } from 'react'
import { Navigate, useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoutConfirmation } from '@/components/logout-confirmation'
import { env } from '@/lib/env'
import { useAuthStore } from '@/stores/auth-store'

const isRecordingSupported =
  !!navigator.mediaDevices &&
  typeof navigator.mediaDevices.getUserMedia === 'function' &&
  typeof window.MediaRecorder === 'function'

type RoomParams = {
  roomId: string
}

export function RecordRoomAudio() {
  const params = useParams<RoomParams>()
  const navigate = useNavigate()
  const { token, logout } = useAuthStore()
  const [isRecording, setIsRecording] = useState(false)
  const [showLogoutDialog, setShowLogoutDialog] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const recorder = useRef<MediaRecorder | null>(null)
  const intervalRef = useRef<NodeJS.Timeout>(null)

  function stopRecording() {
    setIsRecording(false)

    if (recorder.current && recorder.current.state !== 'inactive') {
      recorder.current.stop()
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  async function uploadAudio(audio: Blob) {
    const formData = new FormData()

    formData.append('file', audio, 'audio.webm')

    const response = await fetch(
      `${env.VITE_API_BASE_URL}/rooms/${params.roomId}/audio`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      }
    )

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json()
    console.log(result)
  }

  function createRecorder(audio: MediaStream) {
    recorder.current = new MediaRecorder(audio, {
      mimeType: 'audio/webm',
      audioBitsPerSecond: 64_000,
    })

    // If we have the recorder, we can upload the audio
    recorder.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        uploadAudio(event.data)
      }
    }

    recorder.current.onstart = () => {
      console.log('Recording started!')
    }

    recorder.current.onstop = () => {
      console.log('Recording stopped/paused')
    }

    recorder.current.start()
  }

  async function startRecording() {
    if (!isRecordingSupported) {
      alert('Your browser does not support recording')
      return
    }

    setIsRecording(true)

    const audio = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44_100,
      },
    })

    createRecorder(audio)

    intervalRef.current = setInterval(() => {
      recorder.current?.stop()

      createRecorder(audio)
    }, 5000)
  }

  function handleLogoutClick() {
    setShowLogoutDialog(true)
  }

  async function handleLogoutConfirm() {
    setIsLoggingOut(true)
    try {
      logout()
      navigate('/login')
    } finally {
      setIsLoggingOut(false)
      setShowLogoutDialog(false)
    }
  }

  function handleLogoutCancel() {
    setShowLogoutDialog(false)
  }

  if (!params.roomId) {
    return <Navigate replace to="/" />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with navigation */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to={`/room/${params.roomId}`}>
            <Button variant="outline">
              <ArrowLeft className="mr-2 size-4" />
              Back to Questions
            </Button>
          </Link>
          <Button onClick={handleLogoutClick} variant="outline">
            <LogOut className="mr-2 size-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main content - centered */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Record Audio</h1>
            <p className="text-muted-foreground">
              Record audio for AI transcription and analysis
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            {isRecording ? (
              <Button onClick={stopRecording} size="lg" variant="destructive">
                Stop Recording
              </Button>
            ) : (
              <Button onClick={startRecording} size="lg">
                Start Recording
              </Button>
            )}
            
            <div className="text-center">
              {isRecording ? (
                <div className="flex items-center gap-2 text-green-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Recording...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>Ready to record</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmation
        isOpen={showLogoutDialog}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
        isLoading={isLoggingOut}
      />
    </div>
  )
}
