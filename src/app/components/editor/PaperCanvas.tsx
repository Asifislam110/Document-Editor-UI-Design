import { useRef, useEffect } from 'react';
import { EditorConfig } from '../Editor';

interface PaperCanvasProps {
  config: EditorConfig;
  content: string;
  onContentChange: (content: string) => void;
}

export function PaperCanvas({ config, content, onContentChange }: PaperCanvasProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  // Paper dimensions in pixels (at 96 DPI)
  const paperDimensions = {
    A4: config.orientation === 'portrait' 
      ? { width: 794, height: 1123 } 
      : { width: 1123, height: 794 },
    Letter: config.orientation === 'portrait'
      ? { width: 816, height: 1056 }
      : { width: 1056, height: 816 },
    Custom: { width: 800, height: 1100 }
  };

  const dims = paperDimensions[config.paperSize];
  const scale = config.zoom / 100;

  // Update editor content when content prop changes
  useEffect(() => {
    if (editorRef.current && config.viewMode === 'edit') {
      if (content && editorRef.current.innerHTML !== content) {
        editorRef.current.innerHTML = content;
      }
    }
  }, [content, config.viewMode]);

  const handleInput = () => {
    if (editorRef.current) {
      onContentChange(editorRef.current.innerHTML);
    }
  };

  // Apply watermark
  const watermarkStyle = config.watermark ? {
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='50%25' y='50%25' font-size='60' font-family='Arial' fill='%23cccccc' fill-opacity='0.15' text-anchor='middle' dominant-baseline='middle' transform='rotate(-45 250 250)'%3E${encodeURIComponent(config.watermark)}%3C/text%3E%3C/svg%3E")`,
    backgroundRepeat: 'repeat',
    backgroundSize: '500px 500px'
  } : {};

  return (
    <div className="size-full flex items-start justify-center p-8 bg-gray-100 dark:bg-gray-950 overflow-auto">
      <div className="relative print-area" style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}>
        {/* Page */}
        <div
          className="bg-white shadow-2xl relative print-page"
          style={{
            width: `${dims.width}px`,
            height: `${dims.height}px`,
            backgroundColor: config.backgroundColor,
            border: config.pageBorders ? '1px solid #ddd' : 'none',
            ...watermarkStyle
          }}
        >
          {/* Grid Overlay */}
          {config.showGrid && (
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(200, 200, 200, 0.2) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(200, 200, 200, 0.2) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}
            />
          )}

          {/* Guides Overlay */}
          {config.showGuides && (
            <>
              {/* Margin guides */}
              <div 
                className="absolute border border-dashed border-blue-400 pointer-events-none"
                style={{
                  top: `${config.margins.top}mm`,
                  left: `${config.margins.left}mm`,
                  right: `${config.margins.right}mm`,
                  bottom: `${config.margins.bottom}mm`
                }}
              />
            </>
          )}

          {/* Content Area */}
          <div
            ref={editorRef}
            contentEditable={config.viewMode === 'edit'}
            onInput={handleInput}
            suppressContentEditableWarning
            className="outline-none"
            style={{
              margin: `${config.margins.top}mm ${config.margins.right}mm ${config.margins.bottom}mm ${config.margins.left}mm`,
              fontFamily: config.fontFamily,
              fontSize: `${config.fontSize}pt`,
              lineHeight: config.lineHeight,
              letterSpacing: `${config.letterSpacing}px`,
              direction: config.direction,
              textAlign: config.direction === 'rtl' ? 'right' : 'left',
              minHeight: `calc(100% - ${config.margins.top + config.margins.bottom}mm)`,
              color: '#000',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word'
            }}
            dangerouslySetInnerHTML={content ? { __html: content } : undefined}
          >
            {!content && config.viewMode === 'edit' && (
              <span className="text-gray-400">Start typing your exam paper here...</span>
            )}
          </div>

          {/* Page Number (Bottom Center) */}
          {config.viewMode === 'preview' && (
            <div 
              className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-500"
              style={{ direction: 'ltr' }}
            >
              Page 1
            </div>
          )}
        </div>

        {/* Additional Pages in Preview Mode */}
        {config.viewMode === 'preview' && (
          <>
            {/* Second Page Example */}
            <div className="h-8" /> {/* Page separator */}
            <div
              className="bg-white shadow-2xl relative print-page"
              style={{
                width: `${dims.width}px`,
                height: `${dims.height}px`,
                backgroundColor: config.backgroundColor,
                border: config.pageBorders ? '1px solid #ddd' : 'none',
                ...watermarkStyle
              }}
            >
              {config.showGrid && (
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(200, 200, 200, 0.2) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(200, 200, 200, 0.2) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                />
              )}

              <div
                className="outline-none"
                style={{
                  margin: `${config.margins.top}mm ${config.margins.right}mm ${config.margins.bottom}mm ${config.margins.left}mm`,
                  fontFamily: config.fontFamily,
                  fontSize: `${config.fontSize}pt`,
                  lineHeight: config.lineHeight,
                  letterSpacing: `${config.letterSpacing}px`,
                  direction: config.direction,
                  textAlign: config.direction === 'rtl' ? 'right' : 'left',
                  minHeight: `calc(100% - ${config.margins.top + config.margins.bottom}mm)`,
                  color: '#000'
                }}
              >
                {/* Continuation content would go here */}
              </div>

              <div 
                className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-500"
                style={{ direction: 'ltr' }}
              >
                Page 2
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}