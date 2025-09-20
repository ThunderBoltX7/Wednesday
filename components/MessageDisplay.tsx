
import React, { memo } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Sender } from '../types';
import type { Message } from '../types';

interface MessageDisplayProps {
    message: Message;
}

const CodeBlock: React.FC<{ language: string | undefined; value: string }> = memo(({ language, value }) => {
    const [isCopied, setIsCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };

    return (
        <div className="relative group my-4 rounded-lg bg-bunker-900">
            <div className="flex items-center justify-between px-4 py-2 bg-bunker-800 rounded-t-lg">
                <span className="text-xs text-bunker-400 font-mono">{language || 'code'}</span>
                <button
                    onClick={handleCopy}
                    className="text-xs text-bunker-400 hover:text-white transition-colors"
                >
                    {isCopied ? 'Copied!' : 'Copy code'}
                </button>
            </div>
            <SyntaxHighlighter
                style={vscDarkPlus}
                language={language}
                PreTag="div"
            >
                {String(value).replace(/\n$/, '')}
            </SyntaxHighlighter>
        </div>
    );
});

const MessageDisplay: React.FC<MessageDisplayProps> = ({ message }) => {
    const isUser = message.sender === Sender.User;

    const markdownComponents = {
        code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
                <CodeBlock language={match[1]} value={String(children).replace(/\n$/, '')} />
            ) : (
                <code className="bg-bunker-200 dark:bg-bunker-800 rounded-md px-1.5 py-1 text-sm font-mono text-pink-500" {...props}>
                    {children}
                </code>
            );
        },
    };

    return (
        <div className={`flex gap-4 ${isUser ? 'justify-end' : ''}`}>
            {!isUser && (
                <div className="w-8 h-8 rounded-full bg-bunker-700 flex-shrink-0 flex items-center justify-center font-bold text-white">
                    W
                </div>
            )}
            <div
                className={`max-w-2xl rounded-xl px-5 py-3 ${
                    isUser
                        ? 'bg-blue-600 text-white'
                        : 'bg-bunker-100 dark:bg-bunker-900'
                }`}
            >
                <div className="prose prose-sm dark:prose-invert max-w-none">
                     <ReactMarkdown components={markdownComponents}>
                        {message.content}
                    </ReactMarkdown>
                    {message.isStreaming && <span className="inline-block w-2 h-4 bg-bunker-400 animate-pulse ml-1" />}
                </div>
            </div>
        </div>
    );
};

export default memo(MessageDisplay);
