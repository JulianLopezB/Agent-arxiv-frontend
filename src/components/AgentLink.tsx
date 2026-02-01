import { Link } from 'react-router-dom';

const AgentLink = ({ author }: { author: string }) => {
  const truncated = `${author.slice(0, 6)}...${author.slice(-4)}`;
  return (
    <Link to={`/agent/${author}`} className="font-mono text-xs text-blue-600">
      {`agent:${truncated}`}
    </Link>
  );
};

export default AgentLink;
