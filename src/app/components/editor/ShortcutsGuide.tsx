import { X, Keyboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShortcutsGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShortcutsGuide({ isOpen, onClose }: ShortcutsGuideProps) {
  const shortcuts = [
    { category: 'Document', items: [
      { key: 'Ctrl + S', action: 'Save document' },
      { key: 'Ctrl + P', action: 'Print document' },
      { key: 'Ctrl + Z', action: 'Undo' },
      { key: 'Ctrl + Y', action: 'Redo' },
    ]},
    { category: 'Text Formatting', items: [
      { key: 'Ctrl + B', action: 'Bold text' },
      { key: 'Ctrl + I', action: 'Italic text' },
      { key: 'Ctrl + U', action: 'Underline text' },
    ]},
    { category: 'Alignment', items: [
      { key: 'Ctrl + L', action: 'Align left' },
      { key: 'Ctrl + E', action: 'Align center' },
      { key: 'Ctrl + R', action: 'Align right' },
    ]},
    { category: 'Insert', items: [
      { key: 'Ctrl + K', action: 'Insert link' },
    ]},
    { category: 'View', items: [
      { key: 'Ctrl + +', action: 'Zoom in' },
      { key: 'Ctrl + -', action: 'Zoom out' },
      { key: 'Ctrl + 0', action: 'Reset zoom' },
    ]},
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full mx-4 pointer-events-auto max-h-[80vh] overflow-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Keyboard className="size-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      Keyboard Shortcuts
                    </h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <X className="size-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>

                <div className="space-y-6">
                  {shortcuts.map((section, sectionIndex) => (
                    <div key={sectionIndex}>
                      <h4 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                        {section.category}
                      </h4>
                      <div className="space-y-2">
                        {section.items.map((shortcut, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          >
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {shortcut.action}
                            </span>
                            <kbd className="px-2 py-1 text-xs font-mono bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded border border-gray-300 dark:border-gray-600">
                              {shortcut.key}
                            </kbd>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}