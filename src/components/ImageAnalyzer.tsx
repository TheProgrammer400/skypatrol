import React, { useState, useCallback, useRef } from 'react';
import { segmentRooftopImage } from '../services/geminiService';
import Spinner from './Spinner';

const ImageAnalyzer: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [segmentedImage, setSegmentedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);
      setSegmentedImage(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!file) {
      setError("Please select an image file first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setSegmentedImage(null);
    try {
      const resultImageUrl = await segmentRooftopImage(file);
      setSegmentedImage(resultImageUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [file]);

  const handleDownload = () => {
    if (!segmentedImage) return;
    const link = document.createElement('a');
    link.href = segmentedImage;
    link.download = 'segmented_rooftop_mask.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const resetState = () => {
    setOriginalImage(null);
    setSegmentedImage(null);
    setFile(null);
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <section className="py-24 animate-fade-in-up">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white">
          <span className="text-brand-cyan font-mono mr-2">03.</span> Image Analyzer
        </h2>
        <p className="mt-4 text-lg text-slate-dark max-w-2xl mx-auto">
          Upload an aerial image to begin. Our AI will process it and highlight all rooftop areas.
        </p>
      </div>
      
      <div className="bg-light-navy/95 backdrop-blur-sm p-8 rounded-lg shadow-2xl max-w-4xl mx-auto section-glow">
        {!originalImage && (
            <label htmlFor="imageUpload" className="flex flex-col items-center justify-center border-2 border-dashed border-lightest-navy rounded-lg p-12 text-center cursor-pointer hover:border-brand-cyan hover:bg-lightest-navy/20 transition-colors duration-300">
                 <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    ref={fileInputRef}
                    id="imageUpload"
                />
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mx-auto text-slate-dark"><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" /></svg>
                <p className="mt-4 text-white font-semibold">Click to upload an image</p>
                <p className="text-sm text-slate-dark mt-1">PNG, JPG, or WEBP</p>
            </label>
        )}

        {originalImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Original Image</h3>
              <img src={originalImage} alt="Original upload" className="rounded-lg w-full h-auto object-contain max-h-96" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2 text-center">Segmented Mask</h3>
              <div className="bg-dark-navy rounded-lg aspect-square flex items-center justify-center w-full h-auto max-h-96">
                {isLoading && <Spinner />}
                {segmentedImage && !isLoading && <img src={segmentedImage} alt="Segmented rooftop" className="rounded-lg object-contain w-full h-full" />}
                {!isLoading && !segmentedImage && <p className="text-slate-dark">Analysis will appear here</p>}
              </div>
            </div>
          </div>
        )}

        {error && <p className="text-red-400 mt-6 text-center">{error}</p>}
        
        {originalImage && (
            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                onClick={handleAnalyze}
                disabled={isLoading || !file}
                className="w-full sm:w-auto bg-brand-cyan text-dark-navy font-bold py-3 px-8 rounded-lg hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transform hover:-translate-y-1"
                >
                {isLoading && <Spinner />}
                {isLoading ? 'Analyzing...' : 'Run Analysis'}
                </button>
                {segmentedImage && (
                    <button
                        onClick={handleDownload}
                        className="w-full sm:w-auto bg-transparent border border-brand-cyan text-brand-cyan font-medium py-3 px-8 rounded-lg hover:bg-brand-cyan/10 transition-colors"
                    >
                        Download Mask
                    </button>
                )}
                 <button
                    onClick={resetState}
                    className="w-full sm:w-auto text-slate-dark hover:text-white transition-colors"
                >
                    Clear
                </button>
            </div>
        )}
      </div>
    </section>
  );
};

export default ImageAnalyzer;