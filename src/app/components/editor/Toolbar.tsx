import { 
  Undo,
  Redo,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Superscript,
  Subscript,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link,
  Image,
  Table,
  ChevronDown,
  Highlighter,
  Palette,
  Sun,
  Moon,
  Save,
  Printer,
  ZoomIn,
  ZoomOut,
  Home,
  Download,
  Keyboard,
  Grid3x3,
  Ruler
} from 'lucide-react';
import { EditorConfig } from '../Editor';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useState } from 'react';
import { ShortcutsGuide } from './ShortcutsGuide';

interface ToolbarProps {
  config: EditorConfig;
  updateConfig: (updates: Partial<EditorConfig>) => void;
  onBackToHome: () => void;
}

export function Toolbar({ config, updateConfig, onBackToHome }: ToolbarProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    // Mock save functionality
    console.log('Saving document...');
  };

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting document...');
  };

  const [showShortcuts, setShowShortcuts] = useState(false);

  return (
    <Tooltip.Provider delayDuration={300}>
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm sticky top-0 z-50">
        {/* Main Toolbar */}
        <div className="h-11 px-3 flex items-center gap-1.5 overflow-x-auto overflow-y-hidden scrollbar-thin">
          {/* Home Button */}
          <ToolbarIconButton
            icon={Home}
            tooltip="Back to Home"
            onClick={onBackToHome}
          />
          
          <Divider />

          {/* History */}
          <ToolbarIconButton
            icon={Undo}
            tooltip="Undo (Ctrl+Z)"
            onClick={() => console.log('Undo')}
          />
          <ToolbarIconButton
            icon={Redo}
            tooltip="Redo (Ctrl+Y)"
            onClick={() => console.log('Redo')}
          />

          <Divider />

          {/* Font Controls */}
          <div className="flex items-center gap-1">
            <select
              value={config.fontFamily}
              onChange={(e) => updateConfig({ fontFamily: e.target.value })}
              className="h-7 px-2 pr-6 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all appearance-none bg-no-repeat bg-right"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L3 5h6z'/%3E%3C/svg%3E")`,
                backgroundPosition: 'right 4px center',
                minWidth: '110px'
              }}
            >
              <option value="system-ui">System UI</option>
              <option value="Georgia">Georgia</option>
              <option value="'Times New Roman'">Times New Roman</option>
              <option value="Arial">Arial</option>
              <option value="'Courier New'">Courier New</option>
              <option value="Verdana">Verdana</option>
            </select>

            <select
              value={config.fontSize}
              onChange={(e) => updateConfig({ fontSize: Number(e.target.value) })}
              className="h-7 px-2 pr-6 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all appearance-none bg-no-repeat bg-right"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L3 5h6z'/%3E%3C/svg%3E")`,
                backgroundPosition: 'right 4px center',
                minWidth: '55px'
              }}
            >
              {[8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32].map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          <Divider />

          {/* Text Formatting */}
          <ToolbarIconButton
            icon={Bold}
            tooltip="Bold (Ctrl+B)"
            onClick={() => console.log('Bold')}
          />
          <ToolbarIconButton
            icon={Italic}
            tooltip="Italic (Ctrl+I)"
            onClick={() => console.log('Italic')}
          />
          <ToolbarIconButton
            icon={Underline}
            tooltip="Underline (Ctrl+U)"
            onClick={() => console.log('Underline')}
          />
          <ToolbarIconButton
            icon={Strikethrough}
            tooltip="Strikethrough"
            onClick={() => console.log('Strikethrough')}
          />

          <Divider />

          {/* Super/Subscript */}
          <ToolbarIconButton
            icon={Superscript}
            tooltip="Superscript"
            onClick={() => console.log('Superscript')}
          />
          <ToolbarIconButton
            icon={Subscript}
            tooltip="Subscript"
            onClick={() => console.log('Subscript')}
          />

          <Divider />

          {/* Text Color & Highlight */}
          <ToolbarIconButton
            icon={Palette}
            tooltip="Text Color"
            onClick={() => console.log('Text Color')}
          />
          <ToolbarIconButton
            icon={Highlighter}
            tooltip="Highlight"
            onClick={() => console.log('Highlight')}
          />

          <Divider />

          {/* Alignment */}
          <ToolbarIconButton
            icon={AlignLeft}
            tooltip="Align Left (Ctrl+L)"
            onClick={() => console.log('Align Left')}
          />
          <ToolbarIconButton
            icon={AlignCenter}
            tooltip="Align Center (Ctrl+E)"
            onClick={() => console.log('Align Center')}
          />
          <ToolbarIconButton
            icon={AlignRight}
            tooltip="Align Right (Ctrl+R)"
            onClick={() => console.log('Align Right')}
          />
          <ToolbarIconButton
            icon={AlignJustify}
            tooltip="Justify"
            onClick={() => console.log('Justify')}
          />

          <Divider />

          {/* Lists */}
          <ToolbarIconButton
            icon={List}
            tooltip="Bulleted List"
            onClick={() => console.log('Bulleted List')}
          />
          <ToolbarIconButton
            icon={ListOrdered}
            tooltip="Numbered List"
            onClick={() => console.log('Numbered List')}
          />

          <Divider />

          {/* Insert */}
          <ToolbarIconButton
            icon={Link}
            tooltip="Insert Link (Ctrl+K)"
            onClick={() => console.log('Insert Link')}
          />
          <ToolbarIconButton
            icon={Image}
            tooltip="Insert Image"
            onClick={() => console.log('Insert Image')}
          />
          <ToolbarIconButton
            icon={Table}
            tooltip="Insert Table"
            onClick={() => console.log('Insert Table')}
          />

          <Divider />

          {/* Language & Paper Size */}
          <select
            value={config.languageMode}
            onChange={(e) => {
              const mode = e.target.value as any;
              updateConfig({ 
                languageMode: mode,
                direction: mode === 'urdu' || mode === 'arabic' ? 'rtl' : 'ltr'
              });
            }}
            className="h-7 px-2 pr-6 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all appearance-none bg-no-repeat bg-right"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L3 5h6z'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 4px center',
              minWidth: '90px'
            }}
          >
            <option value="english">English</option>
            <option value="urdu">Urdu</option>
            <option value="arabic">Arabic</option>
            <option value="dual">Dual Lang</option>
          </select>

          <select
            value={config.paperSize}
            onChange={(e) => updateConfig({ paperSize: e.target.value as any })}
            className="h-7 px-2 pr-6 text-xs border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all appearance-none bg-no-repeat bg-right"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L3 5h6z'/%3E%3C/svg%3E")`,
              backgroundPosition: 'right 4px center',
              minWidth: '65px'
            }}
          >
            <option value="A4">A4</option>
            <option value="Letter">Letter</option>
            <option value="Custom">Custom</option>
          </select>

          <Divider />

          {/* View Options */}
          <ToolbarIconButton
            icon={Grid3x3}
            tooltip="Toggle Grid"
            active={config.showGrid}
            onClick={() => updateConfig({ showGrid: !config.showGrid })}
          />
          <ToolbarIconButton
            icon={Ruler}
            tooltip="Toggle Guides"
            active={config.showGuides}
            onClick={() => updateConfig({ showGuides: !config.showGuides })}
          />

          <Divider />

          {/* Zoom */}
          <ToolbarIconButton
            icon={ZoomOut}
            tooltip="Zoom Out"
            onClick={() => updateConfig({ zoom: Math.max(50, config.zoom - 10) })}
          />
          <span className="text-xs min-w-[42px] text-center text-gray-600 dark:text-gray-400 font-medium">
            {config.zoom}%
          </span>
          <ToolbarIconButton
            icon={ZoomIn}
            tooltip="Zoom In"
            onClick={() => updateConfig({ zoom: Math.min(200, config.zoom + 10) })}
          />

          <div className="flex-1" />

          {/* Right Actions */}
          <ToolbarIconButton
            icon={config.theme === 'light' ? Moon : Sun}
            tooltip="Toggle Theme"
            onClick={() => updateConfig({ theme: config.theme === 'light' ? 'dark' : 'light' })}
          />
          
          <Divider />
          
          <ToolbarIconButton
            icon={Save}
            tooltip="Save (Ctrl+S)"
            onClick={handleSave}
          />
          <ToolbarIconButton
            icon={Download}
            tooltip="Export PDF"
            onClick={handleExport}
          />
          <ToolbarIconButton
            icon={Printer}
            tooltip="Print (Ctrl+P)"
            onClick={handlePrint}
          />
          <ToolbarIconButton
            icon={Keyboard}
            tooltip="Keyboard Shortcuts"
            onClick={() => setShowShortcuts(!showShortcuts)}
          />
        </div>
      </div>
      <ShortcutsGuide isOpen={showShortcuts} onClose={() => setShowShortcuts(false)} />
    </Tooltip.Provider>
  );
}

interface ToolbarButtonProps {
  icon: any;
  tooltip: string;
  onClick: () => void;
  active?: boolean;
}

function ToolbarIconButton({ icon: Icon, tooltip, onClick, active }: ToolbarButtonProps) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <button
          onClick={onClick}
          className={`h-7 w-7 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
            active ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300'
          }`}
        >
          <Icon className="size-[15px]" strokeWidth={1.8} />
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          className="px-2 py-1 text-xs bg-gray-900 dark:bg-gray-700 text-white rounded shadow-lg z-[100]"
          sideOffset={5}
        >
          {tooltip}
          <Tooltip.Arrow className="fill-gray-900 dark:fill-gray-700" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function Divider() {
  return <div className="h-5 w-px bg-gray-300 dark:bg-gray-600" />;
}