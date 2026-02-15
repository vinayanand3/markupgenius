import React from 'react';
import { FileText, Github, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              MarkGenius
              <span className="text-xs px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full font-medium">Beta</span>
            </h1>
            <p className="text-xs text-gray-500 hidden sm:block">Powered by Gemini 3 Flash</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a 
            href="#" 
            className="text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1 text-sm font-medium"
            onClick={(e) => e.preventDefault()}
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">Source</span>
          </a>
          <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
          <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>AI Powered</span>
          </div>
        </div>
      </div>
    </header>
  );
};