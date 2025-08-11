# AI Image Transformer

A modern web application that transforms images using AI-powered art styles through the Pollinations API with the Flux Kontext model.

## Features

- **Image Upload**: Drag and drop or click to upload images (JPEG, PNG, WebP)
- **30+ Art Styles**: Choose from a comprehensive collection of art styles including:
  - Traditional painting styles (watercolor, oil painting, impressionist)
  - Digital art styles (anime, cyberpunk, synthwave)
  - Photography effects (black & white, sepia, film noir)
  - Abstract styles (cubist, pop art, surreal)
  - And many more!
- **Real-time Preview**: See your transformed images instantly
- **Download Results**: Save your transformed images locally
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components with Lucide icons
- **Image Processing**: Pollinations AI API with Flux Kontext model
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd image-transformer
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:
```env
# Pollinations API Configuration (currently no API key required)
POLLINATIONS_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload an Image**: Click the upload area or drag and drop an image file
2. **Select a Style**: Browse through categories and choose your preferred art style
3. **Transform**: Click the "Transform Image" button to apply the AI transformation
4. **Download**: Save your transformed image to your device

## API Integration

This application uses the Pollinations API with the Kontext model:

```javascript
// Example API call
const apiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?model=kontext&image=${encodeURIComponent(imageUrl)}`;
```

The application handles:
- Image upload and temporary hosting
- API request formatting
- Error handling and retry logic
- Result processing and display

## Deployment on Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/image-transformer)

### Manual Deployment

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - Go to your project settings
   - Add environment variables from `.env.example`

### Environment Variables for Production

Set these in your Vercel dashboard:

```
POLLINATIONS_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main application page
├── components/
│   ├── ImageUpload.tsx      # Image upload component
│   ├── StyleSelector.tsx    # Art style selection
│   └── TransformationResult.tsx # Results display
└── lib/
    ├── api.ts               # API integration
    ├── artStyles.ts         # Art style definitions
    └── utils.ts             # Utility functions
```

## Art Styles

The application includes 30+ predefined art styles organized into categories:

- **Painting**: Watercolor, Oil Painting, Impressionist, Acrylic, Pastel
- **Digital Art**: Modern Digital, Anime, Pixel Art, Cyberpunk, Synthwave
- **Photography**: Black & White, Sepia, Film Noir, Vintage
- **Illustration**: Comic Book, Pencil Sketch, Line Art, Cartoon
- **Abstract**: Abstract, Cubist, Pop Art, Surreal
- **Vintage**: Retro and vintage effects

Each style includes:
- Descriptive name and category
- Detailed description
- Optimized prompt for the AI model

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Pollinations AI](https://pollinations.ai/) for the image transformation API
- [Flux Kontext Model](https://pollinations.ai/) for AI-powered image processing
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) for icons
