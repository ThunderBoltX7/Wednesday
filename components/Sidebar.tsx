import React from 'react';
import ThemeToggle from './ThemeToggle';
import { APP_NAME } from '../constants';
import { CodeIcon, ChatBubbleIcon, PlusIcon, TrashIcon } from './icons/Icons';
import type { ViewMode, Conversation } from '../types';

interface SidebarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
    viewMode, 
    setViewMode,
    conversations,
    activeConversationId,
    onSelectConversation,
    onNewConversation,
    onDeleteConversation
}) => {
  return (
    <aside className="w-80 h-full bg-bunker-50 dark:bg-bunker-950 border-r border-bunker-200 dark:border-bunker-800 flex flex-col p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
            <CodeIcon className="w-6 h-6 text-white" />
        </div>
        <div>
            <h1 className="text-xl font-bold text-bunker-800 dark:text-bunker-100 truncate">{APP_NAME}</h1>
            <p className="text-xs text-bunker-500">by <span className="font-bold">Mayank Ojha</span></p>
        </div>
      </div>
      
      <div className="flex gap-2 mb-4">
          <button 
            onClick={() => setViewMode('codegen')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${viewMode === 'codegen' ? 'bg-blue-600 text-white' : 'bg-bunker-100 dark:bg-bunker-900 hover:bg-bunker-200 dark:hover:bg-bunker-800'}`}>
                <CodeIcon className="w-5 h-5" />
                Generator
          </button>
          <button 
            onClick={() => setViewMode('chat')}
            className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${viewMode === 'chat' ? 'bg-blue-600 text-white' : 'bg-bunker-100 dark:bg-bunker-900 hover:bg-bunker-200 dark:hover:bg-bunker-800'}`}>
                <ChatBubbleIcon className="w-5 h-5" />
                Chat
          </button>
      </div>

      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-semibold text-bunker-500 dark:text-bunker-400 uppercase tracking-wider">Chats</h2>
        <button onClick={onNewConversation} className="p-1 text-bunker-500 dark:text-bunker-400 hover:text-bunker-800 dark:hover:text-bunker-100">
            <PlusIcon className="w-5 h-5" />
        </button>
      </div>
      
      <nav className="flex-1 overflow-y-auto -mr-2 pr-2 space-y-1">
        {conversations.map(convo => (
            <div key={convo.id} className="group relative">
                 <button
                    onClick={() => onSelectConversation(convo.id)}
                    className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md truncate transition-colors ${
                        activeConversationId === convo.id && viewMode === 'chat'
                        ? 'bg-bunker-200 dark:bg-bunker-800 text-bunker-800 dark:text-bunker-100'
                        : 'text-bunker-600 dark:text-bunker-300 hover:bg-bunker-100 dark:hover:bg-bunker-900'
                    }`}
                >
                    {convo.title}
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(convo.id);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-bunker-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Delete conversation"
                >
                    <TrashIcon className="w-4 h-4" />
                </button>
            </div>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-bunker-100 dark:border-bunker-900">
        <ThemeToggle />
      </div>
    </aside>
  );
};

export default Sidebar;
