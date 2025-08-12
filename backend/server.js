const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
  model: process.env.GEMINI_MODEL || "gemini-2.0-flash-live-001" 
});

// System instructions for Revolt Motors
const systemInstructions = process.env.SYSTEM_INSTRUCTIONS || 
  "You are an expert assistant for Revolt Motors. Only answer questions related to Revolt Motors, its products, services, and support. Do not discuss topics unrelated to Revolt Motors. Be helpful, informative, and conversational.";

// Store active conversations
const activeConversations = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Initialize new conversation
  socket.on('start_conversation', async () => {
    try {
      const chat = model.startChat({
        history: [
          {
            role: "user",
            parts: [{ text: systemInstructions }]
          },
          {
            role: "model",
            parts: [{ text: "I understand. I am your Revolt Motors assistant. How can I help you today?" }]
          }
        ]
      });

      activeConversations.set(socket.id, { chat, isSpeaking: false });
      
      socket.emit('conversation_started', {
        message: "Conversation started. I'm ready to help you with Revolt Motors questions!"
      });
    } catch (error) {
      console.error('Error starting conversation:', error);
      socket.emit('error', { message: 'Failed to start conversation' });
    }
  });

  // Handle audio input from client
  socket.on('audio_input', async (data) => {
    try {
      const conversation = activeConversations.get(socket.id);
      if (!conversation) {
        socket.emit('error', { message: 'No active conversation' });
        return;
      }

      // Stop any ongoing speech
      conversation.isSpeaking = false;
      socket.emit('stop_speaking');

      // For now, we'll use a placeholder message since audio processing needs proper Gemini Live API setup
      // In production, this would use the proper audio format for gemini-2.5-flash-preview-native-audio-dialog
      // The audio format should be:
      // - MIME type: audio/wav, audio/mp3, or audio/webm
      // - Base64 encoded audio data
      // - Proper Gemini Live API format for native audio dialog
      const result = await conversation.chat.sendMessage("I received your voice message. I'm here to help you with Revolt Motors questions. What would you like to know about our electric vehicles, services, or support?");
      const response = await result.response;
      const text = response.text();

      // Send text response back to client
      socket.emit('ai_response', {
        text: text,
        timestamp: new Date().toISOString()
      });

      // Update conversation state
      conversation.isSpeaking = true;

    } catch (error) {
      console.error('Error processing audio:', error);
      socket.emit('error', { message: 'Audio processing is being set up. Please use text input for now, or try again later.' });
    }
  });

  // Handle text input (fallback)
  socket.on('text_input', async (data) => {
    try {
      const conversation = activeConversations.get(socket.id);
      if (!conversation) {
        socket.emit('error', { message: 'No active conversation' });
        return;
      }

      // Stop any ongoing speech
      conversation.isSpeaking = false;
      socket.emit('stop_speaking');

      // Send text message to Gemini
      const result = await conversation.chat.sendMessage(data.text);
      const response = await result.response;
      const text = response.text();

      // Send response back to client
      socket.emit('ai_response', {
        text: text,
        timestamp: new Date().toISOString()
      });

      // Update conversation state
      conversation.isSpeaking = true;

    } catch (error) {
      console.error('Error processing text:', error);
      socket.emit('error', { message: 'Failed to process text input' });
    }
  });

  // Handle interruption
  socket.on('interrupt', () => {
    const conversation = activeConversations.get(socket.id);
    if (conversation) {
      conversation.isSpeaking = false;
      socket.emit('stop_speaking');
    }
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    activeConversations.delete(socket.id);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    activeConnections: activeConversations.size
  });
});

// API info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    model: process.env.GEMINI_MODEL,
    systemInstructions: systemInstructions,
    version: '1.0.0'
  });
});

const PORT = process.env.PORT || 8000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Frontend should connect to: http://localhost:${PORT}`);
  console.log(`🔧 Health check: http://localhost:${PORT}/health`);
  console.log(`ℹ️  API info: http://localhost:${PORT}/api/info`);
});
