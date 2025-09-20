
import React, { useState, useRef, useEffect } from 'react';
import { SendIcon } from './icons/Icons';
import { APP_TAGLINE } from '../constants';

interface ComposerProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const Composer: React.FC<ComposerProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="relative">
        <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Ask me to build, debug, or explain some code..."
            className="w-full pl-4 pr-12 py-3 rounded-lg bg-bunker-100 dark:bg-bunker-900 border border-bunker-200 dark:border-bunker-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            disabled={isLoading}
        />
        <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full text-white bg-blue-600 disabled:bg-bunker-400 dark:disabled:bg-bunker-700 hover:bg-blue-700 transition-colors"
            aria-label="Send message"
        >
            <SendIcon className="w-5 h-5" />
        </button>
        </form>
        <p className="text-center text-xs text-bunker-400 dark:text-bunker-500 mt-2">{APP_TAGLINE}</p>
    </div>
  );
};

export default Composer;
