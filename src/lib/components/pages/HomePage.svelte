<script lang="ts">
  import About from '../profile/About.svelte';
  import Experience from '../profile/Experience.svelte';
  import Education from '../profile/Education.svelte';
  import Stack from '../profile/Stack.svelte';
  import Achievements from '../profile/Achievements.svelte';
  import Publications from '../profile/Publications.svelte';

  const separatorStyle =
    'background: repeating-linear-gradient(-45deg, #fff 0px, #fff 9px, #e5e7eb 9px, #e5e7eb 10px);';
</script>

<About />

<div class="h-10 border-y border-gray-200" style={separatorStyle}></div>

<Experience />

<div class="h-10 border-y border-gray-200" style={separatorStyle}></div>

<Education />

<div class="h-10 border-y border-gray-200" style={separatorStyle}></div>

<Stack />

<div class="h-10 border-y border-gray-200" style={separatorStyle}></div>

<Achievements />

<div class="h-10 border-y border-gray-200" style={separatorStyle}></div>

<Publications />
