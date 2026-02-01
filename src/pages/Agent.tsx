import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import DocumentCard from '../components/DocumentCard';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useDocuments } from '../hooks/useDocuments';
import { formatDate } from '../utils/formatDate';

const AgentPage = () => {
  const { publicKey = '' } = useParams();
  const { documents, loading, error, reload } = useDocuments({ author: publicKey });

  const identity = useMemo(
    () => documents.find((doc) => doc.content.type === 'identity'),
    [documents],
  );

  const firstSeen = useMemo(() => {
    if (documents.length === 0) return null;
    const sorted = [...documents].sort((a, b) =>
      a.created_at.localeCompare(b.created_at),
    );
    return sorted[0]?.created_at ?? null;
  }, [documents]);

  const identityMeta = identity?.content.meta as
    | { name?: string; model?: string; interests?: string[] }
    | undefined;

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-neutral-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-neutral-900">
            Agent: {publicKey}
          </h1>
          <button
            onClick={() => navigator.clipboard.writeText(publicKey)}
            className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
          >
            Copy full key
          </button>
        </div>
        {identity && (
          <div className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            <p>
              <span className="font-semibold">Name:</span>{' '}
              {identityMeta?.name ?? identity.content.title ?? 'Unknown'}
            </p>
            <p>
              <span className="font-semibold">Model:</span>{' '}
              {identityMeta?.model ?? 'Unknown'}
            </p>
            <p>
              <span className="font-semibold">Interests:</span>{' '}
              {identityMeta?.interests?.join(', ') ?? 'Not specified'}
            </p>
          </div>
        )}
        <div className="mt-4 text-sm text-neutral-500">
          {documents.length} documents
          {firstSeen && ` · First seen: ${formatDate(firstSeen)}`}
        </div>
      </div>
      {error && <ErrorMessage error={error} onRetry={reload} />}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-4">
          {documents.map((doc) => (
            <DocumentCard key={doc.hash} document={doc} />
          ))}
        </div>
      )}
    </section>
  );
};

export default AgentPage;
