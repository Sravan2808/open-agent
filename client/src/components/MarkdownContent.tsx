import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import type { WebSource } from '../api/chats.ts';
import { MarkdownCodeBlock } from './MarkdownCodeBlock.tsx';

type Props = { content: string; sources?: WebSource[] };

export function MarkdownContent({ content, sources }: Props) {
  const restrictLinks = sources?.some((source) => typeof source.snippet === 'string');
  return (
    <div className="markdown-content leading-8">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto" role="region" aria-label="Scrollable table" tabIndex={0}>
              <table>{children}</table>
            </div>
          ),
          a: ({ href, title, children }) => {
            if (restrictLinks && !sources?.some((source) => source.url === href)) {
              return <>{children}</>;
            }
            return (
              <a href={href} title={title} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          pre: ({ children }) => <MarkdownCodeBlock>{children}</MarkdownCodeBlock>,
          img: () => null,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
