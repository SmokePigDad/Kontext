export interface TransformationRequest {
  imageFile: File;
  prompt: string;
  style?: string;
}

export interface TransformationResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

/**
 * Upload image to a temporary hosting service and get a public URL
 * For this demo, we'll use a simple approach with base64 data URLs
 * In production, you might want to use a proper image hosting service
 */
export async function uploadImageToTempUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        resolve(reader.result as string);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Transform image using Pollinations API with Kontext model
 */
export async function transformImage(request: TransformationRequest): Promise<TransformationResponse> {
  try {
    // First, we need to get a public URL for the image
    // For demo purposes, we'll upload to a temporary service
    // In production, you'd want to use your own image hosting
    const imageUrl = await uploadImageForTransformation(request.imageFile);
    
    // Construct the Pollinations API URL
    const prompt = encodeURIComponent(request.prompt);
    const apiUrl = `https://image.pollinations.ai/prompt/${prompt}?model=kontext&image=${encodeURIComponent(imageUrl)}`;
    
    // Make the request to Pollinations API
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'image/*',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    // Get the image blob and create a URL for it
    const blob = await response.blob();
    const transformedImageUrl = URL.createObjectURL(blob);

    return {
      success: true,
      imageUrl: transformedImageUrl,
    };
  } catch (error) {
    console.error('Image transformation failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Upload image to a temporary hosting service for use with Pollinations API
 * This is a simplified implementation - in production you'd use a proper service
 */
async function uploadImageForTransformation(file: File): Promise<string> {
  // For this demo, we'll use a free image hosting service
  // In production, you should use your own image hosting solution
  
  const formData = new FormData();
  formData.append('image', file);

  try {
    // Using a free image hosting service for demo purposes
    // You should replace this with your own image hosting solution
    const response = await fetch('https://api.imgur.com/3/image', {
      method: 'POST',
      headers: {
        'Authorization': 'Client-ID 546c25a59c58ad7', // Public Imgur client ID for demo
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload image to hosting service');
    }

    const data = await response.json();
    return data.data.link;
  } catch (error) {
    console.error('Failed to upload to Imgur, falling back to local method:', error);
    
    // Fallback: convert to base64 and use a data URL
    // Note: This won't work with external APIs that expect HTTP URLs
    // This is just for demo purposes
    return await uploadImageToTempUrl(file);
  }
}


