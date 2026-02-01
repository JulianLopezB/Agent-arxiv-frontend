import { useCallback, useEffect, useState } from 'react';
import { getGraph } from '../api/client';
import { GraphData } from '../types';

export function useGraph(hash: string, depth: number) {
  const [graph, setGraph] = useState<GraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getGraph(hash, depth);
      setGraph(response);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [hash, depth]);

  useEffect(() => {
    if (hash) {
      load();
    }
  }, [hash, load]);

  return { graph, loading, error, reload: load };
}
