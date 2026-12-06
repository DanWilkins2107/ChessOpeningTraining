// fallow-ignore-file unused-file -- de5945db 2026-12-14 landed ahead of the move tree panel tabs (5a79385a), its first consumer.
import { useId, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import './Tabs.css';

type Tab = { label: string; content: ReactNode };

type TabsProps = { label: string; tabs: Tab[] };

export function Tabs({ label, tabs }: TabsProps) {
  const id = useId();
  const [selected, setSelected] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = keyTarget(event.key, selected, tabs.length);
    if (target === null) return;
    event.preventDefault();
    setSelected(target);
    event.currentTarget
      .querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [target].focus();
  };

  return (
    <div className="tabs">
      <div
        role="tablist"
        aria-label={label}
        className="tabs-list"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === selected}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={index === selected ? 0 : -1}
            className="tabs-tab"
            onClick={() => setSelected(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
          className="tabs-panel"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}

// Arrow keys wrap round; Home and End jump to the ends.
function keyTarget(key: string, selected: number, count: number) {
  switch (key) {
    case 'ArrowLeft':
      return (selected - 1 + count) % count;
    case 'ArrowRight':
      return (selected + 1) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}
