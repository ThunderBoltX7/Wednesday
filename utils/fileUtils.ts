import JSZip from 'jszip';
import saveAs from 'file-saver';
import type { GeneratedFile } from '../types';

/**
 * Creates a ZIP file from an array of generated files and triggers a download.
 * @param files - An array of objects with 'path' and 'content'.
 * @param projectName - The name of the project, used for the zip file name.
 */
export const generateZip = async (files: GeneratedFile[], projectName: string): Promise<void> => {
  if (!files || files.length === 0) {
    console.error("No files to zip.");
    return;
  }
  
  const zip = new JSZip();

  files.forEach(file => {
    zip.file(file.path, file.content);
  });

  try {
    const content = await zip.generateAsync({ type: 'blob' });
    const safeProjectName = projectName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    saveAs(content, `${safeProjectName}.zip`);
  } catch (error) {
    console.error("Failed to generate zip file:", error);
  }
};

/**
 * Determines the MIME type of a file based on its path extension.
 * @param filePath - The path of the file.
 * @returns The corresponding MIME type string.
 */
export const getMimeType = (filePath: string): string => {
    const extension = filePath.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'html': return 'text/html';
        case 'css': return 'text/css';
        case 'js': case 'mjs': return 'application/javascript';
        case 'json': return 'application/json';
        case 'png': return 'image/png';
        case 'jpg': case 'jpeg': return 'image/jpeg';
        case 'gif': return 'image/gif';
        case 'svg': return 'image/svg+xml';
        default: return 'text/plain';
    }
};
