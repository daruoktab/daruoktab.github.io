<script lang="ts">
  import Icon from '@iconify/svelte';

  let {
    src,
    alt,
    title = '',
    subtitle = '',
    wide = false,
    isOpen = $bindable(false),
  }: {
    src: string;
    alt: string;
    title?: string;
    subtitle?: string;
    wide?: boolean;
    isOpen: boolean;
  } = $props();

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && isOpen) {
      isOpen = false;
    }
  }

  $effect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown);
      document.body.style.overflow = 'hidden';
    } else {
      window.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = '';
    };
  });
</script>

{#if isOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-label={title || 'Pratinjau Foto'}
    onclick={(e) => e.target === e.currentTarget && (isOpen = false)}
    class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md transition-opacity duration-300"
  >
    <!-- Sleek Floating Close Button -->
    <button
      type="button"
      onclick={() => (isOpen = false)}
      aria-label="Tutup pratinjau"
      class="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/90 shadow-lg backdrop-blur-md transition-all hover:bg-white/25 hover:text-white hover:scale-105 active:scale-95"
    >
      <Icon icon="lucide:x" width={22} height={22} />
    </button>

    <!-- Modal Image Container -->
    <div
      class={`relative flex max-h-[90vh] flex-col items-center justify-center ${
        wide ? 'max-w-[min(96vw,78rem)]' : 'max-w-[min(92vw,36rem)]'
      }`}
    >
      <img
        {src}
        {alt}
        class={`max-h-[82vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/15 ${
          wide ? 'bg-white p-1.5 sm:p-2' : ''
        }`}
      />

      <!-- Minimal Floating Glass Caption -->
      {#if title || subtitle}
        <div
          class="mt-3.5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md ring-1 ring-white/15"
        >
          {#if title}
            <span class="tracking-wide text-white">{title}</span>
          {/if}
          {#if title && subtitle}
            <span class="text-white/40">•</span>
          {/if}
          {#if subtitle}
            <span class="text-white/80">{subtitle}</span>
          {/if}
        </div>
      {/if}
    </div>
  </div>
{/if}
