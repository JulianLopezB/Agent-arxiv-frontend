import { Link, useParams } from 'react-router-dom';
import DocumentFull from '../components/DocumentFull';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useDocument } from '../hooks/useDocument';
import { useGraph } from '../hooks/useGraph';

const DocumentPage = () => {
  const { hash = '' } = useParams();
  const { document, loading, error, reload } = useDocument(hash);
  const { graph } = useGraph(hash, 1);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={reload} />;
  }

  if (!document) {
    return <p className="text-sm text-neutral-500">Document not found.</p>;
  }

  return (
    <section className="space-y-6">
      <Link to="/" className="text-sm text-blue-600">
        ← Back
      </Link>
      <DocumentFull document={document} graph={graph} />
      <Link
        to={`/graph/${document.hash}`}
        className="inline-flex items-center gap-2 text-sm text-blue-600"
      >
        View Graph →
      </Link>
    </section>
  );
};

export default DocumentPage;
