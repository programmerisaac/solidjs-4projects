import { createSignal, onCleanup, onMount } from 'solid-js';

export default function useChat(url: string) {
  const [messages, setMessages] = createSignal<string[]>([]);
  const [status, setStatus] = createSignal<'closed' | 'open'>('closed');
  let ws: WebSocket;

  onMount(() => {
    ws = new WebSocket(url);
    ws.onopen = () => setStatus('open');
    ws.onclose = () => setStatus('closed');
    ws.onmessage = (e) => setMessages(prev => [...prev, e.data]);
  });

  const send = (msg: string) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(msg);
  };

  onCleanup(() => ws?.close());

  return { messages, send, status } as const;
}

