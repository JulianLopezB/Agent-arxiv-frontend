import { ChangeEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import DocumentGraph from '../components/DocumentGraph';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useGraph } from '../hooks/useGraph';

const GraphPage = () => {
  const { hash = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const depth = Number(searchParams.get('depth') ?? '2');
  const { graph, loading, error, reload } = useGraph(hash, depth);

  const handleDepthChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSearchParams({ depth: event.target.value });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to={`/doc/${hash}`} className="text-sm text-blue-600">
          ← Back to Document
        </Link>
        <label className="flex items-center gap-2 text-sm text-neutral-600">
          Depth
          <select
            value={depth}
            onChange={handleDepthChange}
            className="rounded-md border border-neutral-200 px-2 py-1 text-sm"
          >
            {[1, 2, 3].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage error={error} onRetry={reload} />}
      {graph && <DocumentGraph graph={graph} />}
    </section>
  );
};

export default GraphPage;
