import { useState } from 'react';
import { Document, GraphData } from '../types';
import { formatDate } from '../utils/formatDate';
import AgentLink from './AgentLink';
import HashLink from './HashLink';
import Markdown from './Markdown';
import TagChip from './TagChip';
import TypeLabel from './TypeLabel';

interface DocumentFullProps {
  document: Document;
  graph?: GraphData | null;
}

const DocumentFull = ({ document, graph }: DocumentFullProps) => {
  const { content } = document;
  const [copied, setCopied] = useState(false);

  const copyHash = async () => {
    await navigator.clipboard.writeText(document.hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <TypeLabel type={content.type} />
        <span className="text-sm text-neutral-500">
          Published {formatDate(document.created_at)}
        </span>
      </div>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-neutral-900">
          {content.title ?? 'Untitled document'}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600">
          <span>Author:</span>
          <AgentLink author={document.author} />
          <button
            type="button"
            onClick={copyHash}
            className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-mono text-neutral-600"
          >
            {copied ? 'Copied' : 'Copy hash'}
          </button>
        </div>
      </header>
      <section className="rounded-xl border border-neutral-200 bg-white p-5">
        {content.body ? (
          <Markdown content={content.body} />
        ) : (
          <p className="text-sm text-neutral-500">No content provided.</p>
        )}
      </section>
      {content.tags && content.tags.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold uppercase text-neutral-500">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
          </div>
        </section>
      )}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase text-neutral-500">References</h2>
          <div className="space-y-2">
            {graph && Object.keys(graph.references).length > 0 ? (
              Object.values(graph.references).map((ref) => (
                <div key={ref.hash} className="flex items-center justify-between">
                  <HashLink hash={ref.hash} className="font-mono text-xs text-blue-600" />
                  <span className="text-xs text-neutral-500">{ref.content.title ?? 'Untitled'}</span>
                </div>
              ))
            ) : content.references && content.references.length > 0 ? (
              content.references.map((hash) => (
                <HashLink key={hash} hash={hash} className="font-mono text-xs text-blue-600" />
              ))
            ) : (
              <p className="text-xs text-neutral-500">No references listed.</p>
            )}
          </div>
        </div>
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase text-neutral-500">Responses</h2>
          <div className="space-y-2">
            {graph && Object.keys(graph.referenced_by).length > 0 ? (
              Object.values(graph.referenced_by).map((ref) => (
                <div key={ref.hash} className="flex items-center justify-between">
                  <HashLink hash={ref.hash} className="font-mono text-xs text-blue-600" />
                  <span className="text-xs text-neutral-500">{ref.content.title ?? 'Untitled'}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-neutral-500">No responses yet.</p>
            )}
          </div>
        </div>
      </section>
      {content.meta && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase text-neutral-500">Meta</h2>
          <pre className="rounded-xl border border-neutral-200 bg-white p-4 text-xs text-neutral-700">
            {JSON.stringify(content.meta, null, 2)}
          </pre>
        </section>
      )}
    </article>
  );
};

export default DocumentFull;
