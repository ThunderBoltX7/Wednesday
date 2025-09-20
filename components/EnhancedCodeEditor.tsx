import React, { useState, useRef, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { DocumentDuplicateIcon } from './icons/Icons';

interface EnhancedCodeEditorProps {
    filePath: string;
    fileContent: string;
    onContentChange: (newContent: string) => void;
}

const getLanguage = (filePath: string): string | undefined => {
    const extension = filePath.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'js': case 'jsx': return 'javascript';
        case 'ts': case 'tsx': return 'typescript';
        case 'css': return 'css';
        case 'html': return 'html';
        case 'json': return 'json';
        case 'md': return 'markdown';
        case 'py': return 'python';
        case 'sh': return 'bash';
        default: return 'text';
    }
};

const EnhancedCodeEditor: React.FC<EnhancedCodeEditorProps> = ({ filePath, fileContent, onContentChange }) => {
    const language = getLanguage(filePath);
    const [isCopied, setIsCopied] = useState(false);
    const editorRef = useRef<HTMLTextAreaElement>(null);
    // FIX: Changed ref type to HTMLDivElement as it will be attached to a div.
    const preRef = useRef<HTMLDivElement>(null);

    const handleCopy = () => {
        navigator.clipboard.writeText(fileContent);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    const syncScroll = () => {
        if(editorRef.current && preRef.current) {
            preRef.current.scrollTop = editorRef.current.scrollTop;
            preRef.current.scrollLeft = editorRef.current.scrollLeft;
        }
    }
    
    useEffect(() => {
        syncScroll();
    }, [fileContent]);

    return (
        <div className="h-full flex flex-col bg-[#1E1E1E]">
             <div className="flex items-center justify-between px-4 py-2 bg-bunker-800 text-bunker-400">
                <span className="text-sm font-mono">{filePath}</span>
                <button
                    onClick={handleCopy}
                    className="text-xs text-bunker-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                    <DocumentDuplicateIcon className="w-4 h-4" />
                    {isCopied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            {/* FIX: Moved the ref from SyntaxHighlighter to its parent div, which is the actual scrolling container. */}
            <div className="flex-1 overflow-auto relative" ref={preRef}>
                <textarea
                    ref={editorRef}
                    value={fileContent}
                    onChange={(e) => onContentChange(e.target.value)}
                    onScroll={syncScroll}
                    spellCheck="false"
                    className="absolute inset-0 z-10 p-4 bg-transparent text-transparent caret-white resize-none font-mono text-sm leading-relaxed border-none outline-none overflow-auto"
                    style={{ WebkitTextFillColor: 'transparent' }}
                />
                <SyntaxHighlighter
                    style={vscDarkPlus}
                    language={language}
                    showLineNumbers
                    PreTag="pre"
                    customStyle={{ 
                        margin: 0, 
                        height: '100%', 
                        backgroundColor: '#1E1E1E',
                        padding: '1rem',
                        fontFamily: 'monospace',
                        fontSize: '0.875rem',
                        lineHeight: '1.625',
                        pointerEvents: 'none',
                    }}
                    codeTagProps={{ style: { fontFamily: "inherit", fontSize: "inherit" }}}
                >
                    {fileContent}
                </SyntaxHighlighter>
            </div>
        </div>
    );
};

export default EnhancedCodeEditor;
