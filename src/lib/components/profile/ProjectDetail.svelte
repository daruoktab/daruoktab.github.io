<script lang="ts">
  import Icon from '@iconify/svelte';
  import ImageLightbox from './ImageLightbox.svelte';
  import DocEngineShowcase from './DocEngineShowcase.svelte';
  import PrismShowcase from './PrismShowcase.svelte';
  import TempographShowcase from './TempographShowcase.svelte';

  import type { Project } from '$lib/data/projects';

  let {
    project,
  }: {
    project: Project;
  } = $props();

  let activeImage = $state(0);
  let lightboxOpen = $state(false);

  $effect(() => {
    project.id;
    activeImage = 0;
  });

  const activeSlide = $derived(project.galleryItems?.[activeImage] ?? null);
  const currentSrc = $derived(activeSlide?.src ?? project.gallery[activeImage] ?? '');
  const isContain = $derived(project.imageFit === 'contain');
</script>

<section class="bg-white text-black">
  <!-- HEADER -->
  <div class="flex items-center justify-between border-b border-gray-100 px-6 py-4 sm:px-8">
    <a
      href="/projects"
      class="group flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
    >
      <Icon
        icon="lucide:arrow-left"
        width={15}
        height={15}
        class="transition-transform group-hover:-translate-x-1"
      />
      <span>Projects</span>
    </a>

    <span class="text-xs text-gray-400">
      {project.category}
    </span>
  </div>

  <!-- INTRO -->
  <div class="px-6 py-10 sm:px-10 sm:py-14">
    <div class="flex items-center gap-3 text-xs text-gray-400">
      <span class="font-mono">{project.number}</span>
      {#if project.year}
        <span class="h-px w-6 bg-gray-300"></span>
        <span>{project.year}</span>
      {/if}
    </div>

    <h1 class="mt-5 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
      {project.title}
    </h1>

    <p class="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
      {project.details}
    </p>

    <!-- LINKS -->
    {#if project.demoUrl || project.repositoryUrl}
      <div class="mt-7 flex flex-wrap items-center gap-5">
        {#if project.demoUrl}
          {#if project.demoUrl.startsWith('#')}
            <a
              href={project.demoUrl}
              class="inline-flex items-center gap-2 border-b border-black pb-1 text-sm transition hover:border-gray-300 hover:text-gray-500"
            >
              <Icon icon="lucide:play" width={15} height={15} />
              {project.demoLabel ?? 'Live Demo'}
              <Icon icon="lucide:arrow-down" width={14} height={14} />
            </a>
          {:else}
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 border-b border-black pb-1 text-sm transition hover:border-gray-300 hover:text-gray-500"
            >
              <Icon icon="lucide:external-link" width={15} height={15} />
              {project.demoLabel ?? 'Live Demo'}
              <Icon icon="lucide:arrow-up-right" width={14} height={14} />
            </a>
          {/if}
        {/if}

        {#if project.repositoryUrl}
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 border-b border-gray-300 pb-1 text-sm text-gray-600 transition hover:border-black hover:text-black"
          >
            <Icon icon="lucide:code-xml" width={15} height={15} />
            {project.repoLabel ?? 'View Repository'}
            <Icon icon="lucide:arrow-up-right" width={14} height={14} />
          </a>
        {/if}
      </div>
    {/if}
  </div>

  <!-- IMAGE CAROUSEL -->
  <div class="px-4 sm:px-8">
    {#if project.gallery.length > 0}
      <div class="relative">
        <button
          type="button"
          onclick={() => (lightboxOpen = true)}
          aria-label={`Inspect ${activeSlide?.label ?? project.title} fullscreen`}
          class={`group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-gray-200 ${
            isContain ? 'bg-white p-2 sm:p-3' : 'aspect-video bg-gray-50'
          }`}
        >
          <img
            src={currentSrc}
            alt={activeSlide?.caption ?? `${project.title} preview ${activeImage + 1}`}
            width="1280"
            height="720"
            decoding="async"
            class={isContain
              ? 'max-h-[34rem] w-full rounded-lg object-contain'
              : 'h-full w-full object-cover'}
          />
          <span
            class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 font-mono text-[11px] text-white opacity-90 backdrop-blur-sm transition group-hover:bg-black"
          >
            <Icon icon="lucide:maximize-2" width={12} height={12} />
            Expand
          </span>
        </button>

        {#if project.gallery.length > 1}
          <!-- PREVIOUS -->
          <button
            type="button"
            aria-label="Previous image"
            onclick={() => {
              activeImage = (activeImage - 1 + project.gallery.length) % project.gallery.length;
            }}
            class="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-sm transition hover:bg-white hover:text-black sm:left-4"
          >
            <Icon icon="lucide:arrow-left" width={17} height={17} />
          </button>

          <!-- NEXT -->
          <button
            type="button"
            aria-label="Next image"
            onclick={() => {
              activeImage = (activeImage + 1) % project.gallery.length;
            }}
            class="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-sm transition hover:bg-white hover:text-black sm:right-4"
          >
            <Icon icon="lucide:arrow-right" width={17} height={17} />
          </button>
        {/if}
      </div>

      {#if project.galleryItems && project.galleryItems.length > 1}
        <div class="mt-3 flex flex-wrap gap-2">
          {#each project.galleryItems as item, index}
            <button
              type="button"
              onclick={() => (activeImage = index)}
              class={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                activeImage === index
                  ? 'border-black bg-black text-white'
                  : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-400 hover:text-black'
              }`}
            >
              <span class="opacity-60">{String(index + 1).padStart(2, '0')}</span>
              <span>{item.label}</span>
            </button>
          {/each}
        </div>
      {/if}

      <!-- CAROUSEL FOOTER -->
      <div class="flex flex-wrap items-center justify-between gap-2 py-4">
        <span class="text-xs text-gray-500">
          {activeSlide?.caption ?? 'Project Preview'}
        </span>

        {#if project.gallery.length > 1}
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2">
              {#each project.gallery as _image, index}
                <button
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  aria-current={activeImage === index ? 'true' : undefined}
                  onclick={() => {
                    activeImage = index;
                  }}
                  class={`h-1.5 rounded-full transition-all duration-200 ${
                    activeImage === index ? 'w-5 bg-black' : 'w-1.5 bg-gray-300 hover:bg-gray-500'
                  }`}
                ></button>
              {/each}
            </div>

            <span class="font-mono text-xs text-gray-400">
              {String(activeImage + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(
                2,
                '0',
              )}
            </span>
          </div>
        {:else}
          <span class="text-xs text-gray-400">01 / 01</span>
        {/if}
      </div>

      <ImageLightbox
        src={currentSrc}
        alt={activeSlide?.caption ?? `${project.title} preview`}
        title={activeSlide?.label ?? project.title}
        subtitle={activeSlide?.caption ?? ''}
        wide={isContain}
        bind:isOpen={lightboxOpen}
      />
    {:else}
      <div class="flex aspect-video items-center justify-center bg-gray-50">
        <span class="text-sm text-gray-400">Preview coming soon</span>
      </div>
    {/if}
  </div>

  {#if project.showcase === 'prism-t5gemma2'}
    <PrismShowcase />
  {:else if project.showcase === 'enterprise-doc-rag'}
    <DocEngineShowcase />
  {:else if project.showcase === 'tempograph'}
    <TempographShowcase />
  {/if}

  <!-- PROJECT INFORMATION -->
  <div class="mt-5 border-y border-gray-100">
    <div class="grid grid-cols-2 gap-y-7 px-6 py-7 sm:grid-cols-3 sm:px-10">
      <div>
        <p class="text-xs text-gray-400">Ownership</p>
        <p class="mt-2 text-sm text-gray-800">{project.ownership}</p>
      </div>

      <div>
        <p class="text-xs text-gray-400">Role</p>
        <p class="mt-2 text-sm text-gray-800">{project.role}</p>
      </div>

      <div class="col-span-2 sm:col-span-1">
        <p class="text-xs text-gray-400">Team</p>
        <p class="mt-2 text-sm text-gray-800">{project.team}</p>
      </div>
    </div>
  </div>

  {#if project.responsibilities.length > 0}
    <!-- RESPONSIBILITIES -->
    <div class="px-9 py-9">
      <h2 class="text-lg font-medium tracking-tight">My Role</h2>

      <ol class="mt-5 divide-y divide-gray-100">
        {#each project.responsibilities as responsibility, index}
          <li class="flex gap-5 py-4 text-sm leading-6 text-gray-600">
            <span class="shrink-0 font-mono text-xs text-gray-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{responsibility}</span>
          </li>
        {/each}
      </ol>
    </div>
  {/if}

  {#if project.features.length > 0}
    <!-- FEATURES -->
    <div class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
      <h2 class="text-lg font-medium tracking-tight">Features</h2>

      <ol class="mt-5 divide-y divide-gray-100">
        {#each project.features as feature, index}
          <li class="flex gap-5 py-4 text-sm leading-6 text-gray-600">
            <span class="shrink-0 font-mono text-xs text-gray-400">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{feature}</span>
          </li>
        {/each}
      </ol>
    </div>
  {/if}

  {#if project.impacts.length > 0}
    <!-- IMPACT -->
    <div class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
      <h2 class="text-lg font-medium tracking-tight">Impact</h2>

      <ul class="mt-5 space-y-3">
        {#each project.impacts as impact}
          <li class="flex gap-3 text-sm leading-6 text-gray-600">
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-400"></span>
            <span>{impact}</span>
          </li>
        {/each}
      </ul>
    </div>
  {/if}

  <!-- TECH STACK -->
  <div class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
    <h2 class="text-lg font-medium tracking-tight">Tech Stack</h2>

    <div class="mt-5 flex flex-wrap gap-x-5 gap-y-3">
      {#each project.technologies as technology}
        <span class="text-sm text-gray-500">{technology}</span>
      {/each}
    </div>
  </div>
</section>
