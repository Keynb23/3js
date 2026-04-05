import { useRef, useState } from 'react';
import { lessons } from './lessons';
import { useThreeScene } from './hooks/useThreeScene';
import { ResizableSidebar } from './components/ResizableSidebar';
import { CodeViewer } from './components/CodeViewer';

type Tab = 'explain' | 'code';

export default function App() {
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>('explain');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const lesson = lessons[activeLesson];
  useThreeScene(canvasRef, lesson);

  return (
    <div className="flex flex-col h-full">
      {/* Top nav — lesson selector */}
      <nav className="flex flex-wrap gap-1 px-4 py-2 bg-[#0f0f1a]/95 backdrop-blur border-b border-white/10 shrink-0">
        {lessons.map((l, i) => (
          <button
            key={l.title}
            onClick={() => setActiveLesson(i)}
            className={[
              'px-3.5 py-1.5 rounded-md text-[13px] border cursor-pointer transition-colors',
              i === activeLesson
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-[#1e1e2e] border-white/20 text-gray-400 hover:bg-[#2a2a3e] hover:text-white',
            ].join(' ')}
          >
            {l.title}
          </button>
        ))}
      </nav>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <ResizableSidebar defaultWidth={480} minWidth={280} maxWidth={900}>
          {/* Tab bar */}
          <div className="flex gap-1 mb-4 shrink-0">
            {(['explain', 'code'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={[
                  'px-4 py-1.5 rounded-md text-[12px] font-medium border cursor-pointer transition-colors capitalize',
                  activeTab === tab
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'bg-[#1e1e2e] border-white/20 text-gray-400 hover:text-white',
                ].join(' ')}
              >
                {tab === 'explain' ? 'Explanation' : 'Code'}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'explain' ? (
            <div className="flex flex-col">{lesson.explanation}</div>
          ) : (
            <CodeViewer code={lesson.code} />
          )}
        </ResizableSidebar>

        {/* Canvas */}
        <div className="flex-1 relative">
          <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
      </div>
    </div>
  );
}
