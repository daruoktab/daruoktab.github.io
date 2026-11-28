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
  <div class="px-5 py-6 sm:px-7 sm:py-7">
    <!-- Top Block: Portrait + Narrative & Availability -->
    <div class="flex flex-col items-center gap-5 md:flex-row md:items-start md:gap-8">
      <!-- Studio Portrait Card -->
      <div class="w-full max-w-[168px] sm:max-w-[205px] md:w-[220px] shrink-0">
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

      <!-- Narrative, Identity & Availability -->
      <div class="flex-1 min-w-0 flex flex-col justify-between gap-4">
        <div
          class="flex flex-col items-center text-center md:items-start md:text-left space-y-2.5 sm:space-y-3"
        >
          <div
            class="inline-flex items-center gap-2 rounded-full border border-gray-200/90 bg-gray-50 px-3.5 py-1 text-xs font-medium text-gray-700 shadow-2xs"
          >
            <Icon icon="lucide:award" width={14} height={14} class="text-amber-600" />
            <span>FIDE Candidate Master & AI Engineer</span>
          </div>

          <h3 class="text-lg font-semibold tracking-tight text-black sm:text-2xl leading-snug">
            {aboutData.headline}
          </h3>

          <p class="text-sm leading-relaxed text-gray-600 text-justify max-sm:text-left">
            {aboutData.philosophy}
          </p>
        </div>

        <!-- Availability Strip aligned cleanly beside portrait -->
        <div
          class="flex flex-col items-start gap-1 rounded-xl border border-gray-200/90 bg-gray-50/80 px-3.5 py-2.5 text-[11px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2"
        >
          <span class="inline-flex items-center gap-1.5 font-medium text-gray-900">
            <span class="h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span>
            {aboutData.availability.targetRoles}
          </span>
          <span class="text-gray-300 hidden sm:inline">|</span>
          <span class="text-gray-600 pl-3.5 sm:pl-0">{aboutData.availability.workModes}</span>
        </div>
      </div>
    </div>

    <!-- Main 3-Column Bento Grid: Specialization | Core Competencies | Key Highlights -->
    <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:mt-6 sm:gap-3.5">
      <!-- Card 1: Domain Specialization -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-3.5 sm:p-4 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-2.5 sm:mb-3">
          <Icon icon="lucide:cpu" width={16} height={16} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Specialization
          </h4>
        </div>
        <div class="flex flex-wrap gap-1.5">
          {#each aboutData.specializations as spec}
            <span
              class="rounded-md border border-gray-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700 shadow-2xs transition hover:border-gray-300"
            >
              {spec}
            </span>
          {/each}
        </div>
      </div>

      <!-- Card 2: Core Competencies -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-3.5 sm:p-4 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-2.5 sm:mb-3">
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

      <!-- Card 3: Key Highlights -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 p-3.5 sm:p-4 transition hover:bg-gray-50 sm:col-span-2 lg:col-span-1"
      >
        <div class="flex items-center gap-2 mb-2.5 sm:mb-3">
          <Icon icon="lucide:medal" width={16} height={16} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Key Highlights
          </h4>
        </div>
        <ul class="space-y-2.5 text-xs">
          {#each aboutData.highlights as item}
            <li class="border-b border-gray-200/60 pb-2 last:border-0 last:pb-0">
              <div class="flex items-center gap-1.5">
                <Icon icon={item.icon} width={13} height={13} class="text-gray-500 shrink-0" />
                <span class="font-medium text-gray-900">{item.label}</span>
              </div>
              <p class="mt-0.5 pl-[19px] font-mono text-[10px] text-gray-500">
                {item.detail}
              </p>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Bottom Compact Row: Languages & Personal Interests -->
    <div class="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:mt-3.5 sm:gap-3.5">
      <!-- Languages Strip -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 px-3.5 py-3 sm:px-4 sm:py-3.5 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-2 sm:mb-2.5">
          <Icon icon="lucide:languages" width={15} height={15} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">Languages</h4>
        </div>
        <div class="flex flex-wrap gap-1.5 sm:gap-2 text-xs">
          {#each aboutData.languages as lang}
            <div
              class="inline-flex items-center gap-1.5 rounded-md border border-gray-200/80 bg-white px-2.5 py-1 shadow-2xs"
            >
              <span>{lang.flag}</span>
              <span class="font-medium text-gray-900">{lang.name}</span>
              <span class="font-mono text-[10px] text-gray-500">· {lang.level}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Interests Strip -->
      <div
        class="rounded-xl border border-gray-200/90 bg-gray-50/70 px-3.5 py-3 sm:px-4 sm:py-3.5 transition hover:bg-gray-50"
      >
        <div class="flex items-center gap-2 mb-2 sm:mb-2.5">
          <Icon icon="lucide:compass" width={15} height={15} class="text-gray-500" />
          <h4 class="text-xs font-semibold uppercase tracking-wider text-gray-500">Interests</h4>
        </div>
        <div class="flex flex-wrap gap-1.5">
          {#each aboutData.interests as interest}
            <span
              class="rounded-md border border-gray-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-gray-700 shadow-2xs transition hover:border-gray-300"
            >
              {interest}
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
