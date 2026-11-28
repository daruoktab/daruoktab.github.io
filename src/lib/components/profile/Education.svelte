<script lang="ts">
  import { education } from '$lib/data/education';
</script>

<section class="bg-white">
  <div class="border-gray-300 px-5 py-5 sm:px-7">
    <h2 class="font-hand text-3xl leading-none text-black">
      Education
      <sup class="align-top font-hand text-sm text-gray-400">({education.length})</sup>
    </h2>
  </div>

  <div>
    {#each education as item (item.institution)}
      <article class="border-t border-gray-300 px-5 py-6 sm:px-7 sm:py-7">
        <div class="flex items-start gap-3.5 sm:gap-5">
          <div
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-xs font-semibold text-gray-600 sm:h-10 sm:w-10"
          >
            {#if item.logo}
              <img
                src={item.logo}
                alt={item.institution}
                width="40"
                height="40"
                decoding="async"
                class="max-h-9 max-w-9 rounded-xl object-contain mix-blend-multiply sm:max-h-10 sm:max-w-10"
              />
            {:else}
              UGM
            {/if}
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="text-lg font-semibold tracking-tight text-black sm:text-xl">
              {item.institution}
            </h3>
            <p class="mt-1.5 text-base font-medium text-black sm:mt-2 sm:text-lg">{item.degree}</p>
            <div
              class="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-gray-500 sm:mt-2 sm:gap-x-3 sm:text-base"
            >
              {#if item.location}
                <span>{item.location}</span>
                <span class="text-gray-300">|</span>
              {/if}
              <span>{item.period}</span>
              {#if item.gpa}
                <span class="text-gray-300">|</span>
                <span>{item.gpa}</span>
              {/if}
            </div>
            {#if item.highlights && item.highlights.length > 0}
              <ul
                class="mt-3 space-y-1.5 list-disc pl-4 text-sm leading-relaxed text-gray-600 marker:text-gray-400 sm:mt-3.5"
              >
                {#each item.highlights as highlight}
                  <li>{highlight}</li>
                {/each}
              </ul>
            {/if}
          </div>
        </div>
      </article>
    {/each}
  </div>
</section>
