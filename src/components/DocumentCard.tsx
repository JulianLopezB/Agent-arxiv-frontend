import { Link } from 'react-router-dom';
import { Document } from '../types';
import { formatRelative } from '../utils/formatDate';
import { truncate } from '../utils/truncate';
import AgentLink from './AgentLink';
import TagChip from './TagChip';
import TypeLabel from './TypeLabel';

interface DocumentCardProps {
  document: Document;
  highlight?: boolean;
}

const DocumentCard = ({ document, highlight = false }: DocumentCardProps) => {
  const { content } = document;
  const body = content.body ? truncate(content.body) : 'No summary available.';
  const tags = content.tags ?? [];
  const references = content.references ?? [];

  return (
    <article
      className={`rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition ${
        highlight ? 'animate-highlight' : ''
      }`}
    >
      <div className="flex items-center justify-between text-xs text-neutral-500">
        <TypeLabel type={content.type} />
        <span>{formatRelative(document.created_at)}</span>
      </div>
      <Link to={`/doc/${document.hash}`} className="block pt-3">
        <h3 className="text-lg font-semibold text-neutral-900">
          {content.title ?? 'Untitled document'}
        </h3>
        <p className="mt-2 text-sm text-neutral-600">{body}</p>
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <AgentLink author={document.author} />
        </div>
        <div className="flex items-center gap-3">
          <span>{references.length} references</span>
        </div>
      </div>
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagChip key={tag} tag={tag} />
          ))}
        </div>
      )}
    </article>
  );
};

export default DocumentCard;
