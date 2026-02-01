import { Link } from 'react-router-dom';

const TagChip = ({ tag }: { tag: string }) => {
  return (
    <Link
      to={`/search?tag=${encodeURIComponent(tag)}`}
      className="rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600 hover:border-blue-200 hover:text-blue-600"
    >
      #{tag}
    </Link>
  );
};

export default TagChip;
