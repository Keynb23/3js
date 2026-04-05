interface Props {
  children: string;
}

export function CodeBlock({ children }: Props) {
  return (
    <pre className="bg-[#1a1a2e] border border-white/10 rounded-md px-3.5 py-3 text-[12px] font-mono text-[#a8d8a8] whitespace-pre overflow-x-auto leading-relaxed mb-3">
      {children}
    </pre>
  );
}
