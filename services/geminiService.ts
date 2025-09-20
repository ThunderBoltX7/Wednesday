import type { GeneratedFile, Message, Conversation } from "../types";
import { Sender } from "../types";
import { v4 as uuidv4 } from 'uuid';

// In a real application, you would get this from an environment variable
const API_BASE_URL = ''; // e.g., http://localhost:3001 or your deployed backend URL

const handleApiError = (response: Response) => {
    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return response;
};

// All functions now call a backend proxy.
// This is a CRITICAL security measure to protect your API key.

export const generateProject = async (
    techStack: string,
    projectName: string,
    description: string
): Promise<GeneratedFile[]> => {
    const response = await fetch(`${API_BASE_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ techStack, projectName, description }),
    }).then(handleApiError);
    return response.json();
};

export const modifyProject = async (
    userRequest: string,
    currentFiles: GeneratedFile[]
): Promise<GeneratedFile[]> => {
     const response = await fetch(`${API_BASE_URL}/api/modify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userRequest, currentFiles }),
    }).then(handleApiError);
    return response.json();
};


export const streamChatResponse = async (
    messages: Message[],
    onChunk: (chunk: string) => void,
    onComplete: () => void
) => {
    const history = messages.slice(0, -1).map(msg => ({
        role: msg.sender === Sender.User ? 'user' : 'model',
        parts: [{ text: msg.content }]
    }));
    const message = messages[messages.length - 1].content;

    const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history, message }),
    });

    if (!response.ok || !response.body) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
        const { done, value } = await reader.read();
        if (done) {
            onComplete();
            break;
        }
        onChunk(decoder.decode(value, { stream: true }));
    }
};

export const generateChatTitle = async (message: string): Promise<string> => {
     const response = await fetch(`${API_BASE_URL}/api/title`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
    }).then(handleApiError);
    return response.text();
};
