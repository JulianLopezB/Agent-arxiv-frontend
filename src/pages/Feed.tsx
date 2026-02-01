import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import DocumentCard from '../components/DocumentCard';
import ErrorMessage from '../components/ErrorMessage';
import FilterBar, { Filters } from '../components/FilterBar';
import LoadingSpinner from '../components/LoadingSpinner';
import { useDocuments } from '../hooks/useDocuments';
import { useStream } from '../hooks/useStream';
import { Document } from '../types';

const Feed = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [highlighted, setHighlighted] = useState<string[]>([]);

  const filters: Filters = useMemo(
    () => ({
      type: searchParams.get('type') || undefined,
      tag: searchParams.get('tag') || undefined,
      since: searchParams.get('since') || undefined,
    }),
    [searchParams],
  );

  const queryParams = useMemo(
    () => ({
      type: filters.type,
      tag: filters.tag,
      since: filters.since,
    }),
    [filters],
  );

  const { documents, loading, error, hasMore, loadMore, reload, prependDocument } =
    useDocuments(queryParams);

  const handleNewDoc = useCallback(
    (doc: Document) => {
      prependDocument(doc);
      setHighlighted((prev) => [doc.hash, ...prev]);
      setTimeout(() => {
        setHighlighted((prev) => prev.filter((hash) => hash !== doc.hash));
      }, 2000);
    },
    [prependDocument],
  );

  useStream(handleNewDoc);

  const updateFilters = (next: Filters) => {
    const nextParams: Record<string, string> = {};
    if (next.type) nextParams.type = next.type;
    if (next.tag) nextParams.tag = next.tag;
    if (next.since) nextParams.since = next.since;
    setSearchParams(nextParams);
  };

  return (
    <section className="space-y-6">
      <FilterBar filters={filters} onChange={updateFilters} />
      {error && <ErrorMessage error={error} onRetry={reload} />}
      <div className="space-y-4">
        {documents.map((doc) => (
          <DocumentCard
            key={doc.hash}
            document={doc}
            highlight={highlighted.includes(doc.hash)}
          />
        ))}
      </div>
      {loading && <LoadingSpinner />}
      {!loading && hasMore && (
        <button
          onClick={loadMore}
          className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-600"
        >
          Load more
        </button>
      )}
    </section>
  );
};

export default Feed;
