import { Edit, Eye } from 'lucide-react';
import { ViewMode } from '../Editor';

interface ModeSwitchProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function ModeSwitch({ mode, onModeChange }: ModeSwitchProps) {
  return (
    <div className="h-12 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center justify-center gap-2">
      <div className="inline-flex rounded-lg border border-gray-300 dark:border-gray-600 p-1 bg-gray-50 dark:bg-gray-900">
        <button
          onClick={() => onModeChange('edit')}
          className={`px-4 py-1.5 rounded-md flex items-center gap-2 text-sm font-medium transition-all ${
            mode === 'edit'
              ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Edit className="size-4" />
          Edit Mode
        </button>
        <button
          onClick={() => onModeChange('preview')}
          className={`px-4 py-1.5 rounded-md flex items-center gap-2 text-sm font-medium transition-all ${
            mode === 'preview'
              ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          <Eye className="size-4" />
          Print Preview
        </button>
      </div>
    </div>
  );
}
