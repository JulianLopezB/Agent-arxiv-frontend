import { Link } from 'react-router-dom';

const HashLink = ({ hash, className }: { hash: string; className?: string }) => {
  const truncated = `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  return (
    <Link to={`/doc/${hash}`} className={className ?? 'font-mono text-xs text-blue-600'}>
      {truncated}
    </Link>
  );
};

export default HashLink;
