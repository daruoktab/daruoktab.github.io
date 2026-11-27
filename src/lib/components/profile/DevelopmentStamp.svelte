<script lang="ts">
  let {
    label = 'In Development',
    variant = 'dev',
  }: {
    label?: string;
    variant?: 'dev' | 'live';
  } = $props();
</script>

<span class={variant === 'live' ? 'stamp stamp-live' : 'stamp'}>{label}</span>

<style>
  .stamp {
    display: inline-block;
    transform: rotate(-8deg);
    border: 3px double currentColor;
    border-radius: 3px;
    padding: 0.35rem 0.6rem;
    background: #fffaf2f2;
    color: #9a3412;
    font-family: var(--font-mono, monospace);
    font-size: 0.625rem;
    font-weight: 800;
    line-height: 1.4;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .stamp-live {
    background: #ecfdf5f5;
    color: #047857;
  }
</style>
