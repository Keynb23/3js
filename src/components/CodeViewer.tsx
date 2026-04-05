import { useEffect, useState } from 'react';
import { codeToHtml } from 'shiki';

interface Props {
  code: string;
}

export function CodeViewer({ code }: Props) {
  const [html, setHtml] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    codeToHtml(code, {
      lang: 'typescript',
      theme: 'github-dark-dimmed',
    }).then((result) => {
      if (!cancelled) setHtml(result);
    });
    return () => { cancelled = true; };
  }, [code]);

  if (!html) {
    return (
      <pre className="text-[12px] font-mono text-[#a8d8a8] bg-[#1a1a2e] rounded-md p-4 overflow-auto flex-1 leading-relaxed">
        {code}
      </pre>
    );
  }

  return (
    <div
      className="flex-1 overflow-auto rounded-md text-[12px] leading-relaxed [&_pre]:p-4 [&_pre]:h-full [&_pre]:overflow-auto"
      // shiki wraps output in <pre><code> with inline styles — safe, no user input
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
