import { useEffect } from 'react';

interface ImagePreloaderProps {
  images: string[];
}

const ImagePreloader = ({ images }: ImagePreloaderProps) => {
  useEffect(() => {
    // Preload images in the background
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [images]);

  return null; // This component doesn't render anything
};

export default ImagePreloader;