import { vi } from 'vitest';

class FakeWorker {
  onmessage?: (event: { data: string }) => void;
  onerror?: () => void;
  sent: string[] = [];
  url: string;
  terminate = vi.fn();
  constructor(url: string) {
    this.url = url;
  }
  progressPort?: MessagePort;
  postMessage(message: string | { progressPort: MessagePort }) {
    if (typeof message !== 'string') {
      this.progressPort = message.progressPort;
      return;
    }
    this.sent.push(message);
  }
  say(...messages: string[]) {
    for (const data of messages) this.onmessage?.({ data });
  }
}

// Lists the engine workers started. Tests say the engine's lines themselves,
// and undo it with vi.unstubAllGlobals.
export function fakeStockfish(): FakeWorker[] {
  const workers: FakeWorker[] = [];
  // mock-reason: jsdom has no Worker to run the engine in. The CSP integration
  // test runs the real one in Chromium.
  vi.stubGlobal(
    'Worker',
    class extends FakeWorker {
      constructor(url: string) {
        super(url);
        workers.push(this);
      }
    },
  );
  return workers;
}
