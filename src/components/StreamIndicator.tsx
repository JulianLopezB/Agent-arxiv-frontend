import { useCallback } from 'react';
import { useStream } from '../hooks/useStream';

const StreamIndicator = () => {
  const noop = useCallback(() => {}, []);
  const { connected } = useStream(noop);

  return (
    <div className="flex items-center gap-2 text-xs text-neutral-500">
      <span>Stream</span>
      <span
        className={`h-2 w-2 rounded-full ${
          connected ? 'bg-green-500' : 'bg-neutral-300'
        }`}
        aria-label={connected ? 'stream connected' : 'stream disconnected'}
      />
    </div>
  );
};

export default StreamIndicator;
