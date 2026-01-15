
# ChatMe AI System (Ryan Korir Edition)

ChatMe is a high-performance, self-learning AI chatbot powered by Google Gemini. It features persistent long-term memory, real-time web grounding, and an adaptive personality engine.

## 🚀 How to Launch

1. **Prerequisites**
   - A modern web browser (Chrome, Safari, Edge, or Firefox).
   - An active Internet connection (for AI responses).
   - A valid Google Gemini API Key.

2. **Setup Instructions**
   - The application is a pure ES6 module-based React app.
   - Simply serve the `index.html` file using any static file server (e.g., Live Server in VS Code, `npx serve`, or a basic Python HTTP server).
   - **Important**: The application requires the environment variable `process.env.API_KEY` to be injected. In this specific development environment, the key is handled automatically.

3. **Running Locally**
   ```bash
   # If you have Node.js installed
   npx serve .
   ```
   Open your browser at `http://localhost:3000`.

## 🛠️ Key Features

- **Long-term Memory**: Remembers specific facts and user preferences across different sessions.
- **Web Grounding**: Automatically searches the internet to provide factual, up-to-date answers.
- **Privacy First**: Raw chats are not stored permanently; only analyzed summaries enter long-term memory.
- **Adaptive UI**: Dark/Light mode support and fully responsive design for Mobile, Tablet, and Desktop.
- **Voice Dictation**: Built-in voice-to-text for hands-free interaction.

## 📋 Requirements

- **Browser Support**: Must support ES Modules and `importmap`.
- **API Key**: Requires access to `gemini-3-pro-preview` and `gemini-3-flash-preview` models.
- **Permissions**: The app may request Microphone access for voice dictation.

## 👤 Credits

Designed and Developed by **Ryan Korir**.
Powered by Google Generative AI.
