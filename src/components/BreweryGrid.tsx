import { createResource, For, Show, Suspense } from 'solid-js';
import { getBreweries } from '../api/breweries';

export default function BreweryGrid() {
  const [breweries] = createResource(getBreweries);

  return (
    <div class="mx-auto max-w-6xl p-6">
      <h1 class="mb-6 text-3xl font-bold">Breweries</h1>

      <Suspense fallback={<p class="text-slate-500">Loading…</p>}>
        <Show when={!breweries.error} fallback={<p class="text-red-600">Failed to load</p>}>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <For each={breweries()}>
              {b => (
                <div class="rounded-xl border p-4 hover:shadow">
                  <h3 class="font-semibold">{b.name}</h3>
                  <p class="text-sm text-slate-600">{b.city}, {b.country}</p>
                </div>
              )}
            </For>
          </div>
        </Show>
      </Suspense>
    </div>
  );
}

