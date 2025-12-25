import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export function WelcomeTooltip() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show welcome tooltip after a brief delay
    const timer = setTimeout(() => {
      const hasSeenWelcome = localStorage.getItem('hasSeenWelcome');
      if (!hasSeenWelcome) {
        setIsVisible(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('hasSeenWelcome', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-20 left-1/2 z-[100] pointer-events-auto"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-2xl p-5 max-w-md">
            <div className="flex items-start gap-3">
              <Sparkles className="size-6 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Welcome to ExamPaper Pro!</h3>
                <p className="text-sm text-blue-50 mb-3">
                  Start by selecting a template from the Properties panel, or begin typing directly on the paper.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleClose}
                    className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded text-sm font-medium transition-colors"
                  >
                    Got it!
                  </button>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-1 rounded hover:bg-white/20 transition-colors flex-shrink-0"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
