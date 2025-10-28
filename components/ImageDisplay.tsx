
import React from 'react';

interface ImageDisplayProps {
  images: { id: string; src: string; style: string }[];
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ images }) => {
  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-slate-800/50 rounded-lg p-8 text-slate-400">
        Your generated sketches will appear here.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
      {images.map((image) => (
        <div key={image.id} className="bg-slate-800 rounded-lg shadow-lg overflow-hidden group">
          <div className="relative">
            <img src={image.src} alt={`Sketch in ${image.style} style`} className="w-full h-auto object-cover aspect-square" />
             <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <a
                    href={image.src}
                    download={`sketch-${image.style.toLowerCase().replace(/\s+/g, '-')}.png`}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 transition-transform duration-200 transform group-hover:scale-100 scale-90"
                 >
                    <DownloadIcon />
                    Download
                 </a>
             </div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-slate-200">{image.style}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageDisplay;
