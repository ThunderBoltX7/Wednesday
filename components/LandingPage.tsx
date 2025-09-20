import React from 'react';
import { CodeIcon } from './icons/Icons';
import { APP_NAME } from '../constants';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-bunker-400 dark:text-bunker-600 p-8">
      <CodeIcon className="w-24 h-24 mb-6" />
      <h2 className="text-2xl font-bold text-bunker-700 dark:text-bunker-200">
        Welcome to the {APP_NAME} Code Generator
      </h2>
      <p className="max-w-md mt-2">
        Configure your project on the left and click "Generate Project" to see your files here. You'll be able to view, edit, and download your project once it's created.
      </p>
    </div>
  );
};

export default LandingPage;
