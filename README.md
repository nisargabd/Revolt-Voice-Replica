# Revolt Motors Voice Chat Replica

A real-time, conversational voice interface using the Gemini Live API, replicating the functionality of the Revolt Motors chatbot.

## 🎯 Project Overview

This project builds a voice chat application that mirrors the Revolt Motors voice chatbot experience, featuring:
- Real-time voice conversations with AI
- Interruption handling (stop AI mid-speech)
- Low latency responses (1-2 seconds)
- Revolt Motors focused conversations only
- Clean, responsive interface

## 🏗️ Tech Stack

### Backend
- **Node.js** with **Express.js**
- **Socket.IO** for real-time communication
- **Google Generative AI** (Gemini Live API)
- **Server-to-server architecture** as required by Gemini Live API

### Frontend
- **React 18** with **Vite**
- **Socket.IO Client** for real-time communication
- **Web Audio API** for microphone access
- **Modern CSS** with responsive design

## 📁 Project Structure

```
revolt-voice-replica/
├── backend/                 # Express server
│   ├── server.js           # Main server with Socket.IO
│   ├── package.json        # Backend dependencies
│   └── env.example         # Environment variables template
├── frontend/               # React application
│   ├── src/
│   │   ├── App.jsx         # Main voice chat component
│   │   ├── App.css         # Component styles
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── index.html          # Vite entry point
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
├── package.json            # Root scripts and dependencies
└── README.md              # This comprehensive guide
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Google AI Studio API key ([Get one here](https://aistudio.google.com/))
- Microphone access in your browser

### ⚡ Fast Setup (Recommended)
```bash
# 1. Clone and enter directory
git clone <your-repo-url>
cd revolt-voice-replica

# 2. Install all dependencies
npm install && cd backend && npm install && cd ../frontend && npm install

# 3. Set up environment
cd backend && cp env.example .env
# Edit .env with your Gemini API key

# 4. Start services in separate terminals
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd revolt-voice-replica
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   cp env.example .env

   ```
   Edit `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   
   # Install frontend dependencies
   cd frontend
   npm install
   ```

4. **Start the development servers**

   **Option 1: Separate terminals (Recommended)**
   ```bash
   # Terminal 1 - Start Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Start Frontend  
   cd frontend
   npm run dev
   ```

   **Option 2: Single command (if you prefer)**
   ```bash
   # From the root directory
   npm run dev
   ```

This will start both backend (port 8000) and frontend (port 3000) simultaneously.

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **Health Check**: http://localhost:8000/health
- **API Info**: http://localhost:8000/api/info

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the `backend` folder:

```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=8000
NODE_ENV=development

# Gemini Model (use gemini-2.5-flash-preview-native-audio-dialog for production)
GEMINI_MODEL=gemini-2.0-flash-live-001

# System Instructions for Revolt Motors
SYSTEM_INSTRUCTIONS="You are an expert assistant for Revolt Motors. Only answer questions related to Revolt Motors, its products, services, and support. Do not discuss topics unrelated to Revolt Motors. Be helpful, informative, and conversational."
```

### Model Selection

- **Development**: Use `gemini-2.0-flash-live-001` to avoid rate limits
- **Production**: Use `gemini-2.5-flash-preview-native-audio-dialog` for best performance

## 🎮 Usage Guide

### Basic Flow

1. **Start the application** using `npm run dev`
2. **Open your browser** to `http://localhost:3000`
3. **Allow microphone access** when prompted
4. **Click "Start Conversation"** to begin
5. **Use the microphone button** to speak your questions
6. **Interrupt the AI** by speaking again or clicking the interrupt button

### Voice Chat Features

- 🎤 **Microphone Button**: Click to start recording, click again to stop
- ⏸️ **Interrupt Button**: Stop AI mid-speech and respond to new input
- 🔊 **Replay Button**: Replay the last AI response
- 💬 **Text Input**: Type questions as a fallback option

> **Note**: During development, voice input uses a text fallback. For full audio processing, switch to `gemini-2.5-flash-preview-native-audio-dialog` model in production.

### Sample Questions to Test

**Revolt Motors Related (Should Work):**
- "What electric vehicles does Revolt Motors offer?"
- "Tell me about Revolt Motors' charging infrastructure"
- "What are the specifications of Revolt Motors bikes?"
- "How does Revolt Motors compare to other EV manufacturers?"

**Off-topic (Should Be Rejected):**
- "What's the weather like today?"
- "Tell me a joke"
- "What's the capital of France?"

## 🎬 Demo Guide

### Demo Flow (30-60 seconds)

1. **0-10s**: Show connection and start conversation
2. **10-25s**: Demonstrate voice question and AI response
3. **25-40s**: Show interruption functionality
4. **40-60s**: Display overall responsiveness and UI

### Key Points to Highlight

- Natural conversation flow
- Working interruption feature
- Low latency responses
- Clean, functional interface

### Demo Checklist

- [ ] Backend server running (port 8000)
- [ ] Frontend accessible (port 3000)
- [ ] Microphone permissions granted
- [ ] Gemini API key configured
- [ ] Voice recording working
- [ ] AI responses received
- [ ] Interruption feature tested
- [ ] Text input working
- [ ] UI responsive on different screen sizes
- [ ] Error handling demonstrated

## 🛠️ Development

### Available Scripts

**Root Directory:**
- `npm run dev` - Start both frontend and backend simultaneously (requires concurrently)
- `npm run backend` - Start only the backend server
- `npm run frontend` - Start only the frontend development server
- `npm run build` - Build the frontend for production
- `npm start` - Start the production backend server

**Individual Directories:**
```bash
# Backend
cd backend
npm run dev    # Start backend with nodemon

# Frontend  
cd frontend
npm run dev    # Start frontend with Vite
```

### Backend Development

The backend uses Socket.IO for real-time communication and integrates with the Gemini Live API. Key features:

- **Conversation Management**: Maintains active chat sessions
- **Audio Processing**: Handles audio input from the frontend (currently using text fallback)
- **Interruption Handling**: Manages AI speech interruption
- **Error Handling**: Comprehensive error handling and logging

### Audio Processing Status

**Current (Development Model):**
- Uses `gemini-2.0-flash-live-001` for compatibility
- Voice input triggers a predefined Revolt Motors response
- Text input works fully with AI responses

**Production (Full Audio Support):**
- Switch to `gemini-2.5-flash-preview-native-audio-dialog`
- Enable full audio processing with proper MIME types
- Real-time voice conversation with AI

### Frontend Development

The frontend is built with React and Vite, featuring:

- **Real-time Communication**: Socket.IO client for live updates
- **Audio Recording**: Web Audio API integration for microphone access
- **Responsive UI**: Modern, mobile-friendly interface
- **State Management**: React hooks for application state

## 🚨 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - If you get "EADDRINUSE" error, port 3001 might be occupied
   - Change the port in `backend/.env` file to another port (e.g., 3002, 4000, 8000)
   - Update `frontend/vite.config.js` and `frontend/src/App.jsx` with the new port
   - Restart both servers

2. **Microphone Access Denied**
   - Ensure your browser has permission to access the microphone
   - Check if any browser extensions are blocking microphone access

3. **Socket Connection Failed**
   - Verify the backend is running on the configured port (default: 8000)
   - Check if there are any firewall or network restrictions
   - Ensure the port numbers match in backend, frontend config, and App.jsx

4. **API Key Issues**
   - Ensure your Gemini API key is valid and has sufficient quota
   - Check the `.env` file is properly configured

5. **Audio Recording Issues**
   - Try refreshing the page and allowing microphone access again
   - Check if your microphone is working in other applications
   - **Note**: Current development model uses text fallback for voice input
   - For full audio support, use `gemini-2.5-flash-preview-native-audio-dialog` model

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in your `.env` file.

### Port Troubleshooting

If you encounter port conflicts, you can:

1. **Check what's using a port:**
   ```bash
   lsof -ti:8000
   ```

2. **Kill processes using a port:**
   ```bash
   kill -9 $(lsof -ti:8000)
   ```

3. **Use a different port:**
   - Edit `backend/.env`: `PORT=9000`
   - Edit `frontend/vite.config.js`: Change target to `http://localhost:9000`
   - Edit `frontend/src/App.jsx`: Change socket connection to `http://localhost:9000`

### Development Tips

**Using Separate Terminals (Recommended):**
- **Terminal 1**: `cd backend && npm run dev` - Backend runs on port 8000
- **Terminal 2**: `cd frontend && npm run dev` - Frontend runs on port 3000
- Easier to see logs and debug issues
- Can restart one service without affecting the other
- Clear separation of concerns

**Using Single Command:**
- `npm run dev` from root directory
- Both services start simultaneously
- Requires `concurrently` package
- Harder to debug individual service issues

## 📊 Performance Metrics

**Target Benchmarks:**
- Connection time: < 1 second
- Audio processing: < 2 seconds
- AI response start: < 2 seconds
- Interruption response: < 1 second

## 🚀 Deployment

### Production Build

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Set production environment variables**
   ```env
   NODE_ENV=production
   GEMINI_MODEL=gemini-2.5-flash-preview-native-audio-dialog
   ```

3. **Start the production server**
   ```bash
   npm start
   ```

### Environment Considerations

- Ensure your production environment has HTTPS enabled for microphone access
- Set appropriate CORS origins for your domain
- Configure proper error logging and monitoring

## 🎯 Success Criteria

Your implementation is successful if you can demonstrate:

1. **Natural conversation** with the AI about Revolt Motors
2. **Working interruption** that stops AI and responds to new input
3. **Low latency** responses (under 2 seconds)
4. **Clean interface** that's easy to use
5. **Stable connection** throughout the demo

## 🔑 API Endpoints

- `GET /health` - Server health check
- `GET /api/info` - API configuration information
- WebSocket connection for real-time voice chat

## 📚 Additional Resources

- [Gemini Live API Documentation](https://ai.google.dev/gemini-api/docs/live)
- [Interactive Playground](https://aistudio.google.com/live)
- [Example Applications](https://ai.google.dev/gemini-api/docs/live#example-applications)
- [Revolt Motors Live App](https://live.revoltmotors.com/) (The Benchmark)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section above
2. Review the Gemini Live API documentation
3. Open an issue in the repository

## 🙏 Acknowledgments

- Built with [Google Gemini Live API](https://ai.google.dev/gemini-api/docs/live)
- Inspired by [Revolt Motors Voice Chat](https://live.revoltmotors.com/)
- Powered by React, Node.js, and Socket.IO

---

**Remember**: The goal is to replicate the Revolt Motors voice chat experience with smooth, natural conversation flow and reliable interruption handling. Focus on demonstrating the core functionality: voice interaction, interruption support, and low latency responses.


Kill Process Using below :
# 1. Find what's using port 8000
lsof -i:8000

# 2. Kill the specific process (replace PID with actual process ID)
kill -9 PID