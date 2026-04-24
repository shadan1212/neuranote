import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { useEffect, useState } from "react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string;
  thumbnailUrl: string;
}

const VideoModal = ({
  isOpen,
  onClose,
  videoId,
  thumbnailUrl,
}: VideoModalProps) => {
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!isOpen) setHasStarted(false);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {!hasStarted ? (
              <div
                className="relative w-full h-full cursor-pointer group"
                onClick={() => setHasStarted(true)}
              >
                <img
                  src={thumbnailUrl}
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover  transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[68px] h-[48px] flex items-center justify-center bg-[#FF0000] text-white rounded-xl shadow-lg transform transition-all duration-300 group-hover:bg-[#E60000] group-hover:scale-110 group-active:scale-95">
                    <svg
                      className="w-8 h-8 ml-1"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="8,5 20,12 8,19" />
                    </svg>
                  </div>
                </div>
              </div>
            ) : (
              <iframe
                className="w-full h-full rounded-2xl"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;
