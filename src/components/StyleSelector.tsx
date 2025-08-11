'use client';

import React, { useState } from 'react';
import { artStyles, categories, getStylesByCategory, type ArtStyle } from '@/lib/artStyles';
import { cn } from '@/lib/utils';

interface StyleSelectorProps {
  selectedStyle: ArtStyle | null;
  onStyleSelect: (style: ArtStyle) => void;
  disabled?: boolean;
}

export default function StyleSelector({
  selectedStyle,
  onStyleSelect,
  disabled = false,
}: StyleSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('painting');

  const currentStyles = getStylesByCategory(selectedCategory as ArtStyle['category']);

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Art Style</h3>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              disabled={disabled}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Category Description */}
        <p className="text-sm text-gray-600 mb-4">
          {categories.find(c => c.id === selectedCategory)?.description}
        </p>
      </div>

      {/* Style Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentStyles.map((style) => (
          <div
            key={style.id}
            onClick={() => !disabled && onStyleSelect(style)}
            className={cn(
              'border-2 rounded-lg p-4 cursor-pointer transition-all',
              selectedStyle?.id === style.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-gray-900">{style.name}</h4>
              {selectedStyle?.id === style.id && (
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-3">{style.description}</p>
            <div className="text-xs text-gray-500 bg-gray-100 rounded p-2">
              <span className="font-medium">Prompt:</span> {style.prompt}
            </div>
          </div>
        ))}
      </div>

      {selectedStyle && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Selected Style: {selectedStyle.name}</h4>
          <p className="text-sm text-blue-700">{selectedStyle.description}</p>
        </div>
      )}
    </div>
  );
}
