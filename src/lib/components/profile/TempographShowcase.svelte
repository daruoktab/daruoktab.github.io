<script lang="ts">
  import Icon from '@iconify/svelte';

  type TabId = 'bitemporal' | 'maintenance' | 'retrieval';
  type MaintenanceStep = 'raw' | 'dedup' | 'louvain';
  type RelationVerdict = 'contradictory' | 'duplicate' | 'compatible';
  type RetrievalMode = 'hybrid' | 'agentic' | 'vanilla';
  type EvalQueryId = 'multihop' | 'temporal' | 'factual';

  let activeTab = $state<TabId>('bitemporal');

  // Tab 1: Bi-Temporal Time-Travel & Contradiction Gate state
  const timelineStops = [
    { date: '2024-01-05', label: 'Jan 05 · Offer' },
    { date: '2024-01-08', label: 'Jan 08 · Kickoff' },
    { date: '2024-01-14', label: 'Jan 14 · Research' },
    { date: '2024-01-22', label: 'Jan 22 · Crunch' },
    { date: '2024-02-03', label: 'Feb 03 · Launch' },
    { date: '2024-02-15', label: 'Feb 15 · Post-Launch' },
  ] as const;

  let stopIndex = $state(4); // Default: 2024-02-03 (shows F4 invalidated by F6)
  const asOfDate = $derived(timelineStops[stopIndex].date);

  type TemporalFact = {
    id: string;
    validAt: string;
    invalidAt: string | null;
    src: string;
    category: string;
    text: string;
  };

  const threadFacts: TemporalFact[] = [
    {
      id: 'F1',
      validAt: '2024-01-05',
      invalidAt: null,
      src: 'event E4',
      category: 'event',
      text: 'Menerima email tawaran kolaborasi dari brand kopi lokal untuk konten promosi.',
    },
    {
      id: 'F2',
      validAt: '2024-01-08',
      invalidAt: null,
      src: 'session 6 · turn 0',
      category: 'event',
      text: 'Hari ini adalah jadwal meeting pertama dengan Kopi Senja Pagi.',
    },
    {
      id: 'F3',
      validAt: '2024-01-09',
      invalidAt: null,
      src: 'session 7 · turn 3',
      category: 'preference',
      text: "Dewi lebih suka ide campaign 'A Day with Kopi Senja Pagi'.",
    },
    {
      id: 'F4',
      validAt: '2024-01-14',
      invalidAt: '2024-02-03',
      src: 'session 12 · turn 7',
      category: 'plan',
      text: 'Proyek Kopi Senja Pagi masih di tahap riset influencer.',
    },
    {
      id: 'F5',
      validAt: '2024-01-22',
      invalidAt: null,
      src: 'session 17 · turn 5',
      category: 'opinion',
      text: 'Timeline-nya kayaknya bakal mepet sama campaign Kopi Senja Pagi.',
    },
    {
      id: 'F6',
      validAt: '2024-02-03',
      invalidAt: null,
      src: 'event E33',
      category: 'event',
      text: 'Menghadiri acara launching produk dari brand kopi kolaborasi E7, melihat hasil karyanya dipublikasikan.',
    },
  ];

  function factStatus(fact: TemporalFact, cursor: string): 'future' | 'active' | 'invalidated' {
    if (fact.validAt > cursor) return 'future';
    if (fact.invalidAt && fact.invalidAt <= cursor) return 'invalidated';
    return 'active';
  }

  const activeCount = $derived(
    threadFacts.filter((f) => factStatus(f, asOfDate) === 'active').length,
  );
  const invalidatedCount = $derived(
    threadFacts.filter((f) => factStatus(f, asOfDate) === 'invalidated').length,
  );

  // Interactive Contradiction Gate state
  let gateCosine = $state(0.76);
  let gateVerdict = $state<RelationVerdict>('contradictory');
  const gateTriggered = $derived(gateCosine >= 0.35);

  // Tab 2: Entity Dedup & Louvain Communities state
  let maintenanceStep = $state<MaintenanceStep>('dedup');

  const rawMentions = [
    { name: 'Dewi', mentions: 200, type: 'person', aliasOf: 'Dewi Lestari' },
    { name: 'Dewi Lestari', mentions: 61, type: 'person', aliasOf: null },
    { name: 'Rizky', mentions: 40, type: 'person', aliasOf: 'Rizky Firmansyah' },
    { name: 'Rizky Firmansyah', mentions: 20, type: 'person', aliasOf: null },
    { name: 'agensi', mentions: 45, type: 'organization', aliasOf: 'agensi kecil' },
    { name: 'agensi kecil', mentions: 12, type: 'organization', aliasOf: null },
    { name: 'Bapak', mentions: 6, type: 'person', aliasOf: 'Bapak Suryo Santoso' },
    { name: 'Bapak Suryo Santoso', mentions: 21, type: 'person', aliasOf: null },
    { name: 'Kopi Senja Pagi', mentions: 30, type: 'brand', aliasOf: null },
    { name: 'Sudut Tenang', mentions: 14, type: 'place', aliasOf: null },
    { name: 'Bandung', mentions: 13, type: 'place', aliasOf: null },
    { name: 'apartemen', mentions: 16, type: 'goal', aliasOf: null },
  ];

  const dedupMerges = [
    {
      raw: 'Dewi (200×)',
      canonical: 'Dewi Lestari (261×)',
      score: '100% partial',
      tier: 'Auto-Merge (>=85%)',
      tone: 'emerald' as const,
      detail:
        'Exact first-name token containment; merged immediately via rapidfuzz without LLM call.',
    },
    {
      raw: 'Rizky (40×)',
      canonical: 'Rizky Firmansyah (60×)',
      score: '100% partial',
      tier: 'Auto-Merge (>=85%)',
      tone: 'emerald' as const,
      detail:
        'Longest specific canonical name retained; all fact_involves edges redirected cleanly.',
    },
    {
      raw: 'agensi (45×)',
      canonical: 'agensi kecil (57×)',
      score: '72% token_sort',
      tier: 'LLM Check (60-84%)',
      tone: 'amber' as const,
      detail: 'Mid-band score triggers LLM contextual disambiguation against shared episode facts.',
    },
    {
      raw: 'Bapak (6×)',
      canonical: 'Bapak Suryo Santoso (27×)',
      score: '64% + entropy',
      tier: 'LLM Check (60-84%)',
      tone: 'amber' as const,
      detail:
        'Passes Shannon character-entropy guard and resolves to Aisha’s father in family episodes.',
    },
  ];

  const louvainCommunities = [
    {
      name: 'Agency & Creative Campaigns',
      members: [
        'Dewi Lestari',
        'agensi kecil',
        'Kopi Senja Pagi',
        'brand fashion',
        'Cerita di Balik Cangkir',
      ],
      relation: 'community:agency -> has_member -> entity',
      summary:
        'Aisha dan partner-nya Dewi Lestari mengelola agensi konten kecil di Bandung, menangani kampanye brand fashion lokal dan kolaborasi Kopi Senja Pagi mulai dari pitching hingga peluncuran.',
    },
    {
      name: 'Personal Circle & Long-Term Goals',
      members: ['Rizky Firmansyah', 'Bapak Suryo Santoso', 'apartemen'],
      relation: 'community:personal -> has_member -> entity',
      summary:
        'Rizky Firmansyah berperan sebagai sounding board kreatif saat Aisha mengalami creative block, sementara Bapak Suryo Santoso mendukung target menabung apartemen dan kemandirian agensi.',
    },
    {
      name: 'Bandung Lifestyle & Creative Recharge',
      members: ['Bandung', 'Sudut Tenang', 'Lembang', 'Dago'],
      relation: 'community:lifestyle -> has_member -> entity',
      summary:
        'Eksplorasi kafe lokal (Sudut Tenang), fotografi landscape di Dago, dan rencana liburan hemat di Lembang menjadi sumber inspirasi visual sekaligus pemulihan burnout kerja.',
    },
  ];

  // Tab 3: Agentic / Vanilla / Hybrid Retrieval Explorer state
  let selectedQueryId = $state<EvalQueryId>('multihop');
  let retrievalMode = $state<RetrievalMode>('hybrid');

  const evalQueries: Record<
    EvalQueryId,
    {
      id: string;
      chip: string;
      queryType: string;
      difficulty: string;
      query: string;
      entities: string[];
      temporalPredicate: string;
      graphFacts: {
        fact: string;
        validAt: string;
        source: string;
        rrf: string;
        widthPct: number;
      }[];
      vanillaPassages: { session: string; snippet: string; cosine: string; widthPct: number }[];
      expectedAnswer: string;
      modeNotes: Record<RetrievalMode, string>;
    }
  > = {
    multihop: {
      id: 'q009',
      chip: 'Multi-Hop · Cross-Session',
      queryType: 'CAUSAL · requires_multi_hop = true',
      difficulty: 'Medium · Sessions 8 & 9',
      query:
        'Bagaimana saran spesifik dari Rizky Firmansyah di Session 9 membantu Aisha dan Dewi mengatasi creative block yang mereka alami di Session 8 terkait proyek fashion?',
      entities: ['Rizky Firmansyah', 'Aisha', 'Dewi Lestari'],
      temporalPredicate: 'valid_at <= 2024-01-15 AND invalid_at IS NONE',
      graphFacts: [
        {
          fact: 'Aisha mengalami creative block untuk proyek visual brand fashion lokal karena terjebak antara konsep "aman" dan "edgy".',
          validAt: '2024-01-10',
          source: 'Session 8 · event E9',
          rrf: '0.94',
          widthPct: 94,
        },
        {
          fact: 'Rizky Firmansyah menyarankan fokus pada tiga kata kunci esensial ("Berani", "Urban", "Akar") sebelum menentukan visual.',
          validAt: '2024-01-11',
          source: 'Session 9 · event E10',
          rrf: '0.91',
          widthPct: 91,
        },
        {
          fact: 'Pendekatan tiga kata kunci tersebut memecah kebuntuan Aisha dan menghasilkan konsep visual yang kuat dan otentik.',
          validAt: '2024-01-11',
          source: 'Session 9 · turn 6',
          rrf: '0.84',
          widthPct: 84,
        },
      ],
      vanillaPassages: [
        {
          session: 'Session 9 (2024-01-11)',
          snippet:
            'Telepon dengan Rizky membantu memecah kebuntuan proyek fashion lewat framing tiga kata kunci koleksi ("Berani", "Urban", "Akar")...',
          cosine: '0.83',
          widthPct: 83,
        },
        {
          session: 'Session 8 (2024-01-10)',
          snippet:
            'Aisha curhat soal creative block mencari keseimbangan antara konsep visual yang aman dan edgy untuk brand fashion...',
          cosine: '0.79',
          widthPct: 79,
        },
      ],
      expectedAnswer:
        'Di Session 8, Aisha terjebak antara konsep visual "aman" dan "edgy". Di Session 9, Rizky Firmansyah menyarankan agar mereka berhenti memikirkan visual terlebih dahulu dan merumuskan tiga kata kunci esensial koleksi ("Berani", "Urban", "Akar"), yang akhirnya memecah creative block mereka.',
      modeNotes: {
        hybrid:
          'Parallel asyncio.gather fuses 3 multi-hop graph facts (RRF + MMR) with top-5 verbatim passages — capturing both causal link E9->E10 and exact dialogue phrasing.',
        agentic:
          'Iterative RetrievalAgent expands entity neighbors (Rizky Firmansyah -> Dewi Lestari) across Sessions 8–9 and stops once LLM sufficiency check passes.',
        vanilla:
          'Single-branch cosine search on session_passage ranks Session 9 high, but risks missing indirect causal hops when entities are aliased across distant sessions.',
      },
    },
    temporal: {
      id: 'q041',
      chip: 'Temporal Reasoning',
      queryType: 'TEMPORAL · valid_at ordered',
      difficulty: 'Hard · Sessions 1, 5, 34+',
      query:
        'Bagaimana keberhasilan proyek E21 dan seminar UMKM secara berurutan mempengaruhi motivasi Aisha untuk tujuan pribadinya membeli apartemen?',
      entities: ['Aisha', 'apartemen', 'seminar UMKM'],
      temporalPredicate: 'ORDER BY valid_at ASC · invalid_at IS NONE',
      graphFacts: [
        {
          fact: 'Aisha menabung untuk tujuan jangka panjang membeli apartemen kecil impiannya di Bandung.',
          validAt: '2024-01-01',
          source: 'Session 1 & 5',
          rrf: '0.89',
          widthPct: 89,
        },
        {
          fact: 'Setelah sukses menjadi pembicara seminar UMKM, Aisha mulai lebih serius mencari info properti dan mematangkan target finansial.',
          validAt: '2024-02-04',
          source: 'Session 34',
          rrf: '0.93',
          widthPct: 93,
        },
        {
          fact: 'Keberhasilan proyek video series E21 dan penerimaan proposal klien baru memvalidasi arah agensi sekaligus mempercepat rencana tabungan apartemen.',
          validAt: '2024-04-26',
          source: 'Session 98–99',
          rrf: '0.87',
          widthPct: 87,
        },
      ],
      vanillaPassages: [
        {
          session: 'Session 34 (2024-02-04)',
          snippet:
            'Kesuksesan seminar UMKM memberi dorongan kepercayaan diri bagi Aisha untuk mulai merencanakan langkah konkret membeli apartemen...',
          cosine: '0.77',
          widthPct: 77,
        },
        {
          session: 'Session 99 (2024-04-27)',
          snippet:
            'Kemenangan proposal klien baru menjadi suntikan motivasi bagi Aisha dan Dewi, termasuk rencana Aisha menabung apartemen...',
          cosine: '0.72',
          widthPct: 72,
        },
      ],
      expectedAnswer:
        'Awalnya membeli apartemen hanyalah target jangka panjang (Session 1 & 5). Setelah sukses mengisi seminar UMKM (Session 34), Aisha mulai aktif mencari info apartemen, lalu keberhasilan proyek E21 dan validasi arah agensi di akhir April semakin mempercepat motivasinya.',
      modeNotes: {
        hybrid:
          'Combines chronologically ordered bi-temporal <FACTS> across 4 months with raw emotional nuance from <EPISODE_PASSAGES>.',
        agentic:
          'Temporal fact ordering reconstructs the exact Jan -> Feb -> Apr causal progression without blending outdated early states.',
        vanilla:
          'Dense passage retrieval struggles to preserve chronological ordering across 100 sessions when multiple sessions mention "apartemen".',
      },
    },
    factual: {
      id: 'q002',
      chip: 'Factual Recall',
      queryType: 'FACTUAL · 1-hop entity anchor',
      difficulty: 'Easy · Session 2',
      query:
        'Apa tantangan utama yang dihadapi Aisha dan Dewi dalam proyek kampanye untuk brand fashion lokal di awal Januari?',
      entities: ['Aisha', 'Dewi Lestari', 'brand fashion'],
      temporalPredicate: 'valid_at BETWEEN 2024-01-01 AND 2024-01-15',
      graphFacts: [
        {
          fact: 'Aisha dan Dewi menghadapi dilema antara mempertahankan citra brand fashion lokal yang lama atau tampil beda untuk audiens lebih muda.',
          validAt: '2024-01-04',
          source: 'Session 2 · turn 2',
          rrf: '0.96',
          widthPct: 96,
        },
        {
          fact: 'Mereka kesulitan menyelaraskan visual dan copy agar identitas lokal tetap kuat namun memenuhi ekspektasi klien tampil internasional.',
          validAt: '2024-01-04',
          source: 'Session 2 · turn 4',
          rrf: '0.88',
          widthPct: 88,
        },
      ],
      vanillaPassages: [
        {
          session: 'Session 2 (2024-01-04)',
          snippet:
            'Aisha dan Dewi sedang mencari visual dan copy yang tepat untuk brand fashion lokal yang ingin tampil internasional, mempertimbangkan A/B testing...',
          cosine: '0.91',
          widthPct: 91,
        },
      ],
      expectedAnswer:
        'Tantangan utamanya adalah mencari titik temu antara citra brand lokal yang sudah ada dengan keinginan klien untuk tampil internasional, termasuk menentukan visual dan copy yang tepat bagi audiens muda.',
      modeNotes: {
        hybrid:
          'High agreement between graph facts and Session 2 passage; MMR deduplicates overlapping fact phrasings before synthesis.',
        agentic:
          'Single iteration suffices: entity anchor (Dewi Lestari + brand fashion) retrieves Session 2 facts immediately with high confidence.',
        vanilla:
          'Fast dense match on Session 2 performs well on single-session factual recall, complemented by LLMReranker.',
      },
    },
  };

  const currentQuery = $derived(evalQueries[selectedQueryId]);

  const keyMetrics = [
    {
      value: '100 Sessions',
      label: 'Longitudinal Corpus',
      detail: '1,143 turns · 3,150 facts',
    },
    {
      value: 'Bi-Temporal',
      label: 'Time-Travel Memory',
      detail: 'valid_at & invalid_at SQL',
    },
    {
      value: '3 Passes',
      label: 'Graph Maintenance',
      detail: 'rapidfuzz · 0.35 · Louvain',
    },
    {
      value: 'RRF + MMR',
      label: 'SurrealDB Multi-Model',
      detail: '768-d MTREE + Graph',
    },
  ];
</script>

<div id="interactive-demo" class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <p class="font-mono text-xs uppercase tracking-wider text-gray-400">
        Interactive Architecture Lab
      </p>
      <h2 class="mt-1 text-lg font-medium tracking-tight text-black">
        Tempograph Bi-Temporal Memory &amp; Retrieval Explorer
      </h2>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <a
        href="https://daruoktab.github.io/tempograph/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-100"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
        Full Live Showcase
        <Icon icon="lucide:arrow-up-right" width={12} height={12} />
      </a>
      <a
        href="https://daruoktab.github.io/tempograph/sim/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 font-mono text-[11px] font-medium text-gray-700 transition hover:border-black hover:text-black"
      >
        10-Session Simulator
        <Icon icon="lucide:arrow-up-right" width={12} height={12} />
      </a>
    </div>
  </div>

  <!-- KEY METRICS STRIP -->
  <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {#each keyMetrics as item}
      <div class="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
        <p class="font-mono text-lg font-semibold tracking-tight text-black sm:text-xl">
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
    aria-label="Tempograph Interactive Architecture Explorer"
  >
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'bitemporal'}
      onclick={() => (activeTab = 'bitemporal')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'bitemporal'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:clock" width={14} height={14} />
      Bi-Temporal &amp; Contradiction Gate
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'maintenance'}
      onclick={() => (activeTab = 'maintenance')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'maintenance'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:network" width={14} height={14} />
      Entity Dedup &amp; Louvain
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'retrieval'}
      onclick={() => (activeTab = 'retrieval')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'retrieval'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:git-branch" width={14} height={14} />
      Agentic / Vanilla / Hybrid
    </button>
  </div>

  <!-- TAB 1: BI-TEMPORAL TIME-TRAVEL & CONTRADICTION GATE -->
  {#if activeTab === 'bitemporal'}
    <div class="mt-5 space-y-5 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <!-- Part A: Time-Travel Slider -->
      <div class="rounded-lg border border-gray-200 bg-white p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-xs font-semibold text-gray-900">
              Point-in-Time Query Cursor — Kopi Senja Pagi Thread (Real Corpus)
            </p>
            <p class="mt-0.5 font-mono text-[11px] text-gray-500">
              WHERE valid_at &lt;= '{asOfDate}' AND (invalid_at IS NONE OR invalid_at &gt; '{asOfDate}')
            </p>
          </div>
          <div class="flex items-center gap-2 font-mono text-[11px]">
            <span class="rounded-full bg-emerald-50 px-2.5 py-0.5 font-medium text-emerald-700">
              {activeCount} Active
            </span>
            <span class="rounded-full bg-rose-50 px-2.5 py-0.5 font-medium text-rose-700">
              {invalidatedCount} Invalidated
            </span>
          </div>
        </div>

        <div class="mt-4">
          <input
            type="range"
            min="0"
            max={timelineStops.length - 1}
            step="1"
            bind:value={stopIndex}
            aria-label="As-of query date cursor"
            class="w-full accent-black"
          />
          <div class="mt-1.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {#each timelineStops as stop, idx}
              <button
                type="button"
                onclick={() => (stopIndex = idx)}
                class={`rounded-md px-2 py-1 font-mono text-[10px] transition ${
                  stopIndex === idx
                    ? 'bg-black font-semibold text-white'
                    : 'border border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-400'
                }`}
              >
                {stop.label}
              </button>
            {/each}
          </div>
        </div>

        <div class="mt-4 space-y-2">
          {#each threadFacts as fact}
            {@const status = factStatus(fact, asOfDate)}
            <div
              class={`flex flex-col justify-between gap-2 rounded-lg border px-3.5 py-2.5 transition sm:flex-row sm:items-center ${
                status === 'active'
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : status === 'invalidated'
                    ? 'border-rose-200 bg-rose-50/40'
                    : 'border-gray-200 bg-gray-50/60 opacity-45'
              }`}
            >
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span class="font-semibold text-black">{fact.id}</span>
                  <span class="text-gray-500">valid_at: {fact.validAt}</span>
                  {#if fact.invalidAt}
                    <span class="text-rose-700">invalid_at: {fact.invalidAt}</span>
                  {/if}
                  <span class="rounded bg-white px-1.5 py-0.5 text-[10px] text-gray-500">
                    {fact.src}
                  </span>
                </div>
                <p
                  class={`mt-1 text-xs leading-5 ${
                    status === 'invalidated' ? 'text-gray-500 line-through' : 'text-gray-800'
                  }`}
                >
                  {fact.text}
                </p>
              </div>
              <span
                class={`shrink-0 self-start rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase sm:self-center ${
                  status === 'active'
                    ? 'bg-emerald-100 text-emerald-800'
                    : status === 'invalidated'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-gray-200 text-gray-600'
                }`}
              >
                {status === 'active'
                  ? 'Active'
                  : status === 'invalidated'
                    ? 'Superseded'
                    : 'Future'}
              </span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Part B: Contradiction Gate Simulator -->
      <div class="rounded-lg border border-gray-200 bg-white p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-xs font-semibold text-gray-900">
              Contradiction Gate Simulator (`_resolve_contradictions`)
            </p>
            <p class="mt-0.5 text-[11px] text-gray-500">
              Incoming fact F6 vs. active same-entity fact F4 — LLM classification only runs when
              cosine &gt;= 0.35.
            </p>
          </div>
          <span
            class={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
              gateTriggered ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-600'
            }`}
          >
            cos = {gateCosine.toFixed(2)} · {gateTriggered ? 'Gate Triggered' : 'Below 0.35 Gate'}
          </span>
        </div>

        <div class="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label class="block">
            <div class="flex justify-between text-xs">
              <span class="font-medium text-gray-700">Fact-Pair Cosine Similarity</span>
              <span class="font-mono font-semibold text-black">{gateCosine.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              bind:value={gateCosine}
              class="mt-2 w-full accent-black"
            />
            <div class="mt-1 flex justify-between font-mono text-[10px] text-gray-400">
              <span>0.00</span>
              <span class="font-semibold text-amber-700">0.35 threshold</span>
              <span>1.00</span>
            </div>
          </label>

          <div>
            <p class="text-xs font-medium text-gray-700">LLM Relation Classification</p>
            <div class="mt-2 grid grid-cols-3 gap-1.5">
              {#each ['contradictory', 'duplicate', 'compatible'] as verdict}
                <button
                  type="button"
                  disabled={!gateTriggered}
                  onclick={() => (gateVerdict = verdict as RelationVerdict)}
                  class={`rounded-md py-1.5 font-mono text-[11px] transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    gateTriggered && gateVerdict === verdict
                      ? 'bg-black font-semibold text-white'
                      : 'border border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {verdict}
                </button>
              {/each}
            </div>
          </div>
        </div>

        <div class="mt-3 rounded-lg bg-gray-900 p-3 font-mono text-[11px] leading-5 text-gray-100">
          {#if !gateTriggered}
            <span class="text-emerald-400"
              >-- Cosine &lt; 0.35: Unrelated topic, bypass LLM classifier (0 extra tokens)</span
            >
            <br />CREATE extracted_fact SET fact_text = $new_fact, valid_at = $ref, invalid_at =
            NONE;
          {:else if gateVerdict === 'contradictory'}
            <span class="text-rose-400"
              >-- Contradiction detected: preserve history via bi-temporal invalidation</span
            >
            <br />UPDATE extracted_fact SET invalid_at = '2024-02-03T00:00:00Z' WHERE id =
            extracted_fact:f4;
            <br />CREATE extracted_fact SET fact_text = $f6, valid_at = '2024-02-03T00:00:00Z',
            invalid_at = NONE;
          {:else if gateVerdict === 'duplicate'}
            <span class="text-amber-300"
              >-- Duplicate detected: suppress redundant write to keep vector index compact</span
            >
            <br />RETURN false; -- Skip INSERT, retain existing active extracted_fact:f4
          {:else}
            <span class="text-emerald-400"
              >-- Compatible facts: store side-by-side under shared entity graph</span
            >
            <br />CREATE extracted_fact SET fact_text = $f6, valid_at = '2024-02-03T00:00:00Z',
            invalid_at = NONE;
          {/if}
        </div>
      </div>
    </div>

    <!-- TAB 2: ENTITY DEDUP & LOUVAIN COMMUNITIES -->
  {:else if activeTab === 'maintenance'}
    <div class="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="font-mono text-xs text-gray-500">
          Real entity co-mention graph extracted from Aisha’s 100-session corpus (29 raw nodes · 80
          edges)
        </p>
        <div class="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
          <button
            type="button"
            onclick={() => (maintenanceStep = 'raw')}
            class={`rounded-md px-3 py-1 text-xs font-medium transition ${
              maintenanceStep === 'raw' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            01 · Raw Mentions
          </button>
          <button
            type="button"
            onclick={() => (maintenanceStep = 'dedup')}
            class={`rounded-md px-3 py-1 text-xs font-medium transition ${
              maintenanceStep === 'dedup' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            02 · rapidfuzz Dedup
          </button>
          <button
            type="button"
            onclick={() => (maintenanceStep = 'louvain')}
            class={`rounded-md px-3 py-1 text-xs font-medium transition ${
              maintenanceStep === 'louvain'
                ? 'bg-black text-white'
                : 'text-gray-600 hover:text-black'
            }`}
          >
            03 · Louvain Clusters
          </button>
        </div>
      </div>

      {#if maintenanceStep === 'raw'}
        <div class="rounded-lg border border-gray-200 bg-white p-4">
          <p class="text-xs font-semibold text-gray-900">
            Unresolved Entity Mentions Before Deduplication
          </p>
          <p class="mt-1 text-xs text-gray-500">
            Multi-turn Indonesian chat naturally alternates between short nicknames and full names,
            fragmenting graph edges unless unified.
          </p>
          <div class="mt-3 flex flex-wrap gap-2">
            {#each rawMentions as node}
              <div
                class={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs ${
                  node.aliasOf
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-gray-200 bg-gray-50 text-gray-800'
                }`}
              >
                <span class="font-medium">{node.name}</span>
                <span class="font-mono text-[10px] opacity-70">{node.mentions}×</span>
                {#if node.aliasOf}
                  <span class="rounded bg-amber-200/70 px-1 font-mono text-[9px] font-semibold">
                    alias
                  </span>
                {/if}
              </div>
            {/each}
          </div>
        </div>
      {:else if maintenanceStep === 'dedup'}
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {#each dedupMerges as item}
            <div class="rounded-lg border border-gray-200 bg-white p-3.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs font-semibold text-black">
                  {item.raw} → {item.canonical}
                </span>
                <span
                  class={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    item.tone === 'emerald'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.tier}
                </span>
              </div>
              <p class="mt-1.5 font-mono text-[11px] text-gray-500">Metric: {item.score}</p>
              <p class="mt-1.5 text-xs leading-5 text-gray-600">{item.detail}</p>
            </div>
          {/each}
        </div>
      {:else}
        <div class="space-y-3">
          {#each louvainCommunities as comm}
            <div class="rounded-lg border border-gray-200 bg-white p-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm font-semibold text-black">{comm.name}</h3>
                <span class="font-mono text-[11px] text-emerald-700">{comm.relation}</span>
              </div>
              <div class="mt-2.5 flex flex-wrap gap-1.5">
                {#each comm.members as member}
                  <span
                    class="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-800"
                  >
                    {member}
                  </span>
                {/each}
              </div>
              <p class="mt-2.5 text-xs leading-6 text-gray-600">{comm.summary}</p>
            </div>
          {/each}
        </div>
      {/if}
    </div>

    <!-- TAB 3: AGENTIC / VANILLA / HYBRID RETRIEVAL EXPLORER -->
  {:else}
    <div class="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <!-- Query Selector & Mode Toggle -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          {#each Object.entries(evalQueries) as [qid, q]}
            <button
              type="button"
              onclick={() => (selectedQueryId = qid as EvalQueryId)}
              class={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedQueryId === qid
                  ? 'bg-black text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
              }`}
            >
              {q.chip}
            </button>
          {/each}
        </div>

        <div class="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
          {#each ['hybrid', 'agentic', 'vanilla'] as mode}
            <button
              type="button"
              onclick={() => (retrievalMode = mode as RetrievalMode)}
              class={`rounded-md px-2.5 py-1 font-mono text-[11px] capitalize transition ${
                retrievalMode === mode
                  ? 'bg-black font-semibold text-white'
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              {mode}
            </button>
          {/each}
        </div>
      </div>

      <!-- Query Plan Card -->
      <div class="rounded-lg border border-gray-200 bg-white p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase text-indigo-700">
            {currentQuery.id} · {currentQuery.queryType}
          </span>
          <span class="font-mono text-[11px] text-gray-400">{currentQuery.difficulty}</span>
        </div>
        <p class="mt-2 text-sm font-medium text-gray-900">“{currentQuery.query}”</p>
        <div class="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span class="text-gray-500">Entities:</span>
          {#each currentQuery.entities as ent}
            <span class="rounded bg-gray-100 px-2 py-0.5 text-gray-800">{ent}</span>
          {/each}
          <span class="text-gray-400">|</span>
          <span class="text-emerald-700">{currentQuery.temporalPredicate}</span>
        </div>
        <p class="mt-3 rounded-md bg-gray-50 px-3 py-2 text-xs text-gray-600">
          <strong class="font-semibold text-gray-800">Mode Trace:</strong>
          {currentQuery.modeNotes[retrievalMode]}
        </p>
      </div>

      <!-- Retrieved Evidence Branches -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {#if retrievalMode === 'hybrid' || retrievalMode === 'agentic'}
          <div class="rounded-lg border border-emerald-200 bg-white p-4">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-semibold text-emerald-800">
                &lt;FACTS&gt; Graph + Vector (RRF + MMR)
              </span>
              <span class="font-mono text-[10px] text-gray-400">SurrealDB extracted_fact</span>
            </div>
            <div class="mt-3 space-y-3">
              {#each currentQuery.graphFacts as item}
                <div>
                  <div
                    class="flex items-center justify-between font-mono text-[10px] text-gray-500"
                  >
                    <span>{item.validAt} · {item.source}</span>
                    <span class="font-semibold text-emerald-700">RRF {item.rrf}</span>
                  </div>
                  <p class="mt-1 text-xs leading-5 text-gray-800">{item.fact}</p>
                  <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      class="h-full rounded-full bg-emerald-500"
                      style={`width: ${item.widthPct}%`}
                    ></div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}

        {#if retrievalMode === 'hybrid' || retrievalMode === 'vanilla'}
          <div class="rounded-lg border border-amber-200 bg-white p-4">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-semibold text-amber-800">
                &lt;EPISODE_PASSAGES&gt; Dense Supplement
              </span>
              <span class="font-mono text-[10px] text-gray-400">SurrealDB session_passage</span>
            </div>
            <div class="mt-3 space-y-3">
              {#each currentQuery.vanillaPassages as item}
                <div>
                  <div
                    class="flex items-center justify-between font-mono text-[10px] text-gray-500"
                  >
                    <span>{item.session}</span>
                    <span class="font-semibold text-amber-700">cos {item.cosine}</span>
                  </div>
                  <p class="mt-1 text-xs leading-5 text-gray-700">{item.snippet}</p>
                  <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      class="h-full rounded-full bg-amber-500"
                      style={`width: ${item.widthPct}%`}
                    ></div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}
      </div>

      <!-- Grounded Answer -->
      <div class="rounded-lg border border-gray-200 bg-white p-4">
        <p class="font-mono text-[11px] font-semibold uppercase tracking-wider text-gray-400">
          Grounded Reference Answer (evaluation_queries_100.json)
        </p>
        <p class="mt-1.5 text-xs leading-6 text-gray-800 sm:text-sm">
          {currentQuery.expectedAnswer}
        </p>
      </div>
    </div>
  {/if}
</div>
