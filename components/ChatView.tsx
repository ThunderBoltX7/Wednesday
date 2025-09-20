import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';
import MessageDisplay from './MessageDisplay';
import Composer from './Composer';
import { APP_NAME } from '../constants';

interface ChatViewProps {
    messages: Message[];
    onSendMessage: (message: string) => void;
    isLoading: boolean;
}

const ChatView: React.FC<ChatViewProps> = ({ messages, onSendMessage, isLoading }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (messages.length === 0) {
        return (
             <div className="flex flex-col h-full">
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="text-center">
                        {/* FIX: Replaced undefined variable `name` with `APP_NAME` constant. */}
                        <h1 className="text-4xl font-bold mb-4">Chat with {APP_NAME}</h1>
                        <p className="text-bunker-500 mb-8">Start a conversation by asking a question below.</p>
                        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                            <button onClick={() => onSendMessage("Explain quantum computing in simple terms")} className="p-4 rounded-lg bg-bunker-100 dark:bg-bunker-900 text-left hover:bg-bunker-200 dark:hover:bg-bunker-800 transition-colors">
                                <p className="font-semibold">Explain quantum computing</p>
                                <p className="text-sm text-bunker-500">in simple terms</p>
                            </button>
                             <button onClick={() => onSendMessage("Write a Python script to sort a list of dictionaries")} className="p-4 rounded-lg bg-bunker-100 dark:bg-bunker-900 text-left hover:bg-bunker-200 dark:hover:bg-bunker-800 transition-colors">
                                <p className="font-semibold">Write a Python script</p>
                                <p className="text-sm text-bunker-500">to sort a list of dictionaries</p>
                            </button>
                             <button onClick={() => onSendMessage("What are the best practices for React component design?")} className="p-4 rounded-lg bg-bunker-100 dark:bg-bunker-900 text-left hover:bg-bunker-200 dark:hover:bg-bunker-800 transition-colors">
                                <p className="font-semibold">React component design</p>
                                <p className="text-sm text-bunker-500">best practices</p>
                            </button>
                             <button onClick={() => onSendMessage("Give me some ideas for a fun weekend project")} className="p-4 rounded-lg bg-bunker-100 dark:bg-bunker-900 text-left hover:bg-bunker-200 dark:hover:bg-bunker-800 transition-colors">
                                <p className="font-semibold">Fun weekend project</p>
                                <p className="text-sm text-bunker-500">ideas for a developer</p>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="p-4 border-t border-bunker-200 dark:border-bunker-800">
                    <Composer onSendMessage={onSendMessage} isLoading={isLoading} />
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map(msg => (
                    <MessageDisplay key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-bunker-200 dark:border-bunker-800">
                <Composer onSendMessage={onSendMessage} isLoading={isLoading} />
            </div>
        </div>
    );
};

export default ChatView;