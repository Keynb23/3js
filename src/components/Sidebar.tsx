import type { ReactNode } from 'react';

export function Sidebar({ children }: { children: ReactNode }) {
  return (
    <aside className="min-w-[35%] h-full shrink-0 px-4 py-5 overflow-y-auto border-r border-white/10 flex flex-col">
      {children}
    </aside>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[11px] text-[#7c7c9a] uppercase tracking-widest mb-2.5">
      {children}
    </h2>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13.5px] leading-7 text-gray-400 mb-2.5">{children}</p>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[13px] text-indigo-400 mt-3.5 mb-1">{children}</h3>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block bg-indigo-600 text-white text-[11px] px-2.5 py-0.5 rounded-full mb-2.5">
      {children}
    </span>
  );
}

export function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-amber-300">{children}</span>;
}
