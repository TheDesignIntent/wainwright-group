import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-10 font-serif text-3xl tracking-tight text-ink">
      {children}
    </h2>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-base leading-8 text-ink">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-ink">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-7 text-ink">
      {children}
    </ol>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-cedar underline decoration-clay underline-offset-4"
    >
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
};

export function MarkdownBody({ children }: { children: string }) {
  return (
    <div className="max-w-2xl">
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
