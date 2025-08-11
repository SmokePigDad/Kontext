'use client';

import React from 'react';
import { Download, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';
import { downloadImage, generateFilename } from '@/lib/utils';
import type { ArtStyle } from '@/lib/artStyles';

interface TransformationResultProps {
  originalImage: File | null;
  transformedImageUrl: string | null;
  selectedStyle: ArtStyle | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onReset: () => void;
}

export default function TransformationResult({
  originalImage,
  transformedImageUrl,
  selectedStyle,
  isLoading,
  error,
  onRetry,
  onReset,
}: TransformationResultProps) {
  const handleDownload = () => {
    if (transformedImageUrl && originalImage && selectedStyle) {
      const filename = generateFilename(originalImage.name, selectedStyle.id);
      downloadImage(transformedImageUrl, filename);
    }
  };

  if (!originalImage && !transformedImageUrl && !isLoading && !error) {
    return null;
  }

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Transformation Result</h3>

      {/* Loading State */}
      {isLoading && (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-900 mb-2">Transforming your image...</p>
          <p className="text-sm text-gray-500">
            Applying {selectedStyle?.name} style using AI
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="border-2 border-red-200 rounded-lg p-6 bg-red-50">
          <div className="flex items-center mb-4">
            <AlertCircle className="h-6 w-6 text-red-600 mr-2" />
            <h4 className="text-lg font-medium text-red-900">Transformation Failed</h4>
          </div>
          <p className="text-sm text-red-700 mb-4">{error}</p>
          <div className="flex space-x-3">
            <button
              onClick={onRetry}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Try Again
            </button>
            <button
              onClick={onReset}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
      )}

      {/* Success State */}
      {transformedImageUrl && !isLoading && !error && (
        <div className="space-y-6">
          {/* Success Message */}
          <div className="flex items-center p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <p className="text-sm text-green-700">
              Image successfully transformed with {selectedStyle?.name} style!
            </p>
          </div>

          {/* Image Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Original Image */}
            {originalImage && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Original</h4>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={URL.createObjectURL(originalImage)}
                    alt="Original"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            )}

            {/* Transformed Image */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">
                Transformed ({selectedStyle?.name})
              </h4>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <img
                  src={transformedImageUrl}
                  alt="Transformed"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Image
            </button>
            <button
              onClick={onReset}
              className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Transform Another
            </button>
          </div>

          {/* Style Info */}
          {selectedStyle && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <h5 className="font-medium text-gray-900 mb-2">Style Details</h5>
              <p className="text-sm text-gray-600 mb-2">{selectedStyle.description}</p>
              <p className="text-xs text-gray-500">
                <span className="font-medium">Prompt used:</span> {selectedStyle.prompt}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
