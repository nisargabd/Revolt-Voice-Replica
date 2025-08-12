import React, { useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'
import './App.css'

function App() {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [conversation, setConversation] = useState([])
  const [status, setStatus] = useState('Disconnected')
  
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const streamRef = useRef(null)

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:8000')
    
    newSocket.on('connect', () => {
      setIsConnected(true)
      setStatus('Connected')
      console.log('Connected to server')
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
      setStatus('Disconnected')
      console.log('Disconnected from server')
    })

    newSocket.on('conversation_started', (data) => {
      setConversation(prev => [...prev, {
        type: 'ai',
        text: data.message,
        timestamp: new Date().toISOString()
      }])
      setStatus('Ready to chat')
    })

    newSocket.on('ai_response', (data) => {
      setConversation(prev => [...prev, {
        type: 'ai',
        text: data.text,
        timestamp: data.timestamp
      }])
      setIsSpeaking(true)
      setStatus('AI is speaking...')
      
      // Simulate AI speaking (in real implementation, this would be text-to-speech)
      setTimeout(() => {
        setIsSpeaking(false)
        setStatus('Ready to chat')
      }, 3000)
    })

    newSocket.on('stop_speaking', () => {
      setIsSpeaking(false)
      setStatus('Ready to chat')
    })

    newSocket.on('error', (data) => {
      setStatus(`Error: ${data.message}`)
      console.error('Server error:', data.message)
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [])

  const startConversation = () => {
    if (socket && isConnected) {
      socket.emit('start_conversation')
      setStatus('Starting conversation...')
    }
  }

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      })
      
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const arrayBuffer = await audioBlob.arrayBuffer()
        const base64Audio = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
        
        if (socket && isConnected) {
          socket.emit('audio_input', { audioData: base64Audio })
          setStatus('Processing audio...')
        }
      }

      mediaRecorder.start()
      setIsListening(true)
      setStatus('Listening...')
      
      // Stop recording after 5 seconds
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          mediaRecorder.stop()
          setIsListening(false)
        }
      }, 5000)

    } catch (error) {
      console.error('Error accessing microphone:', error)
      setStatus('Error accessing microphone')
    }
  }

  const stopListening = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop()
      setIsListening(false)
      setStatus('Processing...')
    }
  }

  const interrupt = () => {
    if (socket && isConnected) {
      socket.emit('interrupt')
      setStatus('Interrupted')
    }
  }

  const sendTextMessage = (text) => {
    if (socket && isConnected && text.trim()) {
      socket.emit('text_input', { text: text.trim() })
      setConversation(prev => [...prev, {
        type: 'user',
        text: text.trim(),
        timestamp: new Date().toISOString()
      }])
      setStatus('Processing text...')
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Revolt Motors - Voice Chat</h1>
        <div className="status-indicator">
          Status: <span className={`status ${status.toLowerCase().replace(/\s+/g, '-')}`}>
            {status}
          </span>
        </div>
      </header>

      <main className="chat-container">
        <div className="chat-area">
          {conversation.length === 0 ? (
            <div className="welcome-message">
              <p>Welcome to Revolt Motors Voice Chat!</p>
              <p>Click "Start Conversation" to begin, then use the microphone to ask questions about Revolt Motors.</p>
            </div>
          ) : (
            conversation.map((message, index) => (
              <div key={index} className={`message ${message.type}`}>
                <div className="message-content">
                  <span className="message-type">{message.type === 'ai' ? 'AI' : 'You'}</span>
                  <p>{message.text}</p>
                  <span className="timestamp">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="controls">
          {!isConnected ? (
            <button className="connect-btn" onClick={() => window.location.reload()}>
              Reconnect
            </button>
          ) : conversation.length === 0 ? (
            <button className="start-btn" onClick={startConversation}>
              Start Conversation
            </button>
          ) : (
            <>
              <button 
                className={`mic-btn ${isListening ? 'listening' : ''}`}
                onClick={isListening ? stopListening : startListening}
                disabled={isSpeaking}
              >
                {isListening ? '🛑 Stop' : '🎤 Listen'}
              </button>
              
              <button 
                className="interrupt-btn"
                onClick={interrupt}
                disabled={!isSpeaking}
              >
                ⏸️ Interrupt
              </button>
              
              <button 
                className="speaker-btn"
                onClick={() => setStatus('Replaying audio...')}
                disabled={!isSpeaking}
              >
                🔊 Replay
              </button>
            </>
          )}
        </div>

        <div className="text-input">
          <input
            type="text"
            placeholder="Or type your message here..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                sendTextMessage(e.target.value)
                e.target.value = ''
              }
            }}
            disabled={!isConnected || conversation.length === 0}
          />
          <button 
            onClick={(e) => {
              const input = e.target.previousElementSibling
              sendTextMessage(input.value)
              input.value = ''
            }}
            disabled={!isConnected || conversation.length === 0}
          >
            Send
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
