import { 
  ChevronDown, 
  ChevronRight, 
  X,
  FileText,
  Type,
  Layout,
  Sparkles,
  Palette,
  Settings,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';
import { EditorConfig } from '../Editor';
import * as Accordion from '@radix-ui/react-accordion';
import { motion, AnimatePresence } from 'motion/react';
import { templates } from './templates';

interface PropertiesSidebarProps {
  config: EditorConfig;
  updateConfig: (updates: Partial<EditorConfig>) => void;
  isOpen: boolean;
  onToggle: () => void;
  onApplyTemplate?: (content: string) => void;
}

export function PropertiesSidebar({ config, updateConfig, isOpen, onToggle, onApplyTemplate }: PropertiesSidebarProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('mcq-table-standard');

  const handleTemplateClick = (templateId: string, content: string) => {
    setSelectedTemplate(templateId);
    if (onApplyTemplate) {
      onApplyTemplate(content);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="border-l border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden"
        >
          <div className="w-80 h-full flex flex-col">
            {/* Header */}
            <div className="h-14 px-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-gray-100">Properties</h2>
              <button
                onClick={onToggle}
                className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="size-4 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <Accordion.Root type="multiple" defaultValue={['templates', 'paper', 'typography']}>
                {/* Paper Settings */}
                <AccordionItem value="paper" icon={FileText} title="Paper Settings">
                  <div className="space-y-4">
                    <PropertyField label="Size">
                      <select
                        value={config.paperSize}
                        onChange={(e) => updateConfig({ paperSize: e.target.value as any })}
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                      >
                        <option value="A4">A4 (210 × 297 mm)</option>
                        <option value="Letter">Letter (8.5 × 11 in)</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </PropertyField>

                    <PropertyField label="Orientation">
                      <select
                        value={config.orientation}
                        onChange={(e) => updateConfig({ orientation: e.target.value as any })}
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                      >
                        <option value="portrait">Portrait</option>
                        <option value="landscape">Landscape</option>
                      </select>
                    </PropertyField>

                    <div className="grid grid-cols-2 gap-3">
                      <PropertyField label="Top Margin">
                        <input
                          type="number"
                          value={config.margins.top}
                          onChange={(e) => updateConfig({ 
                            margins: { ...config.margins, top: Number(e.target.value) }
                          })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        />
                      </PropertyField>
                      <PropertyField label="Bottom">
                        <input
                          type="number"
                          value={config.margins.bottom}
                          onChange={(e) => updateConfig({ 
                            margins: { ...config.margins, bottom: Number(e.target.value) }
                          })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        />
                      </PropertyField>
                      <PropertyField label="Left">
                        <input
                          type="number"
                          value={config.margins.left}
                          onChange={(e) => updateConfig({ 
                            margins: { ...config.margins, left: Number(e.target.value) }
                          })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        />
                      </PropertyField>
                      <PropertyField label="Right">
                        <input
                          type="number"
                          value={config.margins.right}
                          onChange={(e) => updateConfig({ 
                            margins: { ...config.margins, right: Number(e.target.value) }
                          })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        />
                      </PropertyField>
                    </div>

                    <PropertyField label="Page Borders">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.pageBorders}
                          onChange={(e) => updateConfig({ pageBorders: e.target.checked })}
                          className="rounded border-gray-300 dark:border-gray-600"
                        />
                        <span className="text-sm">Show page borders</span>
                      </label>
                    </PropertyField>
                  </div>
                </AccordionItem>

                {/* Typography */}
                <AccordionItem value="typography" icon={Type} title="Typography">
                  <div className="space-y-4">
                    <PropertyField label="Font Family">
                      <select
                        value={config.fontFamily}
                        onChange={(e) => updateConfig({ fontFamily: e.target.value })}
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                      >
                        <option value="system-ui">System UI</option>
                        <option value="Georgia">Georgia</option>
                        <option value="'Times New Roman'">Times New Roman</option>
                        <option value="Arial">Arial</option>
                        <option value="'Courier New'">Courier New</option>
                        <option value="Verdana">Verdana</option>
                      </select>
                    </PropertyField>

                    <div className="grid grid-cols-2 gap-3">
                      <PropertyField label="Font Size">
                        <input
                          type="number"
                          value={config.fontSize}
                          onChange={(e) => updateConfig({ fontSize: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                          min="6"
                          max="72"
                        />
                      </PropertyField>
                      <PropertyField label="Line Height">
                        <input
                          type="number"
                          value={config.lineHeight}
                          onChange={(e) => updateConfig({ lineHeight: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                          step="0.1"
                          min="1"
                          max="3"
                        />
                      </PropertyField>
                    </div>

                    <PropertyField label="Letter Spacing">
                      <input
                        type="number"
                        value={config.letterSpacing}
                        onChange={(e) => updateConfig({ letterSpacing: Number(e.target.value) })}
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        step="0.1"
                        min="-2"
                        max="10"
                      />
                    </PropertyField>

                    <PropertyField label="Language & Direction">
                      <select
                        value={config.languageMode}
                        onChange={(e) => {
                          const mode = e.target.value as any;
                          updateConfig({ 
                            languageMode: mode,
                            direction: mode === 'urdu' || mode === 'arabic' ? 'rtl' : 'ltr'
                          });
                        }}
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                      >
                        <option value="english">English (LTR)</option>
                        <option value="urdu">Urdu (RTL)</option>
                        <option value="arabic">Arabic (RTL)</option>
                        <option value="dual">Dual Language</option>
                      </select>
                    </PropertyField>
                  </div>
                </AccordionItem>

                {/* Layout Templates */}
                <AccordionItem value="templates" icon={Layout} title="Layout Templates">
                  <div className="space-y-2">
                    {templates.map(template => (
                      <TemplateButton 
                        key={template.name}
                        name={template.name}
                        description={template.description}
                        onClick={() => handleTemplateClick(template.id, template.content)}
                        isSelected={selectedTemplate === template.id}
                      />
                    ))}
                  </div>
                </AccordionItem>

                {/* Components */}
                <AccordionItem value="components" icon={Sparkles} title="Components">
                  <div className="space-y-2">
                    <ComponentButton name="Header" onClick={() => {}} />
                    <ComponentButton name="Footer" onClick={() => {}} />
                    <ComponentButton name="Image" onClick={() => {}} />
                    <ComponentButton name="Table" onClick={() => {}} />
                    <ComponentButton name="Watermark" onClick={() => {}} />
                    <ComponentButton name="Page Number" onClick={() => {}} />
                  </div>
                </AccordionItem>

                {/* Branding */}
                <AccordionItem value="branding" icon={Palette} title="Branding">
                  <div className="space-y-4">
                    <PropertyField label="Background Color">
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={config.backgroundColor}
                          onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                          className="size-10 rounded border border-gray-300 dark:border-gray-600"
                        />
                        <input
                          type="text"
                          value={config.backgroundColor}
                          onChange={(e) => updateConfig({ backgroundColor: e.target.value })}
                          className="flex-1 px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                        />
                      </div>
                    </PropertyField>

                    <PropertyField label="Watermark Text">
                      <input
                        type="text"
                        value={config.watermark}
                        onChange={(e) => updateConfig({ watermark: e.target.value })}
                        placeholder="e.g. CONFIDENTIAL"
                        className="w-full px-3 py-2 text-sm rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                      />
                    </PropertyField>
                  </div>
                </AccordionItem>

                {/* Advanced */}
                <AccordionItem value="advanced" icon={Settings} title="Advanced">
                  <div className="space-y-4">
                    <PropertyField label="Zoom">
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min="50"
                          max="200"
                          step="10"
                          value={config.zoom}
                          onChange={(e) => updateConfig({ zoom: Number(e.target.value) })}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium min-w-[50px]">{config.zoom}%</span>
                      </div>
                    </PropertyField>

                    <PropertyField label="Display Options">
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={config.showGrid}
                            onChange={(e) => updateConfig({ showGrid: e.target.checked })}
                            className="rounded border-gray-300 dark:border-gray-600"
                          />
                          <span className="text-sm">Show grid</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={config.showGuides}
                            onChange={(e) => updateConfig({ showGuides: e.target.checked })}
                            className="rounded border-gray-300 dark:border-gray-600"
                          />
                          <span className="text-sm">Show guides</span>
                        </label>
                      </div>
                    </PropertyField>
                  </div>
                </AccordionItem>
              </Accordion.Root>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AccordionItemProps {
  value: string;
  icon: any;
  title: string;
  children: React.ReactNode;
}

function AccordionItem({ value, icon: Icon, title, children }: AccordionItemProps) {
  return (
    <Accordion.Item value={value} className="border-b border-gray-200 dark:border-gray-700">
      <Accordion.Header>
        <Accordion.Trigger className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
          <div className="flex items-center gap-2">
            <Icon className="size-4 text-gray-600 dark:text-gray-400" />
            <span className="font-medium text-sm text-gray-900 dark:text-gray-100">{title}</span>
          </div>
          <ChevronDown className="size-4 text-gray-500 transition-transform group-data-[state=open]:rotate-180" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="px-4 py-4 bg-gray-50/50 dark:bg-gray-900/50 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden">
        {children}
      </Accordion.Content>
    </Accordion.Item>
  );
}

interface PropertyFieldProps {
  label: string;
  children: React.ReactNode;
}

function PropertyField({ label, children }: PropertyFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-gray-700 dark:text-gray-300">{label}</label>
      {children}
    </div>
  );
}

interface TemplateButtonProps {
  name: string;
  description: string;
  onClick: () => void;
  isSelected: boolean;
}

function TemplateButton({ name, description, onClick, isSelected }: TemplateButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full p-3 text-left rounded-lg border ${
        isSelected 
          ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm' 
          : 'border-gray-200 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
      } transition-all group`}
    >
      <div className="flex items-start gap-2">
        <div className="flex-1">
          <div className="font-medium text-sm text-gray-900 dark:text-gray-100 pr-6">{name}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</div>
        </div>
        {isSelected && (
          <CheckCircle2 className="size-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
        )}
      </div>
    </button>
  );
}

interface ComponentButtonProps {
  name: string;
  onClick: () => void;
}

function ComponentButton({ name, onClick }: ComponentButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full px-3 py-2 text-sm text-left rounded border border-gray-200 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-gray-900 dark:text-gray-100"
    >
      + {name}
    </button>
  );
}