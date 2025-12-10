import { createSignal, For } from 'solid-js';
import useChat from '../hooks/useChat';

export default function Chat() {
  const { messages, send, status } = useChat('wss://echo.websocket.org');
  const [draft, setDraft] = createSignal('');

  const onSend = () => {
    send(draft());
    setDraft('');
  };

  return (
    <div class="mx-auto max-w-2xl p-6">
      <h2 class="mb-4 text-xl font-semibold">Solid WebSocket Chat</h2>

      <div class="mb-2 h-64 overflow-y-auto rounded border p-3 bg-slate-50">
        <For each={messages()}>
          {m => <p class="mb-1 text-sm">{m}</p>}
        </For>
      </div>

      <div class="flex gap-2">
        <input
          value={draft()}
          onInput={e => setDraft(e.currentTarget.value)}
          onKeyDown={e => e.key === 'Enter' && onSend()}
          disabled={status() !== 'open'}
          class="grow rounded border px-3 py-2"
          placeholder="Type here…"
        />
        <button
          onClick={onSend}
          disabled={status() !== 'open'}
          class="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}

