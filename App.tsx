
import React, { useState, useCallback } from 'react';
import { generateSketch } from './services/geminiService';
import { SketchStyle } from './types';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ImageDisplay from './components/ImageDisplay';
import Loader from './components/Loader';

interface GeneratedImage {
  id: string;
  src: string;
  style: SketchStyle;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<SketchStyle | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback((base64: string, file: File) => {
    setOriginalImage(base64);
    setImageFile(file);
    setError(null);
  }, []);

  const handleGenerateClick = async () => {
    if (!originalImage || !imageFile || !selectedStyle) {
      setError("Please upload an image and select a style first.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const generatedSrc = await generateSketch(originalImage, imageFile.type, selectedStyle);
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        src: generatedSrc,
        style: selectedStyle,
      };
      setGeneratedImages(prevImages => [newImage, ...prevImages]);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                Pencil Sketch AI
            </h1>
            <p className="mt-2 text-lg text-slate-400">
                Turn your photos into artistic sketches with a single click.
            </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls Column */}
          <div className="flex flex-col gap-6 bg-slate-800/50 p-6 rounded-xl shadow-2xl border border-slate-700">
            <ImageUploader onImageUpload={handleImageUpload} />
            <StyleSelector selectedStyle={selectedStyle} onSelectStyle={setSelectedStyle} />
            
            <div className="mt-auto pt-6">
                <button
                    onClick={handleGenerateClick}
                    disabled={!originalImage || !selectedStyle || isLoading}
                    className="w-full flex items-center justify-center text-lg font-bold bg-indigo-600 text-white py-3 px-6 rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400 transition-all duration-200 transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </>
                  ) : "3. Generate Sketch"}
                </button>
                {error && <p className="text-red-400 text-sm mt-3 text-center">{error}</p>}
            </div>
          </div>

          {/* Output Column */}
          <div className="bg-slate-800/50 p-6 rounded-xl shadow-2xl border border-slate-700 min-h-[500px]">
             <h2 className="text-2xl font-bold text-slate-200 mb-4 text-center lg:text-left">Your Sketches</h2>
             {isLoading && !generatedImages.length ? (
                <Loader message={`Creating your ${selectedStyle}...`} />
             ) : (
                <ImageDisplay images={generatedImages} />
             )}
          </div>
        </main>
        
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by Google Gemini. Built with React & Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
