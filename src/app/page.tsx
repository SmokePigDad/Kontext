'use client';

import React, { useState } from 'react';
import { Palette, Sparkles } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import StyleSelector from '@/components/StyleSelector';
import TransformationResult from '@/components/TransformationResult';
import { transformImage } from '@/lib/api';
import type { ArtStyle } from '@/lib/artStyles';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle | null>(null);
  const [transformedImageUrl, setTransformedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setTransformedImageUrl(null);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setTransformedImageUrl(null);
    setError(null);
  };

  const handleStyleSelect = (style: ArtStyle) => {
    setSelectedStyle(style);
    setError(null);
  };

  const handleTransform = async () => {
    if (!selectedImage || !selectedStyle) return;

    setIsLoading(true);
    setError(null);
    setTransformedImageUrl(null);

    try {
      const result = await transformImage({
        imageFile: selectedImage,
        prompt: selectedStyle.prompt,
        style: selectedStyle.id,
      });

      if (result.success && result.imageUrl) {
        setTransformedImageUrl(result.imageUrl);
      } else {
        setError(result.error || 'Transformation failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    handleTransform();
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedStyle(null);
    setTransformedImageUrl(null);
    setError(null);
  };

  const canTransform = selectedImage && selectedStyle && !isLoading;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Palette className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Image Transformer</h1>
              <p className="text-sm text-gray-600">Transform your images with AI-powered art styles</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Step 1: Upload Image */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                1
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Upload Your Image</h2>
            </div>
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              onClearImage={handleClearImage}
              disabled={isLoading}
            />
          </section>

          {/* Step 2: Select Style */}
          {selectedImage && (
            <section className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                  2
                </div>
                <h2 className="text-xl font-semibold text-gray-900">Select Art Style</h2>
              </div>
              <StyleSelector
                selectedStyle={selectedStyle}
                onStyleSelect={handleStyleSelect}
                disabled={isLoading}
              />
            </section>
          )}

          {/* Transform Button */}
          {selectedImage && selectedStyle && (
            <div className="flex justify-center">
              <button
                onClick={handleTransform}
                disabled={!canTransform}
                className="flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="h-6 w-6 mr-3" />
                {isLoading ? 'Transforming...' : 'Transform Image'}
              </button>
            </div>
          )}

          {/* Step 3: Results */}
          <section className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">
                3
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Your Transformed Image</h2>
            </div>
            <TransformationResult
              originalImage={selectedImage}
              transformedImageUrl={transformedImageUrl}
              selectedStyle={selectedStyle}
              isLoading={isLoading}
              error={error}
              onRetry={handleRetry}
              onReset={handleReset}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p>Powered by Pollinations AI with Flux Kontext model</p>
            <p className="mt-1">Transform your images with the power of artificial intelligence</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
