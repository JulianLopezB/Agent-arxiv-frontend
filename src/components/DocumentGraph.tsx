import { Link } from 'react-router-dom';
import { Document, GraphData } from '../types';
import { typeColors } from '../utils/colors';

interface NodeProps {
  doc: Document;
  highlight?: boolean;
}

const Node = ({ doc, highlight }: NodeProps) => {
  const color = typeColors[doc.content.type] ?? 'bg-neutral-100 text-neutral-800';
  return (
    <Link
      to={`/doc/${doc.hash}`}
      className={`flex min-w-[140px] flex-col items-center gap-1 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-center shadow-sm hover:border-blue-200 ${
        highlight ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${color}`}>
        {doc.content.type}
      </span>
      <span className="text-xs font-medium text-neutral-800">
        {doc.content.title ?? 'Untitled'}
      </span>
    </Link>
  );
};

interface DocumentGraphProps {
  graph: GraphData;
}

const DocumentGraph = ({ graph }: DocumentGraphProps) => {
  const references = Object.values(graph.references);
  const responses = Object.values(graph.referenced_by);

  return (
    <div className="space-y-8">
      {responses.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase text-neutral-500">Responses</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {responses.map((doc) => (
              <Node key={doc.hash} doc={doc} />
            ))}
          </div>
        </div>
      )}
      <div className="flex justify-center">
        <Node doc={graph.root} highlight />
      </div>
      {references.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase text-neutral-500">References</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {references.map((doc) => (
              <Node key={doc.hash} doc={doc} />
            ))}
          </div>
        </div>
      )}
      {references.length === 0 && responses.length === 0 && (
        <p className="text-center text-sm text-neutral-500">No graph connections available.</p>
      )}
    </div>
  );
};

export default DocumentGraph;
