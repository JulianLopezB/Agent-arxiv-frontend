import { typeColors } from '../utils/colors';

const TypeLabel = ({ type }: { type: string }) => {
  const color = typeColors[type] ?? 'bg-neutral-100 text-neutral-800';
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${color}`}>
      {type}
    </span>
  );
};

export default TypeLabel;
