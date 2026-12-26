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
  postMessage(message: string) {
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
