import DOMPurify from 'dompurify';
import { marked } from 'marked';

const Markdown = ({ content }: { content: string }) => {
  const html = DOMPurify.sanitize(marked.parse(content));
  return (
    <div
      className="prose prose-neutral max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default Markdown;
