// src/components/PostEditor.tsx

/**
 * IMPORTS
 * - createSignal: The core primitive for state in SolidJS. Think of this like a
 * variable in a Django view context, but when it changes, the HTML updates automatically.
 * - For, Show: Control flow components. In Django templates, these are equivalent to
 * {% for %} and {% if %}. Solid uses components for this instead of special syntax.
 */
import { createSignal, For, Show, Suspense } from 'solid-js';
import { savePost } from '../api/posts';

export default function PostEditor() {
  /**
   * STATE MANAGEMENT (SIGNALS)
   * Signals return a "getter" function and a "setter" function.
   * To read the value, you call the getter: title()
   * To set the value, you call the setter: setTitle('New Value')
   */

  // Tracks the text inside the input box.
  const [title, setTitle] = createSignal('');

  // Tracks the list of posts displayed below the input.
  // We initialize it as an empty array [].
  const [posts, setPosts] = createSignal<{id: string; title: string}[]>([]);

  // Tracks if an API request is currently in flight (for loading spinners/disabled states).
  const [saving, setSaving] = createSignal(false);

  // Tracks any error messages returned by the backend.
  const [error, setError] = createSignal('');

  /**
   * HANDLER: Save Logic
   * This function handles the "Optimistic UI" update.
   */
  const handleSave = async () => {
    // Get the current value of the title signal.
    const current = title().trim();

    // Guard clause: If empty, do nothing.
    if (!current) return;

    // 1. OPTIMISTIC UPDATE
    // Create a temporary object. We give it a temporary ID (like 'temp-123')
    // because we don't have the real Database ID from the backend yet.
    const temp = {id: 'temp-' + Date.now(), title: current};

    // Update the 'posts' list immediately.
    // We use the callback form `p => [temp, ...p]` to prepend the new post
    // to the existing list 'p'.
    setPosts(p => [temp, ...p]);

    // Clear the input field immediately so the user feels "done".
    setTitle('');
    setError('');
    setSaving(true); // Lock the input/button.

    try {
      // 2. API CALL
      // Make the actual network request to the backend.
      const saved = await savePost(current);

      // 3. RECONCILIATION (Success)
      // The server responded with the REAL object (which includes the real DB ID).
      // We look through our posts list, find the one with the 'temp.id',
      // and replace it with the 'saved' object from the server.
      setPosts(p => p.map(x => x.id === temp.id ? saved : x));

    } catch (e: any) {
      // 4. ROLLBACK (Failure)
      // The server request failed! We must remove the "fake" post we added earlier
      // so the user doesn't think it exists.
      setPosts(p => p.filter(x => x.id !== temp.id));

      // Show the error message to the user.
      setError(e.message);

    } finally {
      // Unlock the input/button regardless of success/failure.
      setSaving(false);
    }
  };

  /**
   * TEMPLATE (JSX)
   * This looks like HTML, but it's JavaScript.
   * Unlike Django templates, this runs in the browser.
   */
  return (
    // Tailwind: mx-auto (center horizontally), max-w-2xl (limit width)
    <div class="mx-auto max-w-2xl p-6">
      <h2 class="mb-4 text-xl font-semibold">Optimistic Post Editor</h2>

      {/* Input Group */}
      <div class="flex gap-2 mb-4">
        <input
          // Two-way binding manual setup:
          // 1. We read the value: value={title()}
          // 2. We update on type: onInput={...}
          value={title()}
          onInput={e => setTitle(e.currentTarget.value)}

          // If user hits Enter, trigger save
          onKeyDown={e => e.key === 'Enter' && handleSave()}

          // Disable input if we are currently saving
          disabled={saving()}

          // Tailwind classes for styling the input box
          class="grow rounded border px-3 py-2"
          placeholder="Post title…"
        />
        <button
          onClick={handleSave}
          disabled={saving()}
          // Tailwind: 'disabled:opacity-50' automatically dims the button when disabled=true
          class="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
        >
          {/* Ternary operator to change button text based on 'saving' signal */}
          {saving() ? 'Saving…' : 'Save'}
        </button>
      </div>

      {/* ERROR MESSAGE DISPLAY */}
      {/* <Show> is a SolidJS component. It's like {% if error %} in Django.
          It only renders the <p> tag if 'when' is truthy. */}
      <Show when={error()}><p class="mb-2 text-red-600">{error()}</p></Show>

      {/* POST LIST */}
      <ul class="space-y-2">
        {/* <For> is a SolidJS component. It's like {% for p in posts %} in Django.
            It efficiently loops over the 'posts' signal. */}
        <For each={posts()}>
          {p => <li class="p-2 rounded border">{p.title}</li>}
        </For>
      </ul>
    </div>
  );
}



// // src/components/PostEditor.tsx

// import { createSignal, For, Show, Suspense } from 'solid-js';
// import { savePost } from '../api/posts';

// export default function PostEditor() {
//   const [title, setTitle] = createSignal('');
//   const [posts, setPosts] = createSignal<{id: string; title: string}[]>([]);
//   const [saving, setSaving] = createSignal(false);
//   const [error, setError] = createSignal('');

//   const handleSave = async () => {
//     const current = title().trim();
//     if (!current) return;
//     const temp = {id: 'temp-' + Date.now(), title: current};
//     setPosts(p => [temp, ...p]);
//     setTitle('');
//     setError('');
//     setSaving(true);
//     try {
//       const saved = await savePost(current);
//       setPosts(p => p.map(x => x.id === temp.id ? saved : x));
//     } catch (e: any) {
//       setPosts(p => p.filter(x => x.id !== temp.id));
//       setError(e.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <div class="mx-auto max-w-2xl p-6">
//       <h2 class="mb-4 text-xl font-semibold">Optimistic Post Editor</h2>

//       <div class="flex gap-2 mb-4">
//         <input
//           value={title()}
//           onInput={e => setTitle(e.currentTarget.value)}
//           onKeyDown={e => e.key === 'Enter' && handleSave()}
//           disabled={saving()}
//           class="grow rounded border px-3 py-2"
//           placeholder="Post title…"
//         />
//         <button
//           onClick={handleSave}
//           disabled={saving()}
//           class="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
//         >
//           {saving() ? 'Saving…' : 'Save'}
//         </button>
//       </div>

//       <Show when={error()}><p class="mb-2 text-red-600">{error()}</p></Show>

//       <ul class="space-y-2">
//         <For each={posts()}>
//           {p => <li class="p-2 rounded border">{p.title}</li>}
//         </For>
//       </ul>
//     </div>
//   );
// }


