import React, { useState, useEffect } from 'react';
import UnifiedView from './UnifiedView';
import Sidebar from './Sidebar';
import ChatView from './ChatView';
import usePersistentState from '../hooks/usePersistentState';
import { v4 as uuidv4 } from 'uuid';
import { streamChatResponse, generateChatTitle } from '../services/geminiService';
import type { ViewMode, Conversation, Message } from '../types';
import { Sender } from '../types';

const MainLayout: React.FC = () => {
    const [viewMode, setViewMode] = usePersistentState<ViewMode>('wednesday_view_mode', 'codegen');
    const [conversations, setConversations] = usePersistentState<Conversation[]>('wednesday_conversations', []);
    const [activeConversationId, setActiveConversationId] = usePersistentState<string | null>('wednesday_active_convo_id', null);
    const [isLoading, setIsLoading] = useState(false);

    // Ensure there's always at least one conversation
    useEffect(() => {
        if (conversations.length === 0) {
            const newId = uuidv4();
            setConversations([{ id: newId, title: "New Chat", messages: [] }]);
            setActiveConversationId(newId);
        } else if (!activeConversationId || !conversations.find(c => c.id === activeConversationId)) {
            setActiveConversationId(conversations[0].id);
        }
    }, [conversations, activeConversationId, setConversations, setActiveConversationId]);

    const handleNewConversation = () => {
        const newId = uuidv4();
        const newConversation: Conversation = { id: newId, title: "New Chat", messages: [] };
        setConversations(prev => [newConversation, ...prev]);
        setActiveConversationId(newId);
        setViewMode('chat');
    };
    
    const handleSelectConversation = (id: string) => {
        setActiveConversationId(id);
        setViewMode('chat');
    };

    const handleDeleteConversation = (id: string) => {
        setConversations(prev => prev.filter(c => c.id !== id));
        if (activeConversationId === id) {
            // If the active one is deleted, select the first one or null
            const remaining = conversations.filter(c => c.id !== id);
            setActiveConversationId(remaining.length > 0 ? remaining[0].id : null);
        }
    };
    
    const updateConversationMessages = (convoId: string, messages: Message[]) => {
        setConversations(prev => prev.map(c => c.id === convoId ? { ...c, messages } : c));
    };

    const handleSendMessage = async (input: string) => {
        if (!activeConversationId) return;

        const userMessage: Message = { id: uuidv4(), content: input, sender: Sender.User };
        const modelMessage: Message = { id: uuidv4(), content: "", sender: Sender.Model, isStreaming: true };
        
        const currentConvo = conversations.find(c => c.id === activeConversationId)!;
        const updatedMessages = [...currentConvo.messages, userMessage, modelMessage];
        updateConversationMessages(activeConversationId, updatedMessages);
        
        setIsLoading(true);

        // Generate Title if it's the first message
        if (currentConvo.messages.length === 0) {
             try {
                const title = await generateChatTitle(input);
                setConversations(prev => prev.map(c => c.id === activeConversationId ? { ...c, title } : c));
            } catch (error) {
                console.error("Failed to generate title:", error);
                // Non-critical, so we don't show an error to the user
            }
        }
        
        try {
            await streamChatResponse(
                [...currentConvo.messages, userMessage],
                (chunk) => {
                    setConversations(prev => {
                        return prev.map(c => {
                            if (c.id === activeConversationId) {
                                const lastMsg = c.messages[c.messages.length - 1];
                                lastMsg.content += chunk;
                                return { ...c, messages: [...c.messages] };
                            }
                            return c;
                        });
                    });
                },
                () => {
                     setConversations(prev => {
                        return prev.map(c => {
                            if (c.id === activeConversationId) {
                                const lastMsg = c.messages[c.messages.length - 1];
                                delete lastMsg.isStreaming;
                                return { ...c, messages: [...c.messages] };
                            }
                            return c;
                        });
                    });
                    setIsLoading(false);
                }
            );
        } catch(error) {
            console.error("Chat streaming error:", error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
             setConversations(prev => {
                return prev.map(c => {
                    if (c.id === activeConversationId) {
                        const lastMsg = c.messages[c.messages.length - 1];
                        lastMsg.content = `Sorry, I encountered an error: ${errorMessage}`;
                        delete lastMsg.isStreaming;
                        return { ...c, messages: [...c.messages] };
                    }
                    return c;
                });
            });
            setIsLoading(false);
        }
    };
    
    const activeConversation = conversations.find(c => c.id === activeConversationId);

    return (
        <div className="h-screen w-screen flex overflow-hidden bg-bunker-white dark:bg-bunker-900 text-bunker-800 dark:text-bunker-200">
            <Sidebar 
                viewMode={viewMode}
                setViewMode={setViewMode}
                conversations={conversations}
                activeConversationId={activeConversationId}
                onSelectConversation={handleSelectConversation}
                onNewConversation={handleNewConversation}
                onDeleteConversation={handleDeleteConversation}
            />
            <div className="flex-1 h-full">
                {viewMode === 'codegen' ? (
                    <UnifiedView />
                ) : (
                    activeConversation && (
                        <ChatView 
                            key={activeConversation.id}
                            messages={activeConversation.messages}
                            onSendMessage={handleSendMessage}
                            isLoading={isLoading}
                        />
                    )
                )}
            </div>
        </div>
    );
};

export default MainLayout;
