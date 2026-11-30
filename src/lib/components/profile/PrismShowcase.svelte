<script lang="ts">
  import Icon from '@iconify/svelte';

  type TabId = 'context' | 'heads' | 'benchmarks';
  let activeTab = $state<TabId>('context');

  // Interactive Context Window & MEP Calculator state
  let nEncK = $state(24); // in K tokens (1..32)
  let nDec = $state(4000); // decoder tokens (256..8192)
  let mepR = $state<1 | 2 | 4 | 8 | 16>(4);

  const mepOptions = [1, 2, 4, 8, 16] as const;

  const nEnc = $derived(nEncK * 1000);
  const compressedEnc = $derived(Math.ceil(nEnc / mepR));
  const swaSelf = $derived(Math.min(nDec, 1024));
  const swaCols = $derived(swaSelf + compressedEnc);
  const globalCols = $derived(nDec + compressedEnc);

  // Calibrated from Prism-T5Gemma2-4B memory report (34L, 4 KV heads, d_head=256):
  // FP16 Cross-KV = 142.61 MB / 1,024 tokens; INTRA INT8 k_bar (r=1) = 2.62 MB / 1,024 tokens
  const fp16CrossMb = $derived((nEnc / 1024) * 142.61);
  const intraMepMb = $derived(((nEnc / 1024) * 2.62) / mepR);
  const compressionRatio = $derived(fp16CrossMb / Math.max(intraMepMb, 1e-6));

  const swaSelfPct = $derived(Math.max(8, Math.round((swaSelf / Math.max(swaCols, 1)) * 100)));
  const swaCrossPct = $derived(100 - swaSelfPct);
  const globSelfPct = $derived(Math.max(8, Math.round((nDec / Math.max(globalCols, 1)) * 100)));
  const globCrossPct = $derived(100 - globSelfPct);

  // Interactive Dual-Head Example toggle
  let headMode = $state<'funnel' | 'judge'>('funnel');

  const keyMetrics = [
    {
      value: '870.4×',
      label: 'Cross-Memory Compression',
      detail: '142.61 MB → 0.16 MB / 1K tok',
    },
    {
      value: '4.89 GB',
      label: '4-Bit NF4 Footprint',
      detail: 'Runs locally on 6 GB GPU',
    },
    {
      value: '0.0013',
      label: 'Attn Subspace Cosine',
      detail: '1,327 orthogonal tensors',
    },
    {
      value: '100%',
      label: '2-Hop & ID TyDiQA',
      detail: '0 online encoder re-encodes',
    },
  ];

  const benchmarkRows = [
    { metric: 'Weight Size on Disk', bf16: '15.05 GB', nf4: '4.89 GB (3.08× smaller)' },
    { metric: 'VRAM (Load / Peak)', bf16: '~15.05 GB', nf4: '4.90 GB / 5.02 GB' },
    {
      metric: 'KaLM Rerank (r = 2, 4, 8, 16)',
      bf16: '100% (r=4 mrg +0.440)',
      nf4: '100% (r=4 mrg +0.425)',
    },
    { metric: 'Bongard choice (6 Tasks)', bf16: '6/6 (100%)', nf4: '6/6 (100%)' },
    { metric: 'Bongard noul (True / False / Null)', bf16: '3/3 (100%)', nf4: '3/3 (100%)' },
    { metric: 'Bongard score (0–4 Rubric)', bf16: '2.82 vs 0.31', nf4: '2.76 vs 0.29' },
    {
      metric: 'Bongard judge_many (1 Pass → 3 Qs)',
      bf16: '100% (210.2 ms)',
      nf4: '100% (310.9 ms)',
    },
    { metric: 'Unified 2-Hop Pipeline', bf16: '3/3 (0.89–0.93 conf)', nf4: '3/3 (0.92–0.93 conf)' },
    { metric: 'Indonesian TyDiQA (Local RTX 3060)', bf16: '—', nf4: '15/15 (100% KaLM + Bongard)' },
  ];
</script>

<div class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <p class="font-mono text-xs uppercase tracking-wider text-gray-400">
        Interactive Architecture Lab
      </p>
      <h2 class="mt-1 text-lg font-medium tracking-tight text-black">
        Prism-T5Gemma2-4B Telemetry &amp; Token-Flow Explorer
      </h2>
    </div>
    <span
      class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
      Non-Autoregressive · 0 Decode Loops
    </span>
  </div>

  <!-- KEY METRICS STRIP -->
  <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {#each keyMetrics as item}
      <div class="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
        <p class="font-mono text-xl font-semibold tracking-tight text-black sm:text-2xl">
          {item.value}
        </p>
        <p class="mt-1 text-xs font-medium text-gray-800">{item.label}</p>
        <p class="mt-0.5 font-mono text-[11px] text-gray-500">{item.detail}</p>
      </div>
    {/each}
  </div>

  <!-- TAB SWITCHER -->
  <div
    class="mt-6 flex flex-wrap gap-2 border-b border-gray-200 pb-4"
    role="tablist"
    aria-label="Prism-T5Gemma2-4B Interactive Explorer"
  >
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'context'}
      onclick={() => (activeTab = 'context')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'context'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:sliders-horizontal" width={14} height={14} />
      Context Window &amp; MEP
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'heads'}
      onclick={() => (activeTab = 'heads')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'heads'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:git-branch" width={14} height={14} />
      Dual Non-AR Heads
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'benchmarks'}
      onclick={() => (activeTab = 'benchmarks')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'benchmarks'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:bar-chart-3" width={14} height={14} />
      BF16 vs. 4-Bit NF4
    </button>
  </div>

  <!-- TAB 1: CONTEXT WINDOW & MEP CALCULATOR -->
  {#if activeTab === 'context'}
    <div class="mt-5 space-y-5 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <!-- Encoder Length -->
        <label class="block">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700">Encoder N_enc</span>
            <span class="font-mono font-semibold text-black">{nEnc.toLocaleString()} tok</span>
          </div>
          <input
            type="range"
            min="1"
            max="32"
            step="1"
            bind:value={nEncK}
            class="mt-2 w-full accent-black"
          />
          <p class="mt-1 font-mono text-[10px] text-gray-500">
            RoPE: 0 .. {(nEnc - 1).toLocaleString()} (Independent)
          </p>
        </label>

        <!-- Decoder Length -->
        <label class="block">
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700">Decoder N_dec</span>
            <span class="font-mono font-semibold text-black">{nDec.toLocaleString()} tok</span>
          </div>
          <input
            type="range"
            min="256"
            max="8192"
            step="256"
            bind:value={nDec}
            class="mt-2 w-full accent-black"
          />
          <p class="mt-1 font-mono text-[10px] text-gray-500">
            RoPE resets: 0 .. {(nDec - 1).toLocaleString()}
          </p>
        </label>

        <!-- MEP Stride -->
        <div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-medium text-gray-700">Lychee MEP Stride (r)</span>
            <span class="font-mono font-semibold text-black">r = {mepR}</span>
          </div>
          <div class="mt-2 grid grid-cols-5 gap-1">
            {#each mepOptions as rVal}
              <button
                type="button"
                onclick={() => (mepR = rVal)}
                class={`rounded-md py-1 font-mono text-xs transition ${
                  mepR === rVal
                    ? 'bg-black font-semibold text-white'
                    : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400'
                }`}
              >
                {rVal}×
              </button>
            {/each}
          </div>
          <p class="mt-1 font-mono text-[10px] text-gray-500">
            Cross K_cross: {compressedEnc.toLocaleString()} tok (No RoPE)
          </p>
        </div>
      </div>

      <!-- LIVE MERGED ATTENTION BARS -->
      <div class="space-y-3 rounded-lg border border-gray-200 bg-white p-4">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-medium text-gray-800">
              5× SWA Decoder Layer <span class="text-gray-400"
                >(window = 1,024 clips K_self only)</span
              >
            </span>
            <span class="font-mono font-semibold text-black">
              {swaSelf.toLocaleString()} + {compressedEnc.toLocaleString()} = {swaCols.toLocaleString()}
              KV cols
            </span>
          </div>
          <div
            class="mt-1.5 flex h-6 w-full overflow-hidden rounded-md border border-gray-200 font-mono text-[10px]"
          >
            <div
              class="flex min-w-0 items-center justify-center overflow-hidden bg-indigo-100 px-1.5 text-indigo-900 transition-all duration-200"
              style={`width: ${swaSelfPct}%`}
              title={`K_self (${swaSelf})`}
            >
              <span class="truncate whitespace-nowrap">K_self ({swaSelf})</span>
            </div>
            <div
              class="flex min-w-0 items-center justify-center overflow-hidden bg-amber-100 px-1.5 text-amber-900 transition-all duration-200"
              style={`width: ${swaCrossPct}%`}
              title={`Full K_cross (${compressedEnc.toLocaleString()})`}
            >
              <span class="truncate whitespace-nowrap"
                >Full K_cross ({compressedEnc.toLocaleString()})</span
              >
            </div>
          </div>
        </div>

        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-medium text-gray-800">
              1× Global Decoder Layer <span class="text-gray-400">(every 6th layer)</span>
            </span>
            <span class="font-mono font-semibold text-black">
              {nDec.toLocaleString()} + {compressedEnc.toLocaleString()} = {globalCols.toLocaleString()}
              KV cols
            </span>
          </div>
          <div
            class="mt-1.5 flex h-6 w-full overflow-hidden rounded-md border border-gray-200 font-mono text-[10px]"
          >
            <div
              class="flex min-w-0 items-center justify-center overflow-hidden bg-indigo-200 px-1.5 text-indigo-950 transition-all duration-200"
              style={`width: ${globSelfPct}%`}
              title={`K_self (${nDec.toLocaleString()})`}
            >
              <span class="truncate whitespace-nowrap">K_self ({nDec.toLocaleString()})</span>
            </div>
            <div
              class="flex min-w-0 items-center justify-center overflow-hidden bg-amber-100 px-1.5 text-amber-900 transition-all duration-200"
              style={`width: ${globCrossPct}%`}
              title={`Full K_cross (${compressedEnc.toLocaleString()})`}
            >
              <span class="truncate whitespace-nowrap"
                >Full K_cross ({compressedEnc.toLocaleString()})</span
              >
            </div>
          </div>
        </div>

        <!-- MEMORY FOOTPRINT COMPARISON -->
        <div class="grid grid-cols-1 gap-2 border-t border-gray-100 pt-3 sm:grid-cols-3">
          <div class="rounded-lg bg-gray-50 px-3 py-2">
            <p class="text-[11px] text-gray-500">Standard FP16 Cross-KV (34L)</p>
            <p class="font-mono text-sm font-semibold text-gray-700">
              {fp16CrossMb.toFixed(1)} MB
            </p>
          </div>
          <div class="rounded-lg bg-emerald-50 px-3 py-2">
            <p class="text-[11px] text-emerald-700">INTRA INT8 k_bar + MEP (r={mepR})</p>
            <p class="font-mono text-sm font-semibold text-emerald-900">
              {intraMepMb.toFixed(2)} MB
            </p>
          </div>
          <div class="rounded-lg bg-black px-3 py-2 text-white">
            <p class="text-[11px] text-gray-300">Effective Cross Compression</p>
            <p class="font-mono text-sm font-semibold">{compressionRatio.toFixed(1)}×</p>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: DUAL NON-AR HEADS REAL EXAMPLE -->
  {:else if activeTab === 'heads'}
    <div class="mt-5 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="font-mono text-xs text-gray-500">
          Shared Cached Evidence: [invoice_orion.png] + "Project Orion launched 2026-03-14 by Team
          Alpha"
        </p>
        <div class="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
          <button
            type="button"
            onclick={() => (headMode = 'funnel')}
            class={`rounded-md px-3 py-1 text-xs font-medium transition ${
              headMode === 'funnel' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            3A · KaLM Funnel
          </button>
          <button
            type="button"
            onclick={() => (headMode = 'judge')}
            class={`rounded-md px-3 py-1 text-xs font-medium transition ${
              headMode === 'judge' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            3B · Bongard Judge
          </button>
        </div>
      </div>

      {#if headMode === 'funnel'}
        <div class="mt-4 space-y-3 rounded-lg border border-gray-200 bg-white p-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-gray-800">
              Pointwise Reranking (Tied lm_head → 2-Way Softmax P(yes | no))
            </span>
            <span class="font-mono text-[11px] text-emerald-700">1 Query × N Cached Chunks</span>
          </div>
          <p class="rounded-md bg-gray-50 px-3 py-2 font-mono text-xs text-gray-600">
            Prompt (24 tok): "Query: When did Project Orion launch? Does Doc match?"
          </p>
          <div class="space-y-2.5 pt-1">
            <div>
              <div class="flex justify-between text-xs">
                <span class="font-medium text-gray-800">Doc 1 (Project Orion launch memo)</span>
                <span class="font-mono font-semibold text-emerald-700"
                  >P(yes) = 0.964 · Rank #1</span
                >
              </div>
              <div class="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div class="h-full rounded-full bg-emerald-500" style="width: 96.4%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs">
                <span class="text-gray-600">Doc 2 (Team Alpha leadership roster)</span>
                <span class="font-mono text-gray-500">P(yes) = 0.412 · Hop-2 Bridge</span>
              </div>
              <div class="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div class="h-full rounded-full bg-gray-400" style="width: 41.2%"></div>
              </div>
            </div>
            <div>
              <div class="flex justify-between text-xs">
                <span class="text-gray-500">Doc 57 (Unrelated Q1 office inventory)</span>
                <span class="font-mono text-gray-400">P(yes) = 0.036 · Filtered</span>
              </div>
              <div class="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div class="h-full rounded-full bg-gray-300" style="width: 3.6%"></div>
              </div>
            </div>
          </div>
        </div>
      {:else}
        <div class="mt-4 space-y-3 rounded-lg border border-gray-200 bg-white p-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-gray-800">
              Listwise Bilinear JudgmentHead (wᵀhᵢ + (W_c hᵢ)ᵀ(W_g g) / √256)
            </span>
            <span class="font-mono text-[11px] text-violet-700"
              >1 State × K Options · 0 Re-Encode</span
            >
          </div>
          <p class="rounded-md bg-gray-50 px-3 py-2 font-mono text-xs text-gray-600">
            Strip (36 tok): [2026-03-14 &lt;cand&gt; | 2025-11-01 &lt;cand&gt; | Null &lt;cand&gt; |
            &lt;decision_end&gt;]
          </p>
          <div class="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            <div class="rounded-lg border border-violet-200 bg-violet-50/60 p-3">
              <p class="font-mono text-[11px] font-semibold text-violet-800">choice (2..255)</p>
              <p class="mt-1 text-sm font-semibold text-black">"2026-03-14"</p>
              <p class="font-mono text-xs text-violet-700">Calibrated p = 94.2%</p>
            </div>
            <div class="rounded-lg border border-amber-200 bg-amber-50/60 p-3">
              <p class="font-mono text-[11px] font-semibold text-amber-800">noul (Guardrail)</p>
              <p class="mt-1 text-sm font-semibold text-black">True (Verified)</p>
              <p class="font-mono text-xs text-amber-700">Calibrated p = 88.2%</p>
            </div>
            <div class="rounded-lg border border-rose-200 bg-rose-50/60 p-3">
              <p class="font-mono text-[11px] font-semibold text-rose-800">score (0..4 Rubric)</p>
              <p class="mt-1 text-sm font-semibold text-black">E[score] = 3.4 / 4.0</p>
              <p class="font-mono text-xs text-rose-700">Off-topic: 0.34 / 4.0</p>
            </div>
          </div>
        </div>
      {/if}
    </div>

    <!-- TAB 3: BENCHMARK COMPARISON TABLE -->
  {:else}
    <div class="mt-5 overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table class="w-full text-left text-xs">
        <thead class="border-b border-gray-200 bg-gray-50 text-gray-500">
          <tr>
            <th class="px-4 py-3 font-medium">Evaluation Suite / Metric</th>
            <th class="px-4 py-3 font-mono font-medium">BF16 (weights/bf16)</th>
            <th class="px-4 py-3 font-mono font-medium text-black">4-Bit NF4 (weights/nf4)</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          {#each benchmarkRows as row}
            <tr class="hover:bg-gray-50/70">
              <td class="px-4 py-2.5 font-medium text-gray-800">{row.metric}</td>
              <td class="px-4 py-2.5 font-mono text-gray-600">{row.bf16}</td>
              <td class="px-4 py-2.5 font-mono font-medium text-black">{row.nf4}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>
