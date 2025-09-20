# Wednesday: AI Code Generator

Wednesday is a professional, ChatGPT-style AI code assistant that helps users scaffold projects, write code snippets, debug, explain code, generate tests, and produce runnable starter projects using the Google Gemini API.

## Features

- **AI Code Generator**: Generate complete, runnable projects from a natural language description.
- **Live Preview & Editor**: A VS Code-like interface to edit generated files and see live previews for web projects.
- **AI-Powered Refactoring**: Chat with the AI to make iterative changes to your generated code.
- **Multi-Conversation Chat**: A separate, general-purpose chat interface that saves your conversation history.
- **Persistent Sessions**: All your generated projects and chat histories are saved to local storage.
- **Dark/Light Mode**: A sleek, modern UI with theme support.
- **Deployment Ready**: Securely designed with a backend-proxy architecture to protect your API keys.

---

## 🚨 IMPORTANT: Security & Backend Proxy

This project is a **frontend-only application**. For security reasons, you **MUST NOT** put your `API_KEY` directly into this frontend code. The Gemini API calls are designed to be sent to a backend proxy that you control. This backend is responsible for securely adding your API key and forwarding the request to Google.

Your backend server must expose the following endpoints:

### 1. `/api/generate` (for Project Generation)
- **Method**: `POST`
- **Body**: `{ "techStack": "...", "projectName": "...", "description": "..." }`
- **Action**: Your server should call the Gemini API with the project generation prompt and stream back the JSON array of files.

### 2. `/api/modify` (for Project Refactoring)
- **Method**: `POST`
- **Body**: `{ "userRequest": "...", "currentFiles": [...] }`
- **Action**: Your server should call the Gemini API with the code modification prompt and stream back the JSON array of modified files.

### 3. `/api/chat` (for General Chat)
- **Method**: `POST`
- **Body**: `{ "history": [...], "message": "..." }`
- **Action**: Your server should call the Gemini API in a streaming chat session and stream back the response text chunks.

### 4. `/api/title` (for Chat Titling)
- **Method**: `POST`
- **Body**: `{ "message": "..." }`
- **Action**: Your server should call the Gemini API with a prompt to summarize the message and return a short title as plain text.

---

## Local Development

### 1. Set up the Backend Proxy
Before running the frontend, you need a backend proxy running that implements the API endpoints listed above. You can build one using Express, Next.js API Routes, Cloudflare Workers, etc.

**Make sure your proxy server is running on a local port (e.g., `http://localhost:3001`).**

### 2. Configure the Frontend Proxy Target
In the `vite.config.ts` (or equivalent) of this frontend project, you would typically set up a proxy rule to forward `/api` requests to your backend server to avoid CORS issues.

For this AI Studio environment, the `services/geminiService.ts` file calls these endpoints directly. You would need to modify the URLs in that file if your proxy is on a different origin.

### 3. Run the Frontend
Once the backend is running, you can run the frontend application.

---

## Deployment (e.g., on Render)

1.  **Deploy your Backend Proxy**: Deploy your secure backend application to a service like Render. Set your `API_KEY` as a secret environment variable in the Render service settings.
2.  **Deploy the Frontend**: Deploy this frontend application as a separate static site on Render.
3.  **Configure Environment Variables**: In the frontend service settings on Render, create an environment variable (e.g., `VITE_API_PROXY_URL`) and set it to the public URL of your deployed backend service (e.g., `https://your-backend-proxy.onrender.com`).
4.  **Update Frontend Code**: Ensure that `services/geminiService.ts` uses this environment variable to make API calls to your production backend URL.
