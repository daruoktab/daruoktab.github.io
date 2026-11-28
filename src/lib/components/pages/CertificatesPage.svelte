<script lang="ts">
  import { flushSync, onDestroy } from 'svelte';
  import Icon from '@iconify/svelte';
  import { certificates, type Certificate } from '$lib/data/certificates';

  const HOVER_POPUP_DELAY_MS = 1200;
  const HOVER_CLOSE_DELAY_MS = 1200;
  const POST_CLOSE_GUARD_MS = 200;

  let dialog: HTMLDialogElement;
  let active = $state<Certificate | null>(null);
  let hoverTimer: ReturnType<typeof setTimeout> | null = null;
  let closeTimer: ReturnType<typeof setTimeout> | null = null;
  let suppressedCertId: string | null = null;
  let lastCloseTime = 0;

  function cancelHover() {
    if (hoverTimer !== null) {
      clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  }

  function cancelClose() {
    if (closeTimer !== null) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function openPreview(cert: Certificate) {
    if (!cert.image) return;
    cancelHover();
    cancelClose();
    suppressedCertId = cert.id;
    flushSync(() => {
      active = cert;
    });
    if (dialog && !dialog.open) {
      dialog.showModal();
      void dialog.offsetWidth;
    }
  }

  function closePreview() {
    cancelHover();
    cancelClose();
    if (dialog?.open) {
      dialog.close();
    }
  }

  function handleDialogClose() {
    if (dialog?.open) return;
    cancelHover();
    cancelClose();
    lastCloseTime = Date.now();
    active = null;
  }

  function startHover(cert: Certificate) {
    if (!cert.image || dialog?.open) return;
    if (suppressedCertId === cert.id) return;
    if (Date.now() - lastCloseTime < POST_CLOSE_GUARD_MS) {
      suppressedCertId = cert.id;
      return;
    }
    cancelHover();
    hoverTimer = setTimeout(() => {
      hoverTimer = null;
      openPreview(cert);
    }, HOVER_POPUP_DELAY_MS);
  }

  function handleCardMouseLeave(cert: Certificate) {
    cancelHover();
    if (suppressedCertId === cert.id) {
      suppressedCertId = null;
    }
  }

  function isPointStrictlyInsideDialog(clientX: number, clientY: number): boolean {
    if (!dialog?.open) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      clientX > rect.left + 2 &&
      clientX < rect.right - 2 &&
      clientY > rect.top + 2 &&
      clientY < rect.bottom - 2
    );
  }

  function startClose() {
    if (!dialog?.open || closeTimer !== null) return;
    closeTimer = setTimeout(() => {
      closeTimer = null;
      closePreview();
    }, HOVER_CLOSE_DELAY_MS);
  }

  function handleModalMouseLeave(e: MouseEvent) {
    if (isPointStrictlyInsideDialog(e.clientX, e.clientY)) return;
    startClose();
  }

  function handleDialogMouseMove(e: MouseEvent) {
    if (isPointStrictlyInsideDialog(e.clientX, e.clientY)) {
      cancelClose();
    } else {
      startClose();
    }
  }

  onDestroy(() => {
    cancelHover();
    cancelClose();
  });
</script>

<section class="bg-white">
  <div class="grid grid-cols-1 md:grid-cols-2">
    {#each certificates as item, index (item.id)}
      <article
        onmouseenter={() => startHover(item)}
        onmouseleave={() => handleCardMouseLeave(item)}
        class={`flex min-w-0 flex-col border-b border-gray-200 p-5 transition-colors hover:bg-gray-50 sm:p-6 ${
          index % 2 === 0 ? 'md:border-r' : ''
        }`}
      >
        <!-- PREVIEW / BADGE CONTAINER -->
        {#if item.image}
          <button
            type="button"
            onclick={() => openPreview(item)}
            oncontextmenu={(e) => e.preventDefault()}
            aria-label={`Preview ${item.title} certificate`}
            class="group relative aspect-16/10 w-full cursor-zoom-in select-none overflow-hidden rounded-xl border border-gray-200 bg-gray-100"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              draggable="false"
              oncontextmenu={(e) => e.preventDefault()}
              class="pointer-events-none h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span
              class="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100"
            >
              <Icon icon="lucide:maximize-2" width={28} height={28} class="text-white" />
            </span>
          </button>
        {:else}
          <div
            class="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100"
          >
            <div
              class="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-400"
            >
              <Icon icon="lucide:award" width={40} height={40} class="text-gray-400" />
              <span class="text-xs font-mono text-gray-500">{item.issuer}</span>
            </div>
          </div>
        {/if}

        <!-- TITLE + YEAR -->
        <div class="mt-5 flex items-start justify-between gap-3">
          <h3 class="text-base font-semibold leading-snug text-black">
            {item.title}
          </h3>
          <span class="shrink-0 font-mono text-xs text-gray-400">
            {item.issueDate}
          </span>
        </div>

        <!-- ISSUER -->
        <div class="mt-1 flex items-center justify-between gap-3">
          <p class="flex items-center gap-1.5 text-xs font-medium text-gray-600">
            <Icon icon="lucide:badge-check" width={14} height={14} class="shrink-0 text-gray-500" />
            <span>{item.issuer}</span>
          </p>
          {#if item.credentialUrl}
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noreferrer"
              class="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-gray-700 transition hover:text-black"
            >
              <span>View Credential</span>
              <Icon icon="lucide:arrow-up-right" width={13} height={13} />
            </a>
          {/if}
        </div>

        <!-- DESCRIPTION -->
        <p class="mt-3 flex-1 text-sm leading-6 text-justify max-sm:text-left text-gray-600">
          {item.description}
        </p>

        <!-- SKILLS / TAGS -->
        <div class="mt-4 flex flex-wrap gap-1.5">
          {#each item.skills as skill}
            <span
              class="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[11px] text-gray-600"
            >
              {skill}
            </span>
          {/each}
        </div>
      </article>
    {/each}
  </div>
</section>

<dialog
  bind:this={dialog}
  onclose={handleDialogClose}
  onclick={(e) => e.target === dialog && closePreview()}
  oncontextmenu={(e) => e.preventDefault()}
  onmousemove={handleDialogMouseMove}
  onmouseleave={startClose}
  class="m-auto max-h-[92vh] w-fit max-w-[95vw] select-none overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl outline-none backdrop:bg-black/60 backdrop:backdrop-blur-sm"
>
  {#if active?.image}
    <div
      role="document"
      onmouseenter={cancelClose}
      onmousemove={cancelClose}
      onmouseleave={handleModalMouseLeave}
      oncontextmenu={(e) => e.preventDefault()}
      class="flex w-fit max-w-[95vw] flex-col overflow-hidden bg-white"
    >
      <div
        class="flex w-0 min-w-full items-center justify-between gap-3 border-b border-gray-200 px-4 py-3"
      >
        <h3 class="truncate text-sm font-semibold text-black">{active.title}</h3>
        <button
          type="button"
          onclick={closePreview}
          aria-label="Close"
          class="shrink-0 text-gray-500 outline-none hover:text-black focus:outline-none"
        >
          <Icon icon="lucide:x" width={20} height={20} />
        </button>
      </div>
      {#key active.id}
        <img
          src={active.image}
          alt={active.title}
          draggable="false"
          oncontextmenu={(e) => e.preventDefault()}
          class="pointer-events-none block h-auto max-h-[calc(92vh-3.25rem)] w-auto max-w-[min(95vw,68rem)] select-none"
        />
      {/key}
    </div>
  {/if}
</dialog>
