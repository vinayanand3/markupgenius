import React from 'react';
import { ConversionStyle, InputMode } from '../types';
import { Settings2, ArrowRightLeft, Loader2, Trash2, AlignLeft, Globe } from 'lucide-react';

interface ControlsProps {
  selectedStyle: ConversionStyle;
  onStyleChange: (style: ConversionStyle) => void;
  inputMode: InputMode;
  onInputModeChange: (mode: InputMode) => void;
  onConvert: () => void;
  onClear: () => void;
  isLoading: boolean;
  hasInput: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  selectedStyle,
  onStyleChange,
  inputMode,
  onInputModeChange,
  onConvert,
  onClear,
  isLoading,
  hasInput
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-4 mb-6">
      
      {/* Left Side: Input Mode & Style */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
        
        {/* Input Mode Toggle */}
        <div className="bg-gray-100 p-1 rounded-lg flex items-center w-full sm:w-auto">
          <button
            onClick={() => onInputModeChange('text')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              inputMode === 'text'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <AlignLeft className="w-4 h-4" />
            Text
          </button>
          <button
            onClick={() => onInputModeChange('url')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              inputMode === 'url'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Globe className="w-4 h-4" />
            URL
          </button>
        </div>

        <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

        {/* Style Selector */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <Settings2 className="w-5 h-5" />
          </div>
          <div className="flex-1 sm:flex-none relative">
            <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-0.5">Style</label>
            <select 
              value={selectedStyle}
              onChange={(e) => onStyleChange(e.target.value as ConversionStyle)}
              className="w-full sm:w-56 bg-transparent border-none text-gray-900 text-sm font-semibold p-0 pr-8 focus:ring-0 cursor-pointer"
              disabled={isLoading}
            >
              {Object.values(ConversionStyle).map((style) => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Right Side: Actions */}
      <div className="flex items-center gap-2 w-full lg:w-auto border-t lg:border-t-0 pt-4 lg:pt-0 border-gray-100">
         <button
          onClick={onClear}
          disabled={isLoading || !hasInput}
          className="flex-1 sm:flex-none px-4 py-2.5 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
        <button
          onClick={onConvert}
          disabled={isLoading || !hasInput}
          className="flex-1 sm:flex-none px-6 py-2.5 text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg transition-all font-medium shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2 min-w-[140px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing
            </>
          ) : (
            <>
              <ArrowRightLeft className="w-4 h-4" />
              Convert
            </>
          )}
        </button>
      </div>
    </div>
  );
};