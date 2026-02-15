import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { MarkdownPreview } from './components/MarkdownPreview';
import { ConversionStyle, InputMode } from './types';
import { convertTextToMarkdown, fetchUrlContent } from './services/gemini';
import { AlertCircle, PenLine, Globe, Link as LinkIcon, AlignLeft } from 'lucide-react';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [urlInput, setUrlInput] = useState<string>("");
  const [inputMode, setInputMode] = useState<InputMode>('text');
  
  const [outputMarkdown, setOutputMarkdown] = useState<string>("");
  const [style, setStyle] = useState<ConversionStyle>(ConversionStyle.STANDARD);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleConvert = useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      let contentToConvert = inputText;
      let isHtml = false;

      if (inputMode === 'url') {
        if (!urlInput.trim()) {
          throw new Error("Please enter a URL.");
        }
        contentToConvert = await fetchUrlContent(urlInput);
        isHtml = true;
      } else {
        if (!inputText.trim()) {
          throw new Error("Please enter some text to convert.");
        }
      }
      
      const markdown = await convertTextToMarkdown(contentToConvert, style, isHtml);
      setOutputMarkdown(markdown);
    } catch (err: any) {
      setError(err.message || "Something went wrong during conversion.");
    } finally {
      setIsLoading(false);
    }
  }, [inputText, urlInput, inputMode, style]);

  const handleClear = useCallback(() => {
    if (inputMode === 'text') {
      setInputText("");
    } else {
      setUrlInput("");
    }
    setOutputMarkdown("");
    setError(null);
  }, [inputMode]);

  const hasInput = inputMode === 'text' ? inputText.length > 0 : urlInput.length > 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans text-slate-900">
      <Header />

      {/* Changed h-screen calc to min-h to allow scrolling on mobile */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col min-h-[calc(100vh-64px)]">
        
        <Controls 
          selectedStyle={style}
          onStyleChange={setStyle}
          inputMode={inputMode}
          onInputModeChange={setInputMode}
          onConvert={handleConvert}
          onClear={handleClear}
          isLoading={isLoading}
          hasInput={hasInput}
        />

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-fadeIn">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Error</p>
              <p className="text-sm opacity-90">{error}</p>
            </div>
          </div>
        )}

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
          {/* Input Section */}
          <div className="flex flex-col h-[500px] lg:h-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group transition-all relative">
            
            {/* Input Header - Simplified */}
            <div className="px-4 py-3 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                {inputMode === 'text' ? (
                  <>
                    <AlignLeft className="w-4 h-4 text-indigo-500" />
                    <span>Input Text</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4 text-indigo-500" />
                    <span>Source URL</span>
                  </>
                )}
              </div>

              <div className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-100 rounded">
                {inputMode === 'text' ? `${inputText.length} chars` : 'URL Mode'}
              </div>
            </div>

            {/* Input Body */}
            <div className="flex-1 relative">
              {inputMode === 'text' ? (
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste your text here to convert it into Markdown..."
                  className="w-full h-full p-5 resize-none outline-none text-gray-700 text-base leading-relaxed placeholder:text-gray-300 focus:bg-indigo-50/10 transition-colors"
                  spellCheck={false}
                />
              ) : (
                <div className="p-8 h-full flex flex-col items-center justify-center bg-gray-50/30">
                  <div className="w-full max-w-md space-y-4">
                    <div className="text-center mb-6">
                       <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                         <Globe className="w-6 h-6" />
                       </div>
                       <h3 className="text-lg font-semibold text-gray-900">Import from URL</h3>
                       <p className="text-sm text-gray-500 mt-1">
                         Enter a website URL to fetch and convert its content.
                       </p>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <LinkIcon className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="url"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                        placeholder="https://example.com/article"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm"
                        onKeyDown={(e) => e.key === 'Enter' && hasInput && handleConvert()}
                      />
                    </div>
                    
                    <div className="text-xs text-center text-gray-400">
                      Works best with blogs, documentation, and news articles.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Output Section */}
          <div className="h-[500px] lg:h-auto">
             <MarkdownPreview content={outputMarkdown} />
          </div>
        </div>

        <div className="text-center pb-6">
            <p className="text-xs text-gray-400">
                AI may produce inaccurate information. Please verify important details.
            </p>
        </div>
      </main>
    </div>
  );
};

export default App;