
import React from 'react';
import { SketchStyle } from '../types';

interface StyleSelectorProps {
  selectedStyle: SketchStyle | null;
  onSelectStyle: (style: SketchStyle) => void;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelectStyle }) => {
  const styles = Object.values(SketchStyle);

  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-slate-300 mb-2">2. Choose a Sketch Style</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {styles.map((style) => (
          <button
            key={style}
            onClick={() => onSelectStyle(style)}
            className={`p-4 text-center rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500
              ${selectedStyle === style ? 'bg-indigo-600 text-white font-semibold shadow-lg scale-105' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;
