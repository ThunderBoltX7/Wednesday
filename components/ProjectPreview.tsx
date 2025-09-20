import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { GeneratedFile } from '../types';
import { generateZip, getMimeType } from '../utils/fileUtils';
import EnhancedCodeEditor from './EnhancedCodeEditor';
import { EyeIcon } from './icons/Icons';

interface ProjectPreviewProps {
  files: GeneratedFile[];
  projectName: string;
  onFileContentChange: (path: string, newContent: string) => void;
}

type ActiveTab = 'editor' | 'preview';

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ files, projectName, onFileContentChange }) => {
  const [selectedFilePath, setSelectedFilePath] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<ActiveTab>('editor');
  const [previewContent, setPreviewContent] = useState('');
  
  const blobUrlCache = useRef(new Map<string, string>());

  useEffect(() => {
    // Auto-select the first file if none is selected
    if (files && files.length > 0 && !selectedFilePath) {
        const firstFile = files.find(f => f.path.endsWith('index.html')) || files[0];
        setSelectedFilePath(firstFile.path);
    }
  }, [files, selectedFilePath]);

  useEffect(() => {
    // Generate preview content whenever files change
    const htmlFile = files.find(f => f.path.endsWith('index.html'));
    if (!htmlFile) {
      setPreviewContent('<html><body><h1>No index.html file to preview.</h1></body></html>');
      return;
    }
    
    // Clean up old blob URLs before creating new ones
    blobUrlCache.current.forEach(url => URL.revokeObjectURL(url));
    blobUrlCache.current.clear();

    const fileMap = new Map(files.map(f => [f.path, f]));

    const getBlobUrl = (path: string): string | null => {
        if (blobUrlCache.current.has(path)) {
            return blobUrlCache.current.get(path)!;
        }
        const file = fileMap.get(path);
        if (!file) return null;

        const blob = new Blob([file.content], { type: getMimeType(file.path) });
        const url = URL.createObjectURL(blob);
        blobUrlCache.current.set(path, url);
        return url;
    };

    let processedHtml = htmlFile.content.replace(/(src|href)=["'](\.?\/?[^"']+)["']/g, (match, attr, rawPath) => {
        // Don't replace absolute URLs or mailto links
        if (rawPath.startsWith('http') || rawPath.startsWith('//') || rawPath.startsWith('mailto:')) {
            return match;
        }
        const resolvedPath = rawPath.startsWith('./') ? rawPath.substring(2) : rawPath;
        const blobUrl = getBlobUrl(resolvedPath);
        return blobUrl ? `${attr}="${blobUrl}"` : match;
    });

    setPreviewContent(processedHtml);

    // Cleanup function for when the component unmounts
    return () => {
        blobUrlCache.current.forEach(url => URL.revokeObjectURL(url));
    };
  }, [files]);

  const selectedFile = useMemo(() => {
    return files.find(f => f.path === selectedFilePath) || null;
  }, [files, selectedFilePath]);

  const filteredFiles = useMemo(() => {
    return files.filter(file => file.path.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [files, searchTerm]);
  
  const handleDownload = () => {
    generateZip(files, projectName);
  };
  
  const isPreviewable = files.some(f => f.path.endsWith('index.html'));

  return (
    <div className="flex h-full w-full bg-bunker-white dark:bg-bunker-950">
      <div className="w-64 h-full bg-bunker-50 dark:bg-bunker-950 border-r border-bunker-200 dark:border-bunker-800 flex flex-col">
        <div className="p-4 border-b border-bunker-200 dark:border-bunker-800">
          <h3 className="font-bold text-lg truncate">{projectName}</h3>
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full mt-2 px-2 py-1.5 text-sm rounded-md bg-bunker-100 dark:bg-bunker-900 border border-bunker-200 dark:border-bunker-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          <ul>
            {filteredFiles.map((file) => (
              <li key={file.path}>
                <button
                  onClick={() => {
                    setSelectedFilePath(file.path);
                    setActiveTab('editor'); // Switch to editor when a file is clicked
                  }}
                  className={`w-full text-left px-4 py-2 text-sm truncate ${
                    selectedFilePath === file.path
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-bunker-100 dark:hover:bg-bunker-900'
                  }`}
                >
                  {file.path.split('/').pop()}
                </button>
              </li>
            ))}
          </ul>
        </div>
         <div className="p-4 border-t border-bunker-200 dark:border-bunker-800">
            <button
                onClick={handleDownload}
                className="w-full py-2 px-4 rounded-lg text-white font-semibold bg-blue-600 hover:bg-blue-700 transition-colors"
            >
                Download .zip
            </button>
        </div>
      </div>
      <div className="flex-1 flex flex-col">
          <div className="flex border-b border-bunker-200 dark:border-bunker-800">
              <button onClick={() => setActiveTab('editor')} className={`px-4 py-2 text-sm font-medium ${activeTab === 'editor' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-bunker-500'}`}>Editor</button>
              {isPreviewable && (
                <button onClick={() => setActiveTab('preview')} className={`px-4 py-2 text-sm font-medium flex items-center gap-2 ${activeTab === 'preview' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-bunker-500'}`}>
                    <EyeIcon className="w-4 h-4" /> Live Preview
                </button>
              )}
          </div>
        {activeTab === 'editor' && (
            selectedFile ? (
            <EnhancedCodeEditor
                key={selectedFile.path}
                filePath={selectedFile.path}
                fileContent={selectedFile.content}
                onContentChange={(newContent) => onFileContentChange(selectedFile.path, newContent)}
            />
            ) : (
            <div className="flex items-center justify-center h-full text-bunker-400">
                Select a file to view its content
            </div>
            )
        )}
        {activeTab === 'preview' && isPreviewable && (
            <iframe
                srcDoc={previewContent}
                title="Live Preview"
                className="w-full h-full border-none bg-white"
                sandbox="allow-scripts allow-same-origin"
            />
        )}
      </div>
    </div>
  );
};

export default ProjectPreview;
