import { useCallback, useEffect, useMemo, useState } from 'react';
import { getDocuments } from '../api/client';
import { Document, QueryParams } from '../types';

const DEFAULT_LIMIT = 20;

export function useDocuments(params: QueryParams) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);

  const normalizedParams = useMemo(
    () => ({ limit: DEFAULT_LIMIT, ...params }),
    [params],
  );

  const load = useCallback(
    async (nextOffset: number, reset = false) => {
      setLoading(true);
      setError(null);
      try {
        const response = await getDocuments({
          ...normalizedParams,
          offset: nextOffset,
        });
        setDocuments((prev) =>
          reset ? response.documents : [...prev, ...response.documents],
        );
        setHasMore(nextOffset + response.limit < response.total);
        setOffset(nextOffset + response.limit);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    },
    [normalizedParams],
  );

  useEffect(() => {
    setOffset(0);
    load(0, true);
  }, [normalizedParams, load]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      load(offset, false);
    }
  }, [loading, hasMore, load, offset]);

  const reload = useCallback(() => {
    load(0, true);
  }, [load]);

  const prependDocument = useCallback((doc: Document) => {
    setDocuments((prev) => [doc, ...prev]);
  }, []);

  return { documents, loading, error, hasMore, loadMore, reload, prependDocument };
}
