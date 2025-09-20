import React, { useState } from 'react';
import ControlPanel from './ControlPanel';
import ProjectPreview from './ProjectPreview';
import LandingPage from './LandingPage';
import { generateProject, modifyProject } from '../services/geminiService';
import type { GeneratedFile, Message } from '../types';
import { Sender } from '../types';
import { v4 as uuidv4 } from 'uuid';
import usePersistentState from '../hooks/usePersistentState';


const UnifiedView: React.FC = () => {
    const [generatedFiles, setGeneratedFiles] = usePersistentState<GeneratedFile[] | null>('wednesday_project_files', null);
    const [messages, setMessages] = usePersistentState<Message[]>('wednesday_codegen_chat_history', []);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [projectName, setProjectName] = usePersistentState('wednesday_project_name', 'my-awesome-app');

    const handleGenerate = async (
        techStack: string,
        description: string,
    ) => {
        setIsLoading(true);
        setError(null);
        setGeneratedFiles(null);
        setMessages([]);

        try {
            const files = await generateProject(techStack, projectName, description);
            setGeneratedFiles(files);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
            setGeneratedFiles(null);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSendMessage = async (input: string) => {
        if (!generatedFiles) return;

        const userMessage: Message = { id: uuidv4(), content: input, sender: Sender.User };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        setError(null);

        try {
            const modifiedFiles = await modifyProject(input, generatedFiles);
            const modifiedFilesMap = new Map(modifiedFiles.map(f => [f.path, f]));

            const updatedFiles = generatedFiles.map(existingFile => 
                modifiedFilesMap.has(existingFile.path) 
                    ? modifiedFilesMap.get(existingFile.path)! 
                    : existingFile
            );
            
            modifiedFiles.forEach(modifiedFile => {
                if (!updatedFiles.some(f => f.path === modifiedFile.path)) {
                    updatedFiles.push(modifiedFile);
                }
            });

            setGeneratedFiles(updatedFiles);

             const modelMessage: Message = {
                id: uuidv4(),
                content: `I've updated ${modifiedFiles.length} file(s) based on your request. Check the editor and live preview.`,
                sender: Sender.Model,
            };
            setMessages(prev => [...prev, modelMessage]);

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
            setError(errorMessage);
            const modelMessage: Message = {
                id: uuidv4(),
                content: `Sorry, I encountered an error: ${errorMessage}`,
                sender: Sender.Model,
            };
            setMessages(prev => [...prev, modelMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleFileContentChange = (path: string, newContent: string) => {
        if (!generatedFiles) return;
        const updatedFiles = generatedFiles.map(file => 
            file.path === path ? { ...file, content: newContent } : file
        );
        setGeneratedFiles(updatedFiles);
    };

    return (
        <div className="flex h-full w-full">
            <ControlPanel
                onGenerate={handleGenerate}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                projectName={projectName}
                setProjectName={setProjectName}
                messages={messages}
                isProjectGenerated={!!generatedFiles}
            />
            <main className="flex-1 flex flex-col bg-bunker-white dark:bg-bunker-950">
                {isLoading && !generatedFiles && (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center">
                            <p className="text-lg font-semibold">Generating your project...</p>
                            <p className="text-sm text-bunker-500">This might take a moment.</p>
                        </div>
                    </div>
                )}
                {error && !generatedFiles && (
                     <div className="flex items-center justify-center h-full text-red-500 p-8">
                        <div className="text-center">
                            <p className="text-lg font-semibold">Error</p>
                            <p className="max-w-md mt-2">{error}</p>
                        </div>
                    </div>
                )}
                {!isLoading && (
                    generatedFiles ? (
                        <ProjectPreview 
                            files={generatedFiles} 
                            projectName={projectName}
                            onFileContentChange={handleFileContentChange}
                        />
                    ) : (
                       !error && <LandingPage />
                    )
                )}
            </main>
        </div>
    );
};

export default UnifiedView;
