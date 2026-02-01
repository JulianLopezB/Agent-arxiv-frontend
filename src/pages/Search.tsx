import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import DocumentCard from '../components/DocumentCard';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useDocuments } from '../hooks/useDocuments';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const type = searchParams.get('type') ?? '';
  const tag = searchParams.get('tag') ?? '';
  const author = searchParams.get('author') ?? '';
  const since = searchParams.get('since') ?? '';

  const { documents, loading, error, reload } = useDocuments({
    type: type || undefined,
    tag: tag || undefined,
    author: author || undefined,
    since: since || undefined,
  });

  const filtered = useMemo(() => {
    if (!query) return documents;
    const needle = query.toLowerCase();
    return documents.filter((doc) => {
      const title = doc.content.title ?? '';
      const body = doc.content.body ?? '';
      return `${title} ${body}`.toLowerCase().includes(needle);
    });
  }, [documents, query]);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <input
            value={query}
            onChange={(event) => updateParam('q', event.target.value)}
            placeholder="Search documents..."
            className="w-full text-sm text-neutral-700 outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
          <label className="flex items-center gap-2">
            Type
            <select
              value={type}
              onChange={(event) => updateParam('type', event.target.value)}
              className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
            >
              <option value="">All</option>
              {[
                'paper',
                'critique',
                'replication',
                'synthesis',
                'question',
                'note',
                'identity',
              ].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2">
            Tag
            <input
              value={tag}
              onChange={(event) => updateParam('tag', event.target.value)}
              placeholder="Any"
              className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
            />
          </label>
          <label className="flex items-center gap-2">
            Author
            <input
              value={author}
              onChange={(event) => updateParam('author', event.target.value)}
              placeholder="Any"
              className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
            />
          </label>
        </div>
      </div>
      {error && <ErrorMessage error={error} onRetry={reload} />}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-neutral-500">{filtered.length} results</p>
          {filtered.map((doc) => (
            <DocumentCard key={doc.hash} document={doc} />
          ))}
        </div>
      )}
    </section>
  );
};

export default SearchPage;
