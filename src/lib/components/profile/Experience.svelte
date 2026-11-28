<script lang="ts">
  import Icon from '@iconify/svelte';
  import { experiences } from '$lib/data/experience';

  let activeIndex = $state<number | null>(null);

  function toggleExperience(index: number) {
    activeIndex = activeIndex === index ? null : index;
  }
</script>

<section class="bg-white">
  <!-- Section Header -->
  <div class="border-gray-300 px-5 py-5 sm:px-7">
    <h2 class="font-hand text-3xl leading-none text-black">
      Experience

      <sup class=" align-top font-hand text-sm text-gray-400">
        ({experiences.length})
      </sup>
    </h2>
  </div>

  <!-- Experience List -->
  <div>
    {#each experiences as experience, index}
      <article class="border-t border-gray-300">
        <!-- Company + Role -->
        <div class="px-5 py-6 sm:px-7 sm:py-7">
          <!-- Company -->
          <div class="flex items-center gap-3.5 sm:gap-5">
            <!-- Company Logo -->
            <div
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-xs font-semibold text-gray-500 sm:h-10 sm:w-10"
            >
              {#if experience.logo}
                <img
                  src={experience.logo}
                  alt={experience.company}
                  width="40"
                  height="40"
                  decoding="async"
                  class="max-h-9 max-w-9 rounded-xl object-contain mix-blend-multiply sm:max-h-10 sm:max-w-10"
                />
              {:else}
                {experience.company.slice(0, 2).toUpperCase()}
              {/if}
            </div>
            <!-- Company Name -->
            <h3 class="text-lg font-semibold tracking-tight text-black sm:text-xl">
              {experience.company}
            </h3>
          </div>

          <!-- Role Timeline -->
          <div class="mt-3 flex sm:mt-4">
            <!-- Timeline Icon + Line -->
            <div class="relative flex w-6 shrink-0 justify-center sm:w-10">
              <!-- Vertical Line -->
              {#if index < experiences.length - 1}
                <div
                  class="absolute left-1/2 top-10 -bottom-6 w-px -translate-x-1/2 bg-gray-200 sm:-bottom-7"
                ></div>
              {/if}
            </div>

            <!-- Role Content -->
            <div class="min-w-0 flex-1 pl-3 sm:pl-5">
              <!-- Clickable Role -->
              <button
                type="button"
                class="flex w-full items-center gap-3 text-left"
                onclick={() => toggleExperience(index)}
                aria-expanded={activeIndex === index}
              >
                <span class="text-base font-medium text-black sm:text-lg">
                  {experience.role}
                </span>

                <Icon
                  icon="lucide:chevron-down"
                  width={21}
                  height={21}
                  class={`ml-auto shrink-0 text-gray-500 transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <!-- Metadata -->
              <div
                class="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-gray-500 sm:mt-2 sm:gap-x-3 sm:text-base"
              >
                <span>
                  {experience.type}
                </span>

                <span class="text-gray-300"> | </span>

                <span>
                  {experience.period}
                </span>
              </div>

              <!-- TECH STACK -->
              <div class="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                {#each experience.tags as tag}
                  <span
                    class="inline-flex items-center rounded-xl border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-xs text-gray-600 sm:px-3 sm:py-1.5 sm:text-sm"
                  >
                    {tag}
                  </span>
                {/each}
              </div>

              <!-- Description -->
              <div
                class="grid transition-[grid-template-rows] duration-500 ease-in-out"
                class:grid-rows-1={activeIndex === index}
                class:grid-rows-0={activeIndex !== index}
              >
                <div class="overflow-hidden">
                  <div class="pt-4 sm:pt-5">
                    <ul
                      class="max-w-2xl list-disc space-y-2.5 pl-4 text-sm leading-6 text-gray-600 marker:text-gray-400 sm:space-y-3 sm:pl-5 sm:text-base sm:leading-7"
                    >
                      {#each experience.description as point}
                        <li class="pl-1">{point}</li>
                      {/each}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>

<style>
  .grid-rows-0 {
    grid-template-rows: 0fr;
  }

  .grid-rows-1 {
    grid-template-rows: 1fr;
  }
</style>
