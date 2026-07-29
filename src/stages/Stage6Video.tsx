import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, HelpCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { LESSONS } from '../lib/lesson-data';
import { useLesson } from '../context/LessonContext';

export default function Stage6Video() {
  const { currentLesson } = useLesson();
  const lesson = LESSONS[(currentLesson > 0 ? currentLesson : 1) - 1];
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [videoId, setVideoId] = useState<string | null>(null);

  // Use lesson-specific video URL if available, otherwise use default
  const videoUrl = lesson.videoUrl || 'https://www.youtube.com/watch?v=GKOoIqoqCxc';
  const videoTitle = lesson.videoTitle || 'Watch & Learn';
  const discussionQuestions = lesson.discussionQuestions || [
    "What was one cool thing the robot could do?",
    "Does AI have a real brain like we do?"
  ];

  // Extract video ID from URL
  useEffect(() => {
    const extractVideoId = (url: string) => {
      const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?]+)/,
        /youtube\.com\/v\/([^&?]+)/
      ];
      
      for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
          return match[1];
        }
      }
      return null;
    };

    const id = extractVideoId(videoUrl);
    console.log('Extracted video ID:', id);
    setVideoId(id);
    
    if (!id) {
      setHasError(true);
    }
  }, [videoUrl]);

  // Generate thumbnail from video ID
  const getThumbnail = (id: string) => {
    return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
  };

  // Handle play button click
  const handlePlayClick = () => {
    if (videoId) {
      setIsPlaying(true);
      setHasError(false);
    } else {
      setHasError(true);
    }
  };

  // Handle iframe error
  const handleIframeError = () => {
    setHasError(true);
  };

  // Extract video ID for direct link
  const getVideoId = (url: string) => {
    const match = url.match(/(?:v=|youtu\.be\/)([^&?]+)/);
    return match ? match[1] : null;
  };

  const directVideoId = getVideoId(videoUrl);

  if (!videoId && !hasError) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-start max-w-5xl mx-auto w-full py-4 sm:py-8 h-full overflow-y-auto">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-center"
      >
        {videoTitle}
      </motion.h2>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative flex-shrink-0"
      >
        {!isPlaying ? (
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center bg-cover bg-center cursor-pointer"
            style={{ backgroundImage: videoId ? `url(${getThumbnail(videoId)})` : 'none' }}
            onClick={handlePlayClick}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <Button 
              size="lg" 
              className="relative z-10 rounded-full w-24 h-24 sm:w-32 sm:h-32 p-0 bg-primary/90 hover:bg-primary hover:scale-110 transition-transform"
              onClick={handlePlayClick}
            >
              <PlayCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </Button>
            <p className="relative z-10 text-white font-bold mt-4 text-xl">Play Video</p>
          </div>
        ) : hasError ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white p-8 text-center">
            <AlertCircle className="w-16 h-16 text-red-400 mb-4" />
            <p className="text-2xl font-bold mb-4">⚠️ Video Unavailable</p>
            <p className="text-lg mb-2">The video couldn't load. Try these options:</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  setHasError(false);
                  setIsPlaying(false);
                  setTimeout(() => {
                    setIsPlaying(true);
                  }, 300);
                }}
              >
                🔄 Try Again
              </Button>
              {directVideoId && (
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => window.open(`https://www.youtube.com/watch?v=${directVideoId}`, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Open in YouTube
                </Button>
              )}
            </div>
            <Button 
              className="mt-4"
              variant="secondary"
              onClick={() => {
                setIsPlaying(false);
                setHasError(false);
              }}
            >
              Go Back
            </Button>
          </div>
        ) : (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={videoTitle}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={handleIframeError}
          />
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 bg-white/80 p-6 rounded-3xl w-full border border-border shadow-sm shrink-0"
      >
        <h3 className="font-bold text-xl text-primary mb-4">Teacher Discussion Questions:</h3>
        <ul className="space-y-3 text-lg font-medium text-foreground">
          {discussionQuestions.map((question, index) => (
            <li key={index} className="flex gap-3">
              <HelpCircle className="text-secondary w-6 h-6 shrink-0" /> 
              {question}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}