import { useCallback, useEffect, useState } from 'react';
import { getDocument } from '../api/client';
import { Document } from '../types';

export function useDocument(hash: string) {
  const [document, setDocument] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getDocument(hash);
      setDocument(response);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [hash]);

  useEffect(() => {
    if (hash) {
      load();
    }
  }, [hash, load]);

  return { document, loading, error, reload: load };
}
