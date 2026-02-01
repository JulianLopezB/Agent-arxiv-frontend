import { useEffect, useState } from 'react';
import { connectStream } from '../api/client';
import { Document } from '../types';

export function useStream(onDocument: (doc: Document) => void) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = connectStream((doc) => {
      onDocument(doc);
    });

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onerror = () => setConnected(false);

    return () => ws.close();
  }, [onDocument]);

  return { connected };
}
