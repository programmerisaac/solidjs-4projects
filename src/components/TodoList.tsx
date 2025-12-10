import { createSignal, For, Show } from 'solid-js';

export default function TodoList() {
  const [todos, setTodos] = createSignal<{id: number; text: string; done: boolean}[]>([]);
  const [input, setInput] = createSignal('');

  const add = () => {
    if (!input().trim()) return;
    setTodos(prev => [...prev, {id: Date.now(), text: input(), done: false}]);
    setInput('');
  };

  const toggle = (id: number) =>
    setTodos(t => t.map(x => (x.id === id ? {...x, done: !x.done} : x)));

  return (
    <div class="mx-auto max-w-xl p-6">
      <h2 class="mb-4 text-xl font-semibold">Solid Todo</h2>
      <div class="flex gap-2">
        <input
          value={input()}
          onInput={e => setInput(e.currentTarget.value)}
          class="grow rounded border border-slate-300 px-3 py-2"
          placeholder="Buy milk"
        />
        <button onClick={add} class="rounded bg-indigo-600 px-4 py-2 text-white">Add</button>
      </div>

      <ul class="mt-4 space-y-2">
        <For each={todos()}>
          {item => (
            <li
              onClick={() => toggle(item.id)}
              class="cursor-pointer select-none rounded border p-2 hover:bg-slate-50"
              classList={{'line-through opacity-60': item.done}}
            >
              {item.text}
            </li>
          )}
        </For>
      </ul>

      <Show when={todos().length === 0}>
        <p class="mt-4 text-slate-500">No tasks yet 🎉</p>
      </Show>
    </div>
  );
}

