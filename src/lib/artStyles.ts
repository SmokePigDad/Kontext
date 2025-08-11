export interface ArtStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
  category: 'painting' | 'digital' | 'photography' | 'illustration' | 'abstract' | 'vintage';
  preview?: string;
}

export const artStyles: ArtStyle[] = [
  // Painting Styles
  {
    id: 'watercolor',
    name: 'Watercolor',
    description: 'Soft, flowing watercolor painting style',
    prompt: 'transform this image into a beautiful watercolor painting with soft flowing colors and paper texture',
    category: 'painting'
  },
  {
    id: 'oil-painting',
    name: 'Oil Painting',
    description: 'Rich, textured oil painting style',
    prompt: 'transform this image into a classical oil painting with rich textures and brushstrokes',
    category: 'painting'
  },
  {
    id: 'impressionist',
    name: 'Impressionist',
    description: 'Impressionist painting style with visible brushstrokes',
    prompt: 'transform this image into an impressionist painting with visible brushstrokes and light effects',
    category: 'painting'
  },
  {
    id: 'acrylic',
    name: 'Acrylic Paint',
    description: 'Bold acrylic painting style',
    prompt: 'transform this image into a vibrant acrylic painting with bold colors and texture',
    category: 'painting'
  },
  {
    id: 'pastel',
    name: 'Pastel',
    description: 'Soft pastel drawing style',
    prompt: 'transform this image into a soft pastel drawing with gentle colors and smooth blending',
    category: 'painting'
  },

  // Digital Art Styles
  {
    id: 'digital-art',
    name: 'Digital Art',
    description: 'Modern digital art style',
    prompt: 'transform this image into modern digital art with clean lines and vibrant colors',
    category: 'digital'
  },
  {
    id: 'anime',
    name: 'Anime',
    description: 'Japanese anime art style',
    prompt: 'transform this image into anime art style with characteristic features and shading',
    category: 'digital'
  },
  {
    id: 'pixel-art',
    name: 'Pixel Art',
    description: '8-bit pixel art style',
    prompt: 'transform this image into retro pixel art with 8-bit style and limited color palette',
    category: 'digital'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    description: 'Futuristic cyberpunk aesthetic',
    prompt: 'transform this image into cyberpunk style with neon colors and futuristic elements',
    category: 'digital'
  },
  {
    id: 'synthwave',
    name: 'Synthwave',
    description: 'Retro synthwave aesthetic',
    prompt: 'transform this image into synthwave style with neon grids and 80s retro aesthetic',
    category: 'digital'
  },

  // Photography Styles
  {
    id: 'black-white',
    name: 'Black & White',
    description: 'Classic black and white photography',
    prompt: 'transform this image into dramatic black and white photography with high contrast',
    category: 'photography'
  },
  {
    id: 'sepia',
    name: 'Sepia',
    description: 'Vintage sepia tone',
    prompt: 'transform this image into vintage sepia tone photography with warm brown tones',
    category: 'photography'
  },
  {
    id: 'film-noir',
    name: 'Film Noir',
    description: 'Dramatic film noir style',
    prompt: 'transform this image into film noir style with dramatic shadows and high contrast',
    category: 'photography'
  },
  {
    id: 'vintage-photo',
    name: 'Vintage Photo',
    description: 'Old vintage photograph style',
    prompt: 'transform this image into a vintage photograph with aged colors and film grain',
    category: 'vintage'
  },

  // Illustration Styles
  {
    id: 'comic-book',
    name: 'Comic Book',
    description: 'Comic book illustration style',
    prompt: 'transform this image into comic book style with bold outlines and pop art colors',
    category: 'illustration'
  },
  {
    id: 'sketch',
    name: 'Pencil Sketch',
    description: 'Hand-drawn pencil sketch',
    prompt: 'transform this image into a detailed pencil sketch with shading and crosshatching',
    category: 'illustration'
  },
  {
    id: 'line-art',
    name: 'Line Art',
    description: 'Clean line art illustration',
    prompt: 'transform this image into clean line art with minimal colors and bold outlines',
    category: 'illustration'
  },
  {
    id: 'cartoon',
    name: 'Cartoon',
    description: 'Playful cartoon style',
    prompt: 'transform this image into a playful cartoon style with exaggerated features and bright colors',
    category: 'illustration'
  },

  // Abstract Styles
  {
    id: 'abstract',
    name: 'Abstract',
    description: 'Abstract artistic interpretation',
    prompt: 'transform this image into abstract art with geometric shapes and bold colors',
    category: 'abstract'
  },
  {
    id: 'cubist',
    name: 'Cubist',
    description: 'Cubist art style',
    prompt: 'transform this image into cubist style with geometric shapes and multiple perspectives',
    category: 'abstract'
  },
  {
    id: 'pop-art',
    name: 'Pop Art',
    description: 'Bold pop art style',
    prompt: 'transform this image into pop art style with bright colors and bold patterns',
    category: 'abstract'
  },

  // Additional Unique Styles
  {
    id: 'stained-glass',
    name: 'Stained Glass',
    description: 'Colorful stained glass window style',
    prompt: 'transform this image into a stained glass window with colorful glass segments and lead lines',
    category: 'illustration'
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    description: 'Ancient mosaic tile art',
    prompt: 'transform this image into a mosaic artwork made of small colored tiles',
    category: 'illustration'
  },
  {
    id: 'graffiti',
    name: 'Graffiti',
    description: 'Street art graffiti style',
    prompt: 'transform this image into street art graffiti with spray paint effects and urban style',
    category: 'digital'
  },
  {
    id: 'renaissance',
    name: 'Renaissance',
    description: 'Classical Renaissance painting',
    prompt: 'transform this image into a Renaissance painting with classical composition and techniques',
    category: 'painting'
  },
  {
    id: 'art-nouveau',
    name: 'Art Nouveau',
    description: 'Elegant Art Nouveau style',
    prompt: 'transform this image into Art Nouveau style with flowing lines and natural motifs',
    category: 'illustration'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean minimalist design',
    prompt: 'transform this image into minimalist art with simple shapes and limited color palette',
    category: 'abstract'
  },
  {
    id: 'steampunk',
    name: 'Steampunk',
    description: 'Victorian steampunk aesthetic',
    prompt: 'transform this image into steampunk style with brass gears and Victorian industrial elements',
    category: 'digital'
  },
  {
    id: 'gothic',
    name: 'Gothic',
    description: 'Dark gothic art style',
    prompt: 'transform this image into gothic art style with dark atmosphere and medieval elements',
    category: 'illustration'
  },
  {
    id: 'surreal',
    name: 'Surreal',
    description: 'Dreamlike surreal art',
    prompt: 'transform this image into surreal art with dreamlike and impossible elements',
    category: 'abstract'
  },
  {
    id: 'photorealistic',
    name: 'Photorealistic',
    description: 'Hyper-realistic rendering',
    prompt: 'transform this image into photorealistic art with incredible detail and realism',
    category: 'digital'
  }
];

export const getStylesByCategory = (category: ArtStyle['category']) => {
  return artStyles.filter(style => style.category === category);
};

export const getStyleById = (id: string) => {
  return artStyles.find(style => style.id === id);
};

export const categories = [
  { id: 'painting', name: 'Painting', description: 'Traditional painting styles' },
  { id: 'digital', name: 'Digital Art', description: 'Modern digital art styles' },
  { id: 'photography', name: 'Photography', description: 'Photographic effects' },
  { id: 'illustration', name: 'Illustration', description: 'Illustration and drawing styles' },
  { id: 'abstract', name: 'Abstract', description: 'Abstract and artistic interpretations' },
  { id: 'vintage', name: 'Vintage', description: 'Retro and vintage effects' }
] as const;
