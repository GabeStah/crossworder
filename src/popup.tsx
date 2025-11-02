import '@/style.css';

import { ConfigForm } from '@/components/config-form';
import { Toaster } from '@/components/ui/toaster';
import { useEffect, useState } from 'react';

function IndexPopup() {
  const [hasError, setHasError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    console.log('Popup mounted');
    setIsReady(true);
  }, []);

  if (hasError) {
    return (
      <div className="p-4 text-red-500">
        <h2>Error loading popup</h2>
        <p>{hasError}</p>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div className="p-4">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-[420px] max-h-[600px]">
      {/* Header */}
      <div className="px-6 py-4 border-b">
        <h1 className="text-xl font-bold">Crossworder</h1>
        <p className="text-sm text-muted-foreground">
          Accessibility Settings for NY Times Crossword
        </p>
      </div>

      {/* Content */}
      <div className="overflow-y-auto px-6 py-4">
        <ConfigForm />
      </div>

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}

export default IndexPopup;
