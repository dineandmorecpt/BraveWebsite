import { useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  videoSrc?: string;
  posterImage: string;
  className?: string;
  aspectRatio?: 'video' | 'square';
}

const VideoPlayer = ({
  videoSrc,
  posterImage,
  className = '',
  aspectRatio = 'video'
}: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, we would play/pause the video element
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // In a real implementation, we would mute/unmute the video element
  };

  return (
    <div 
      className={`relative overflow-hidden rounded-lg shadow-lg bg-brave-light-gray ${
        aspectRatio === 'video' ? 'aspect-video' : 'aspect-square'
      } ${className}`}
    >
      {/* Video placeholder with poster image */}
      <img 
        src={posterImage} 
        alt="Video preview" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Video controls overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
        <button 
          onClick={togglePlay}
          className="bg-brave-teal hover:bg-brave-teal-dark text-white rounded-full w-16 h-16 flex items-center justify-center transition duration-300"
          aria-label={isPlaying ? "Pause video" : "Play video"}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
      </div>
      
      {/* Video player controls (visible when video is playing) */}
      {isPlaying && (
        <div className="absolute bottom-4 left-4 right-4 bg-black bg-opacity-70 text-white p-2 rounded-lg flex items-center">
          <button 
            onClick={togglePlay}
            className="mr-3"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          
          <div className="h-1 bg-gray-600 flex-grow relative">
            <div className="absolute h-full w-1/3 bg-brave-teal"></div>
          </div>
          
          <span className="ml-3 text-sm">0:00/3:53</span>
          
          <button 
            onClick={toggleMute}
            className="ml-3"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      )}
      
      {/* Actual video element - hidden until play is clicked */}
      {videoSrc && isPlaying && (
        <video 
          className="absolute inset-0 w-full h-full object-cover"
          src={videoSrc}
          muted={isMuted}
          autoPlay
          controls={false}
        ></video>
      )}
    </div>
  );
};

export default VideoPlayer;
