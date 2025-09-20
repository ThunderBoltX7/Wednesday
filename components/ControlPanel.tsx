import React, { useState, useEffect, useRef } from 'react';
import type { Message } from '../types';
import MessageDisplay from './MessageDisplay';
import Composer from './Composer';

interface ControlPanelProps {
  onGenerate: (techStack: string, description: string) => void;
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  projectName: string;
  setProjectName: (name: string) => void;
  messages: Message[];
  isProjectGenerated: boolean;
}

const GeneratorForm: React.FC<Omit<ControlPanelProps, 'messages' | 'onSendMessage' | 'isProjectGenerated'>> = ({
    onGenerate,
    isLoading,
    projectName,
    setProjectName,
}) => {
    const [techStack, setTechStack] = useState('React, TypeScript, TailwindCSS, Vite');
    const [description, setDescription] = useState('A simple todo application with a clean interface.');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (techStack.trim() && description.trim() && projectName.trim()) {
            onGenerate(techStack, description);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 h-full">
            <div className="space-y-6">
            <div>
                <label htmlFor="projectName" className="block text-sm font-medium text-bunker-700 dark:text-bunker-300 mb-1">
                Project Name
                </label>
                <input
                type="text"
                id="projectName"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-bunker-100 dark:bg-bunker-900 border border-bunker-200 dark:border-bunker-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., my-awesome-app"
                disabled={isLoading}
                />
            </div>
            <div>
                <label htmlFor="techStack" className="block text-sm font-medium text-bunker-700 dark:text-bunker-300 mb-1">
                Technology Stack
                </label>
                <input
                type="text"
                id="techStack"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                className="w-full px-3 py-2 rounded-md bg-bunker-100 dark:bg-bunker-900 border border-bunker-200 dark:border-bunker-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., React, TypeScript, TailwindCSS"
                disabled={isLoading}
                />
            </div>
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-bunker-700 dark:text-bunker-300 mb-1">
                Project Description
                </label>
                <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="w-full px-3 py-2 rounded-md bg-bunker-100 dark:bg-bunker-900 border border-bunker-200 dark:border-bunker-800 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Describe the application you want to build..."
                disabled={isLoading}
                />
            </div>
            </div>
            <div className="mt-auto pt-6">
            <button
                type="submit"
                disabled={isLoading || !techStack.trim() || !description.trim() || !projectName.trim()}
                className="w-full py-3 px-4 rounded-lg text-white font-semibold bg-blue-600 disabled:bg-bunker-400 dark:disabled:bg-bunker-700 hover:bg-blue-700 transition-colors"
            >
                {isLoading ? 'Generating...' : 'Generate Project'}
            </button>
            </div>
      </form>
    )
}

const ChatPanel: React.FC<Pick<ControlPanelProps, 'messages' | 'onSendMessage' | 'isLoading'>> = ({ messages, onSendMessage, isLoading }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-6">
                {messages.length === 0 && (
                    <div className="text-center text-sm text-bunker-500 p-4 rounded-lg bg-bunker-100 dark:bg-bunker-900">
                        Your project is ready. Ask me to make changes, add features, or explain parts of the code.
                    </div>
                )}
                {messages.map(message => <MessageDisplay key={message.id} message={message} />)}
                <div ref={messagesEndRef} />
            </div>
             <div className="pt-6">
                <Composer onSendMessage={onSendMessage} isLoading={isLoading} />
            </div>
        </div>
    )
}


const ControlPanel: React.FC<ControlPanelProps> = (props) => {
  return (
    <div className="w-96 h-full bg-bunker-50 dark:bg-bunker-950 border-r border-bunker-200 dark:border-bunker-800 p-6 flex flex-col">
      <h2 className="text-xl font-bold text-bunker-800 dark:text-bunker-100 mb-6">
        {props.isProjectGenerated ? 'Chat & Refactor' : 'Code Generator'}
      </h2>
        {props.isProjectGenerated ? <ChatPanel {...props} /> : <GeneratorForm {...props} />}
    </div>
  );
};

export default ControlPanel;
