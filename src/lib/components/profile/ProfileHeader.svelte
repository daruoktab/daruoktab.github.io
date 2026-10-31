<script lang="ts">
  import Icon from '@iconify/svelte';
  import ProfilePict from '../../assets/images/image1-1024.webp';
  import ProfilePictMedium from '../../assets/images/image1-512.webp';
  import ProfilePictSmall from '../../assets/images/image1-256.webp';
  import FullBodyPict from '../../assets/images/daru-fullbody.webp';
  import background from '../../assets/images/background.webp';
  import { profileData } from '$lib/data/profile';
  import ImageLightbox from './ImageLightbox.svelte';

  let isPhotoModalOpen = $state(false);
</script>

<section class="bg-white px-7 pb-7">
  <div class="relative -mx-7 h-70 overflow-hidden">
    <img
      src={background}
      alt=""
      width="735"
      height="414"
      fetchpriority="high"
      decoding="async"
      class="absolute inset-0 z-0 h-full w-full object-cover object-[center_85%]"
    />
  </div>

  <!-- PROFILE CONTENT -->
  <div class="relative">
    <!-- OPEN TO WORK THOUGHT BUBBLE (COMMENTED OUT)
    <div
      class="animate-bounce-slow absolute -top-20 left-20 z-50 drop-shadow-md sm:-top-22 sm:left-22"
    >
      <div
        data-testid="thought-bubble"
        class="max-w-[calc(100vw-10rem)] rounded-2xl rounded-bl-md border border-gray-200 bg-white px-3.5 py-2 text-xs font-medium whitespace-normal text-gray-800 shadow-sm sm:max-w-none sm:whitespace-nowrap"
      >
        Hire me bang 🙏
      </div>
      <span
        data-testid="thought-dot-lg"
        class="absolute top-full left-3 mt-1 h-3 w-3 rounded-full border border-gray-200 bg-white"
      ></span>
      <span
        data-testid="thought-dot-sm"
        class="absolute top-full left-0.5 mt-4.5 h-1.5 w-1.5 rounded-full border border-gray-200 bg-white"
      ></span>
    </div>
    -->

    <!-- PROFILE PHOTO -->
    <div class="absolute -top-16 left-0 z-40">
      <!-- PHOTO -->
      <button
        type="button"
        onclick={() => (isPhotoModalOpen = true)}
        aria-label="View full-body photo of {profileData.name}"
        class="h-32 w-32 cursor-zoom-in overflow-hidden rounded-3xl border-6 border-white bg-gray-200 block p-0"
      >
        <img
          src={ProfilePict}
          alt={profileData.name}
          srcset={`${ProfilePictSmall} 256w, ${ProfilePictMedium} 512w, ${ProfilePict} 1024w`}
          sizes="128px"
          width="128"
          height="128"
          loading="eager"
          decoding="async"
          class="h-full w-full object-cover"
        />
      </button>
    </div>

    <!-- DOWNLOAD CV -->
    <div class="flex justify-end pt-5">
      <a
        href={profileData.cvUrl}
        target="_blank"
        download
        aria-label="Download CV"
        title="Download CV"
        class="z-40 flex items-center gap-2 text-sm text-gray-500 transition hover:text-black"
      >
        <Icon icon="lucide:download" width={20} height={20} />
      </a>
    </div>

    <!-- PROFILE DETAILS -->
    <div class="mt-10">
      <!-- NAME -->
      <div>
        <h1 class="text-3xl font-semibold tracking-tight text-black">{profileData.name}</h1>

        <p class="text-base text-gray-500">{profileData.handle}</p>
      </div>

      <!-- BIO -->
      <p class="mt-6 text-justify text-[17px] leading-tight text-gray-800">
        {profileData.bio}
      </p>

      <!-- METADATA -->
      <div class="mt-6 flex flex-col gap-3.5 text-sm text-gray-500">
        <!-- INFO ITEMS -->
        <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
          <!-- ROLE -->
          <div class="flex items-center gap-2">
            <Icon icon="lucide:briefcase" width={18} height={18} />

            <span>{profileData.role}</span>
          </div>

          <!-- LOCATION -->
          <div class="flex items-center gap-2">
            <Icon icon="lucide:map-pin" width={18} height={18} />

            <span>{profileData.location}</span>
          </div>
        </div>

        <!-- SOCIAL MEDIA -->
        <div class="flex items-center gap-4 pt-0.5">
          <!-- LINKEDIN -->
          <a
            href={profileData.linkedin}
            aria-label="{profileData.name} on LinkedIn"
            target="_blank"
            rel="noreferrer"
            class="flex items-center gap-2 transition hover:text-black"
          >
            <Icon icon="simple-icons:linkedin" width={18} height={18} />
          </a>

          <!-- GITHUB -->
          <a
            href={profileData.github}
            aria-label="{profileData.name} on GitHub"
            target="_blank"
            rel="noreferrer"
            class="flex items-center gap-2 transition hover:text-black"
          >
            <Icon icon="simple-icons:github" width={18} height={18} />
          </a>

          <!-- INSTAGRAM -->
          <a
            href={profileData.instagram}
            aria-label="{profileData.name} on Instagram"
            target="_blank"
            rel="noreferrer"
            class="flex items-center gap-2 transition hover:text-black"
          >
            <Icon icon="simple-icons:instagram" width={18} height={18} />
          </a>

          <!-- EMAIL -->
          <a
            href={`mailto:${profileData.email}`}
            aria-label="Email {profileData.name}"
            class="flex items-center gap-2 transition hover:text-black"
          >
            <Icon icon="lucide:mail" width={18} height={18} />
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<ImageLightbox
  src={FullBodyPict}
  alt="{profileData.name} full-body portrait"
  title={profileData.name}
  subtitle="{profileData.role} · FIDE Candidate Master (CM)"
  bind:isOpen={isPhotoModalOpen}
/>

<!--
<style>
  .animate-bounce-slow {
    animation: float 3s ease-in-out infinite;
  }
  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-3px);
    }
  }
</style>
-->
