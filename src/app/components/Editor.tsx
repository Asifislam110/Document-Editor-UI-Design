import { useState, useEffect } from 'react';
import { Toolbar } from './editor/Toolbar';
import { PropertiesSidebar } from './editor/PropertiesSidebar';
import { PaperCanvas } from './editor/PaperCanvas';
import { ModeSwitch } from './editor/ModeSwitch';
import { WelcomeTooltip } from './editor/WelcomeTooltip';
import { Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { templates } from './editor/templates';

export type PaperSize = 'A4' | 'Letter' | 'Custom';
export type LanguageMode = 'urdu' | 'english' | 'dual' | 'arabic';
export type ViewMode = 'edit' | 'preview';
export type Direction = 'ltr' | 'rtl';

export interface EditorConfig {
  paperSize: PaperSize;
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  languageMode: LanguageMode;
  direction: Direction;
  viewMode: ViewMode;
  zoom: number;
  showGrid: boolean;
  showGuides: boolean;
  theme: 'light' | 'dark';
  orientation: 'portrait' | 'landscape';
  pageBorders: boolean;
  letterSpacing: number;
  backgroundColor: string;
  watermark: string;
}

interface EditorProps {
  onBackToHome: () => void;
}

export function Editor({ onBackToHome }: EditorProps) {
  const [config, setConfig] = useState<EditorConfig>({
    paperSize: 'A4',
    margins: { top: 25, bottom: 25, left: 25, right: 25 },
    fontFamily: 'system-ui',
    fontSize: 12,
    lineHeight: 1.5,
    languageMode: 'english',
    direction: 'ltr',
    viewMode: 'edit',
    zoom: 100,
    showGrid: false,
    showGuides: false,
    theme: 'light',
    orientation: 'portrait',
    pageBorders: false,
    letterSpacing: 0,
    backgroundColor: '#ffffff',
    watermark: ''
  });

  const [content, setContent] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Load default template on mount
  useEffect(() => {
    // Load the first MCQ table template by default
    const defaultTemplate = templates.find(t => t.id === 'mcq-table-standard');
    if (defaultTemplate && !content) {
      setContent(defaultTemplate.content);
    }
  }, []);

  const updateConfig = (updates: Partial<EditorConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleApplyTemplate = (templateContent: string) => {
    setContent(templateContent);
  };

  return (
    <div className={`size-full flex flex-col ${config.theme === 'dark' ? 'dark' : ''}`}>
      <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900 overflow-hidden">
        {/* Top Toolbar */}
        <Toolbar 
          config={config} 
          updateConfig={updateConfig}
          onBackToHome={onBackToHome}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Paper Canvas */}
          <div className="flex-1 overflow-auto">
            <PaperCanvas 
              config={config}
              content={content}
              onContentChange={setContent}
            />
          </div>

          {/* Right Sidebar */}
          <PropertiesSidebar 
            config={config}
            updateConfig={updateConfig}
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
            onApplyTemplate={handleApplyTemplate}
          />

          {/* Floating Settings Button - Shows when sidebar is closed */}
          <AnimatePresence>
            {!sidebarOpen && (
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onClick={() => setSidebarOpen(true)}
                className="absolute right-4 top-4 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all z-10"
                title="Open Properties Panel"
              >
                <Settings className="size-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Mode Switch */}
        <ModeSwitch 
          mode={config.viewMode}
          onModeChange={(mode) => updateConfig({ viewMode: mode })}
        />

        {/* Welcome Tooltip */}
        <WelcomeTooltip />
      </div>
    </div>
  );
}