import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { renderToStaticMarkup } from 'react-dom/server';
import { Copy, Check, Code, Eye, Download, ChevronDown, FileCode, FileType, FileText } from 'lucide-react';

interface MarkdownPreviewProps {
  content: string;
}

export const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'raw'>('preview');
  const [copied, setCopied] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopy = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const downloadFile = (data: string, filename: string, type: string) => {
    const blob = new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExport = (format: 'md' | 'html' | 'txt' | 'pdf') => {
    if (!content) return;
    setShowExportMenu(false);

    switch (format) {
      case 'md':
        downloadFile(content, 'converted.md', 'text/markdown');
        break;
      case 'txt':
        downloadFile(content, 'converted.txt', 'text/plain');
        break;
      case 'html':
        const htmlContent = renderToStaticMarkup(
          <div className="markdown-body" style={{ fontFamily: 'Inter, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
             <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        );
        const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Markdown</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; color: #333; }
    h1, h2, h3, h4, h5, h6 { color: #111; margin-top: 1.5em; }
    code { background: #f4f4f5; padding: 0.2em 0.4em; border-radius: 4px; font-size: 0.9em; }
    pre { background: #f4f4f5; padding: 1em; border-radius: 8px; overflow-x: auto; }
    blockquote { border-left: 4px solid #e5e7eb; margin: 0; padding-left: 1em; color: #4b5563; }
    table { width: 100%; border-collapse: collapse; margin: 1em 0; }
    th, td { border: 1px solid #e5e7eb; padding: 0.5em; text-align: left; }
    th { background: #f9fafb; }
    img { max-width: 100%; height: auto; border-radius: 8px; }
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>`;
        downloadFile(fullHtml, 'converted.html', 'text/html');
        break;
      case 'pdf':
        if (previewRef.current && (window as any).html2pdf) {
           const element = previewRef.current;
           const opt = {
             margin: [0.5, 0.5],
             filename: 'converted.pdf',
             image: { type: 'jpeg', quality: 0.98 },
             html2canvas: { scale: 2, useCORS: true },
             jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
           };
           (window as any).html2pdf().set(opt).from(element).save();
        } else {
            console.error('html2pdf not found or element missing');
            alert('PDF generation library is not loaded. Please try again or refresh the page.');
        }
        break;
    }
  };

  if (!content) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
        <Eye className="w-12 h-12 mb-3 text-gray-300" />
        <p className="font-medium">Ready to convert</p>
        <p className="text-sm">Your markdown output will appear here</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50/50 z-20 relative">
        <div className="flex gap-1 p-1 bg-gray-200/60 rounded-lg">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
              activeTab === 'preview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            onClick={() => setActiveTab('raw')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${
              activeTab === 'raw'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/50'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            Raw
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                 showExportMenu 
                   ? 'bg-indigo-50 text-indigo-700' 
                   : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />
            </button>

            {showExportMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-200">
                <button
                  onClick={() => handleExport('md')}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <FileCode className="w-4 h-4 text-gray-400" />
                  Markdown (.md)
                </button>
                <button
                  onClick={() => handleExport('html')}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Code className="w-4 h-4 text-gray-400" />
                  HTML (.html)
                </button>
                <button
                  onClick={() => handleExport('pdf')}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <FileType className="w-4 h-4 text-gray-400" />
                  PDF (.pdf)
                </button>
                <button
                  onClick={() => handleExport('txt')}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-gray-400" />
                  Plain Text (.txt)
                </button>
              </div>
            )}
          </div>

          <div className="h-4 w-px bg-gray-300"></div>

          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              copied
                ? 'bg-green-100 text-green-700'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white relative">
        {activeTab === 'preview' ? (
          <div ref={previewRef} className="markdown-preview prose prose-slate prose-sm sm:prose max-w-none p-6 pb-20">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        ) : (
          <textarea
            readOnly
            value={content}
            className="w-full h-full p-6 font-mono text-sm text-gray-800 resize-none outline-none bg-gray-50"
          />
        )}
      </div>
    </div>
  );
};