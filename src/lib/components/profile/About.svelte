<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '@iconify/svelte';
  import FullBodyPict from '$lib/assets/images/daru-fullbody.webp';
  import { profileData } from '$lib/data/profile';
  import { aboutData } from '$lib/data/about';
  import ImageLightbox from './ImageLightbox.svelte';

  let isModalOpen = $state(false);

  onMount(() => {
    if (window.location.hash === '#foto' || window.location.hash === '#portrait') {
      isModalOpen = true;
    }
  });
</script>

<section id="about" class="scroll-mt-16 bg-white">
  <div class="px-7 py-7">
    <!-- Top Block: Portrait + Narrative -->
    <div class="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-8">
      <!-- Studio Portrait Card -->
      <div class="w-full max-w-[200px] sm:max-w-[220px] shrink-0">
        <button
          type="button"
          onclick={() => (isModalOpen = true)}
          aria-label="View photo in high resolution"
          class="group relative block aspect-[1065/1486] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-gray-200/90 bg-gradient-to-b from-[#f2f2f4] via-[#e8e8eb] to-[#dfdfe2] p-0 shadow-xs transition-all duration-300 hover:scale-[1.015] hover:border-gray-300 hover:shadow-md"
        >
          <img
            src={FullBodyPict}
            alt="Daru Okta Buana full-body portrait"
            width="1065"
            height="1486"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 flex items-end justify-center p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          >
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-gray-800 shadow-sm backdrop-blur-xs"
            >
              <Icon icon="lucide:maximize-2" width={12} height={12} />
              <span>Lihat Foto Penuh</span>
            </span>
          </div>
        </button>
      </div>

      <!-- Narrative & Identity -->
      <div class="flex-1 min-w-0 flex flex-col justify-between gap-4">
        <div class="space-y-3">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-gray-200/90 bg-gray-50 px-3.5 py-1 text-xs font-medium text-gray-700 shadow-2xs"
          >
            <Icon icon="lucide:award" width={14} height={14} class="text-amber-600" />
            <span>FIDE Candidate Master & AI Engineer</span>
          </div>

          <h3 class="text-xl font-semibold tracking-tight text-black sm:text-2xl leading-snug">
            {aboutData.headline}
          </h3>

          <p class="text-sm leading-relaxed text-gray-600 text-justify">
            {aboutData.philosophy}
          </p>
        </div>
      </div>
    </div>

    <!-- Structured Bento Details -->
    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      <!-- Card 1: Languages -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-4 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-3">
          <Icon icon="lucide:languages" width={16} height={16} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">Languages</h4>
        </div>
        <ul class="space-y-2 text-xs">
          {#each aboutData.languages as lang}
            <li
              class="flex items-center justify-between border-b border-gray-200/60 pb-1.5 last:border-0 last:pb-0"
            >
              <span class="flex items-center gap-2">
                <span class="text-sm">{lang.flag}</span>
                <span class="font-medium text-gray-900">{lang.name}</span>
              </span>
              <span
                class="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-gray-600 border border-gray-200/70 shadow-2xs"
              >
                {lang.level}
              </span>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Card 2: Core Competencies -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-4 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-3">
          <Icon icon="lucide:sparkles" width={16} height={16} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Core Competencies
          </h4>
        </div>
        <div class="flex flex-wrap gap-1.5">
          {#each aboutData.softSkills as skill}
            <span
              class="rounded-md border border-gray-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700 shadow-2xs transition hover:border-gray-300"
            >
              {skill}
            </span>
          {/each}
        </div>
      </div>

      <!-- Card 3: Focus & Interests -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-4 transition hover:bg-gray-50 sm:col-span-2 lg:col-span-1"
      >
        <div class="flex items-center gap-2 mb-3">
          <Icon icon="lucide:compass" width={16} height={16} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Focus & Interests
          </h4>
        </div>
        <div class="flex flex-wrap gap-1.5">
          {#each aboutData.interests as interest}
            <span
              class="rounded-md border border-gray-200/70 bg-gray-100/80 px-2.5 py-1 text-[11px] font-medium text-gray-700 transition hover:bg-gray-200/70"
            >
              #{interest}
            </span>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Sleek Cinematic Dark Lightbox -->
<ImageLightbox
  src={FullBodyPict}
  alt="Daru Okta Buana full-body portrait"
  title={profileData.name}
  subtitle="{profileData.role} · FIDE Candidate Master (CM)"
  bind:isOpen={isModalOpen}
/>
