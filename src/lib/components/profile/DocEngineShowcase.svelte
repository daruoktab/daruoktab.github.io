<script lang="ts">
  import Icon from '@iconify/svelte';

  type TabId = 'extraction' | 'routing' | 'governance';
  type SampleDocId = 'ledger' | 'sop' | 'memo';
  type AuditPolicy = 'adaptive' | 'thorough';
  type QueryId = 'sla' | 'spend' | 'cross';

  let activeTab = $state<TabId>('extraction');
  let selectedDoc = $state<SampleDocId>('ledger');
  let auditPolicy = $state<AuditPolicy>('adaptive');
  let selectedQuery = $state<QueryId>('sla');

  const pillars = [
    {
      value: '5+ Formats',
      label: 'Multi-Format Ingestion',
      detail: 'PDF, DOCX, PPTX, XLSX, Scans',
    },
    {
      value: 'Dual-Track',
      label: 'Hybrid RAG + SQL',
      detail: 'Narrative Evidence & Exact Math',
    },
    {
      value: 'On-Premise',
      label: 'Private LLM / VLM',
      detail: 'Quantized vLLM & llama.cpp',
    },
    {
      value: 'MCP + HITL',
      label: 'Governed Serving',
      detail: 'Read-Only Tools & Human Review',
    },
  ];

  const sampleDocs: Record<
    SampleDocId,
    {
      label: string;
      filename: string;
      profile: string;
      complexity: 'Complex (Table)' | 'Complex (Visual)' | 'Standard (2-Col)';
      fastPathSkipped: boolean;
      guardrailReason: string;
      detectedRegions: string[];
      markdownPreview: string;
      structuredArtifactTitle: string;
      structuredArtifactBody: string;
      verificationBadge: string;
      verificationTone: 'emerald' | 'amber';
    }
  > = {
    ledger: {
      label: 'Financial Ledger (Table)',
      filename: 'synthetic_q2_vendor_ledger.pdf · Page 2',
      profile: 'plain + transactional_table',
      complexity: 'Complex (Table)',
      fastPathSkipped: false,
      guardrailReason:
        'Transactional table detected → Guardrail forces VLM Visual Audit & SQLite Double-Verification even under Adaptive mode.',
      detectedRegions: ['Header Metadata', 'Transactional Table (34 rows)', 'Summary Footer'],
      markdownPreview: `## Q2 Infrastructure Procurement Ledger (Synthetic)

| Tx Date    | Vendor        | Category  | Debit (USD) | Balance (USD) |
| ---------- | ------------- | --------- | ----------: | ------------: |
| 2026-04-08 | NorthStar Co. | Fiber Kit |   42,500.00 |    157,500.00 |
| 2026-05-14 | Apex Optical  | Optics    |   61,200.00 |     96,300.00 |
| 2026-06-21 | CoreLink Ltd. | Routers   |   44,720.00 |     51,580.00 |`,
      structuredArtifactTitle: 'Verified SQLite Ingestion & Reconciliation',
      structuredArtifactBody: `Table: synthetic_q2_ledger  ·  Schema: (tx_date DATE, vendor TEXT, debit REAL, balance REAL)
• Row Integrity Check : 34 / 34 rows matched (0 dropped)
• Aggregate Sanity    : SUM(debit) = 148,420.00  |  AVG = 4,365.29
• Balance Continuity  : Balance[n-1] - Debit[n] == Balance[n]  →  PASSED`,
      verificationBadge: 'SQL Verification · PASSED',
      verificationTone: 'emerald',
    },
    sop: {
      label: 'Operations SOP (Diagram)',
      filename: 'synthetic_incident_sop.pptx · Slide 4',
      profile: 'presentation_slides + markdown_hierarchy',
      complexity: 'Complex (Visual)',
      fastPathSkipped: false,
      guardrailReason:
        'Diagram region detected → Diagram Specialist compiles Mermaid locally & runs visual side-by-side verification against source crop.',
      detectedRegions: ['Slide Heading', 'Workflow Diagram Crop', 'SLA Bullet Notes'],
      markdownPreview: `## 4.2 Incident Escalation Workflow (Synthetic)

- **Tier-1 Triage:** Acknowledge alert within **15 minutes**.
- **Escalation Trigger:** Unresolved critical alerts escalate to Tier-2 NOC.

\`\`\`mermaid
flowchart LR
  A[Alert Detected] --> B{Severity P1?}
  B -->|Yes| C[Notify NOC · 15m SLA]
  B -->|No| D[Log Standard Ticket]
  C --> E[Root Cause Review]
\`\`\``,
      structuredArtifactTitle: 'Selective Visual Verification Loop',
      structuredArtifactBody: `Suitability Gate : Flowchart family (is_convertible = true)
• Local Render   : Compiled to PNG via headless Mermaid renderer (0 syntax errors)
• Visual Audit   : VLM compared source diagram crop vs. rendered PNG → [CONFIRMED]
• Page Evidence  : Saved cropped figure reference for multimodal chatbot citations`,
      verificationBadge: 'Visual Diff · CONFIRMED',
      verificationTone: 'emerald',
    },
    memo: {
      label: 'Approval Memo (2-Col)',
      filename: 'synthetic_policy_approval.pdf · Page 1',
      profile: 'bilingual_journal + signature_form',
      complexity: 'Standard (2-Col)',
      fastPathSkipped: true,
      guardrailReason:
        'Clean prose columns use fast-path OCR reflow, while the signature block triggers conservative approval-table formatting (no guessed names).',
      detectedRegions: ['Left Column Prose', 'Right Column Notes', 'Approval Signature Grid'],
      markdownPreview: `### Policy Revision Notice — Synthetic Memo

Left-to-right multi-column reading order preserved across sections without cross-column merging.

| Role         | Name            | Status   | Date       |
| ------------ | --------------- | -------- | ---------- |
| Prepared By  | R. Pratama      | [signed] | 2026-06-10 |
| Reviewed By  | A. Kusuma       | [signed] | 2026-06-11 |
| Approved By  | [not legible]   | [empty]  | [empty]    |`,
      structuredArtifactTitle: 'Composite Profile & Guardrail Behavior',
      structuredArtifactBody: `Composite Traits : multi-column reflow + conservative signature extraction
• Reading Order  : Left column top-to-bottom → Right column top-to-bottom
• Anti-Guessing  : Unfilled or unreadable boxes emit [empty] / [not legible]
• Fast-Path Gate : Prose skips redundant VLM pass under Adaptive mode`,
      verificationBadge: 'Conservative Guardrail · ACTIVE',
      verificationTone: 'amber',
    },
  };

  const queryScenarios: Record<
    QueryId,
    {
      chip: string;
      question: string;
      routeLabel: string;
      routeTone: 'emerald' | 'amber' | 'sky';
      steps: { tool: string; detail: string }[];
      evidenceTitle: string;
      evidenceItems: { title: string; meta: string; score: string; widthPct: number }[];
      sqlSnippet?: string;
      answer: string;
      citation: string;
    }
  > = {
    sla: {
      chip: 'Policy & Diagram (RAG)',
      question: 'What is the Tier-1 escalation SLA and next step for a P1 incident?',
      routeLabel: 'Track A · Hybrid RAG + Visual Evidence',
      routeTone: 'emerald',
      steps: [
        {
          tool: 'list_engine_documents',
          detail: 'Locate indexed SOP & policy documents (read-only)',
        },
        {
          tool: 'retrieve_evidence',
          detail: 'Hybrid dense vector + full-text search → neural reranking',
        },
        {
          tool: 'attach_page_visual',
          detail: 'Fetch matching Slide 4 rendered image for multimodal context',
        },
      ],
      evidenceTitle: 'Reranked Evidence Pool (Top Candidates → Grounded Context)',
      evidenceItems: [
        {
          title: 'synthetic_incident_sop.pptx · Slide 4 (Escalation Workflow)',
          meta: 'Hybrid Match + Flowchart Visual Attached',
          score: '0.94',
          widthPct: 94,
        },
        {
          title: 'synthetic_noc_handbook.pdf · Page 11 (Severity Definitions)',
          meta: 'Supporting Context · Text Chunk',
          score: '0.78',
          widthPct: 78,
        },
        {
          title: 'synthetic_q2_vendor_ledger.pdf · Page 2 (Procurement)',
          meta: 'Filtered out by cross-encoder reranker',
          score: '0.09',
          widthPct: 9,
        },
      ],
      answer:
        'For P1 alerts, Tier-1 triage must acknowledge and notify the NOC within 15 minutes before routing to Root Cause Review. Non-P1 alerts follow the standard ticketing flow.',
      citation: 'Grounded via Slide 4 text + verified flowchart image · Atomic Index Snapshot',
    },
    spend: {
      chip: 'Financial Aggregation (SQL)',
      question: 'What was total Q2 hardware spend and average transaction amount across vendors?',
      routeLabel: 'Track B · Verified Text-to-SQL Engine',
      routeTone: 'amber',
      steps: [
        {
          tool: 'inspect_document_schema',
          detail: 'Read verified column types & readiness.tables = true',
        },
        {
          tool: 'query_verified_sql',
          detail: 'Execute read-only SQL aggregation (bypasses vector guessing)',
        },
        {
          tool: 'attach_provenance',
          detail: 'Return exact totals with source document & reconciliation status',
        },
      ],
      evidenceTitle: 'Verified Read-Only SQL Execution (100% Exact Arithmetic)',
      sqlSnippet: `SELECT COUNT(*) AS tx_count,
       ROUND(SUM(debit), 2) AS total_usd,
       ROUND(AVG(debit), 2) AS avg_tx_usd
FROM synthetic_q2_ledger
WHERE tx_date BETWEEN '2026-04-01' AND '2026-06-30';`,
      evidenceItems: [
        {
          title: 'Total Q2 Spend: $148,420.00 (34 verified rows)',
          meta: 'SQLite Reconciliation: PASSED · Zero row loss',
          score: 'Exact',
          widthPct: 100,
        },
        {
          title: 'Average Transaction Value: $4,365.29',
          meta: 'Computed directly in typed SQLite engine',
          score: 'Exact',
          widthPct: 100,
        },
      ],
      answer:
        'Total Q2 hardware spend across 34 verified ledger entries is $148,420.00, with an average transaction value of $4,365.29. Vector search was intentionally bypassed to guarantee exact math.',
      citation: 'Computed via Verified SQLite · Table Readiness Gate PASSED',
    },
    cross: {
      chip: 'Cross-Doc Synthesis',
      question: 'Does Q2 procurement spend stay within the $160,000 cap stated in the policy memo?',
      routeLabel: 'Track A + Track B · Multi-Evidence Synthesis',
      routeTone: 'sky',
      steps: [
        {
          tool: 'retrieve_evidence',
          detail: 'Fetch Q2 budget cap policy text ($160,000) via Hybrid RAG',
        },
        {
          tool: 'query_verified_sql',
          detail: 'Compute exact Q2 spend ($148,420.00) from verified ledger DB',
        },
        {
          tool: 'synthesize_grounded',
          detail: 'Reconcile policy constraint against verified SQL result',
        },
      ],
      evidenceTitle: 'Combined Narrative + Tabular Provenance',
      evidenceItems: [
        {
          title: 'Policy Cap (Hybrid RAG): $160,000.00 quarterly ceiling',
          meta: 'synthetic_policy_approval.pdf · Page 1',
          score: '0.92',
          widthPct: 92,
        },
        {
          title: 'Actual Spend (Verified SQL): $148,420.00 across 34 rows',
          meta: 'synthetic_q2_ledger · SQLite PASSED',
          score: 'Exact',
          widthPct: 100,
        },
      ],
      answer:
        'Yes — verified Q2 procurement spend ($148,420.00) remains within the $160,000.00 policy ceiling, leaving $11,580.00 (7.2%) in remaining budget headroom.',
      citation: 'Cross-verified across Narrative RAG + Typed SQLite Evidence',
    },
  };

  const governanceCards = [
    {
      icon: 'lucide:server',
      title: 'Air-Gapped On-Premise Serving',
      tag: 'vLLM · llama.cpp',
      summary:
        'Quantized LLM and VLM inference servers run on private infrastructure with managed GPU allocation and automatic model failover — ensuring sensitive enterprise documents never leave internal networks.',
    },
    {
      icon: 'lucide:plug-zap',
      title: 'Decoupled Read-Only MCP Gateway',
      tag: 'FastAPI · MCP',
      summary:
        'External chatbot applications discover tools dynamically via Model Context Protocol without direct filesystem or database coupling. The document engine owns ingestion, indexing, SQL safety, and provenance.',
    },
    {
      icon: 'lucide:layers',
      title: 'Atomic Indexing & Safe Rollback',
      tag: 'Zero-Downtime',
      summary:
        'Background workers support progressive per-page text readiness while building isolated index versions under cross-process locks, swapping active manifests atomically so readers never see partial corruption.',
    },
    {
      icon: 'lucide:user-check',
      title: 'Human-in-the-Loop (HITL) Studio',
      tag: 'Operator Review',
      summary:
        'Reviewers inspect rendered source pages side-by-side with extracted Markdown, Mermaid diagrams, and SQLite tables. Explicit human approval gates every revision before publication.',
    },
  ];

  const currentDoc = $derived(sampleDocs[selectedDoc]);
  const currentQuery = $derived(queryScenarios[selectedQuery]);
</script>

<div id="interactive-demo" class="border-t border-gray-100 px-6 py-9 sm:px-10 sm:py-10">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div>
      <p class="font-mono text-xs uppercase tracking-wider text-gray-400">
        Interactive Architecture Sandbox
      </p>
      <h2 class="mt-1 text-lg font-medium tracking-tight text-black">
        Enterprise Document Intelligence &amp; Hybrid RAG Explorer
      </h2>
    </div>
    <span
      class="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[11px] font-medium text-amber-800"
    >
      <Icon icon="lucide:shield-check" width={13} height={13} />
      Enterprise NDA · Sanitized Synthetic Demo
    </span>
  </div>

  <!-- ARCHITECTURE PILLARS STRIP -->
  <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {#each pillars as item}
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
    aria-label="Enterprise Document Intelligence Interactive Explorer"
  >
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'extraction'}
      onclick={() => (activeTab = 'extraction')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'extraction'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:scan-text" width={14} height={14} />
      Extraction Simulator
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'routing'}
      onclick={() => (activeTab = 'routing')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'routing'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:git-fork" width={14} height={14} />
      Hybrid RAG &amp; SQL Router
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeTab === 'governance'}
      onclick={() => (activeTab = 'governance')}
      class={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
        activeTab === 'governance'
          ? 'bg-black text-white'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
      }`}
    >
      <Icon icon="lucide:shield-check" width={14} height={14} />
      On-Prem &amp; HITL Design
    </button>
  </div>

  <!-- TAB 1: EXTRACTION SIMULATOR -->
  {#if activeTab === 'extraction'}
    <div class="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <!-- Controls Row -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-1.5">
          {#each ['ledger', 'sop', 'memo'] as const as docId}
            <button
              type="button"
              onclick={() => (selectedDoc = docId)}
              class={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedDoc === docId
                  ? 'bg-black text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
              }`}
            >
              {sampleDocs[docId].label}
            </button>
          {/each}
        </div>

        <div class="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
          <button
            type="button"
            onclick={() => (auditPolicy = 'adaptive')}
            class={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition ${
              auditPolicy === 'adaptive' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            Adaptive Fast-Path
          </button>
          <button
            type="button"
            onclick={() => (auditPolicy = 'thorough')}
            class={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition ${
              auditPolicy === 'thorough' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            Thorough Audit
          </button>
        </div>
      </div>

      <!-- Guardrail Routing Banner -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs"
      >
        <div class="flex items-center gap-2 text-gray-700">
          <Icon icon="lucide:cpu" width={14} height={14} class="shrink-0 text-gray-500" />
          <span>
            {#if auditPolicy === 'thorough'}
              <strong class="text-black">Thorough Mode:</strong> Full VLM visual inspection &amp; audit
              forced on every page regardless of complexity.
            {:else}
              <strong class="text-black">Adaptive Guardrail:</strong> {currentDoc.guardrailReason}
            {/if}
          </span>
        </div>
        <span class="shrink-0 font-mono text-[11px] text-gray-500">
          Profile: {currentDoc.profile}
        </span>
      </div>

      <!-- Side-by-Side Sanitized Inspector -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- LEFT: Synthetic Source Document Preview -->
        <div class="flex flex-col rounded-xl border border-gray-200 bg-white p-4">
          <div class="flex items-center justify-between border-b border-gray-100 pb-2.5">
            <span class="font-mono text-[11px] font-medium text-gray-500">
              {currentDoc.filename}
            </span>
            <span class="rounded-full bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-gray-700">
              {currentDoc.complexity}
            </span>
          </div>

          <!-- Visual Wireframe Mockup -->
          <div
            class="mt-3 flex-1 rounded-lg border border-dashed border-gray-300 bg-gray-50/80 p-3.5"
          >
            {#if selectedDoc === 'ledger'}
              <div class="space-y-2.5">
                <div
                  class="flex items-center justify-between rounded border border-sky-200 bg-sky-50/70 px-2.5 py-1.5"
                >
                  <span class="text-xs font-semibold text-gray-800"
                    >ACME CORP — Q2 PROCUREMENT LEDGER</span
                  >
                  <span class="font-mono text-[10px] text-sky-700">[Header]</span>
                </div>
                <div class="rounded border border-emerald-300 bg-white p-2">
                  <div class="mb-1.5 flex items-center justify-between">
                    <span class="font-mono text-[10px] font-semibold text-emerald-700"
                      >[Layout Region: Transactional Table]</span
                    >
                    <span class="font-mono text-[10px] text-gray-400">34 rows</span>
                  </div>
                  <div
                    class="grid grid-cols-4 gap-1 border-b border-gray-200 pb-1 font-mono text-[10px] font-semibold text-gray-600"
                  >
                    <span>Date</span><span>Vendor</span><span class="text-right">Debit</span><span
                      class="text-right">Balance</span
                    >
                  </div>
                  <div class="mt-1 space-y-1 font-mono text-[10px] text-gray-600">
                    <div class="grid grid-cols-4 gap-1">
                      <span>2026-04-08</span><span>NorthStar</span><span class="text-right"
                        >42,500</span
                      ><span class="text-right">157,500</span>
                    </div>
                    <div class="grid grid-cols-4 gap-1">
                      <span>2026-05-14</span><span>Apex Opt.</span><span class="text-right"
                        >61,200</span
                      ><span class="text-right">96,300</span>
                    </div>
                    <div class="grid grid-cols-4 gap-1">
                      <span>2026-06-21</span><span>CoreLink</span><span class="text-right"
                        >44,720</span
                      ><span class="text-right">51,580</span>
                    </div>
                  </div>
                </div>
              </div>
            {:else if selectedDoc === 'sop'}
              <div class="space-y-2.5">
                <div
                  class="flex items-center justify-between rounded border border-sky-200 bg-sky-50/70 px-2.5 py-1.5"
                >
                  <span class="text-xs font-semibold text-gray-800"
                    >SLIDE 4 · INCIDENT ESCALATION SOP</span
                  >
                  <span class="font-mono text-[10px] text-sky-700">[Heading]</span>
                </div>
                <div class="rounded border border-sky-300 bg-white p-3">
                  <div class="mb-2 flex items-center justify-between">
                    <span class="font-mono text-[10px] font-semibold text-sky-700"
                      >[Visual Crop: Flowchart Diagram]</span
                    >
                    <span class="font-mono text-[10px] text-gray-400">Mermaid Eligible</span>
                  </div>
                  <div
                    class="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px]"
                  >
                    <span class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-800"
                      >Alert</span
                    >
                    <span class="text-gray-400">→</span>
                    <span
                      class="rounded border border-amber-300 bg-amber-50 px-2 py-1 text-amber-900"
                      >P1?</span
                    >
                    <span class="text-gray-400">→</span>
                    <span
                      class="rounded border border-emerald-300 bg-emerald-50 px-2 py-1 text-emerald-900"
                      >NOC (15m)</span
                    >
                    <span class="text-gray-400">→</span>
                    <span class="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-gray-800"
                      >RCA</span
                    >
                  </div>
                </div>
                <div
                  class="rounded border border-gray-200 bg-white px-2.5 py-1.5 text-[11px] text-gray-600"
                >
                  • Tier-1 SLA: 15 min acknowledgment · Escalate unresolved P1 to NOC.
                </div>
              </div>
            {:else}
              <div class="space-y-2.5">
                <div class="grid grid-cols-2 gap-2">
                  <div class="rounded border border-sky-200 bg-white p-2">
                    <p class="font-mono text-[10px] font-semibold text-sky-700">
                      [Col 1 · Read First]
                    </p>
                    <div class="mt-1.5 space-y-1">
                      <div class="h-1.5 w-full rounded bg-gray-200"></div>
                      <div class="h-1.5 w-11/12 rounded bg-gray-200"></div>
                      <div class="h-1.5 w-4/5 rounded bg-gray-200"></div>
                    </div>
                  </div>
                  <div class="rounded border border-sky-200 bg-white p-2">
                    <p class="font-mono text-[10px] font-semibold text-sky-700">
                      [Col 2 · Read Second]
                    </p>
                    <div class="mt-1.5 space-y-1">
                      <div class="h-1.5 w-full rounded bg-gray-200"></div>
                      <div class="h-1.5 w-10/12 rounded bg-gray-200"></div>
                      <div class="h-1.5 w-3/4 rounded bg-gray-200"></div>
                    </div>
                  </div>
                </div>
                <div class="rounded border border-amber-300 bg-amber-50/40 p-2">
                  <p class="font-mono text-[10px] font-semibold text-amber-800">
                    [Region: Approval Signature Box]
                  </p>
                  <div
                    class="mt-1.5 grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] text-gray-600"
                  >
                    <div class="rounded border border-gray-200 bg-white py-1.5">Signed ✓</div>
                    <div class="rounded border border-gray-200 bg-white py-1.5">Signed ✓</div>
                    <div
                      class="rounded border border-dashed border-gray-300 bg-gray-50 py-1.5 text-gray-400"
                    >
                      Blank
                    </div>
                  </div>
                </div>
              </div>
            {/if}
          </div>

          <div class="mt-3 flex flex-wrap gap-1.5">
            {#each currentDoc.detectedRegions as region}
              <span
                class="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 font-mono text-[10px] text-gray-600"
              >
                {region}
              </span>
            {/each}
          </div>
        </div>

        <!-- RIGHT: Extracted Structured Output & Verification -->
        <div class="flex flex-col rounded-xl border border-gray-200 bg-white p-4">
          <div
            class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-2.5"
          >
            <span class="font-mono text-[11px] font-medium text-gray-500">
              Engine Output · Markdown + Guardrail
            </span>
            <span
              class={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                currentDoc.verificationTone === 'emerald'
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border border-amber-200 bg-amber-50 text-amber-800'
              }`}
            >
              <span
                class={`h-1.5 w-1.5 rounded-full ${
                  currentDoc.verificationTone === 'emerald' ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              ></span>
              {currentDoc.verificationBadge}
            </span>
          </div>

          <pre
            class="mt-3 overflow-x-auto rounded-lg border border-gray-200 bg-gray-950 p-3 font-mono text-[11px] leading-relaxed text-gray-100">{currentDoc.markdownPreview}</pre>

          <div class="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
            <p class="font-mono text-[11px] font-semibold text-gray-800">
              {currentDoc.structuredArtifactTitle}
            </p>
            <pre
              class="mt-1.5 whitespace-pre-wrap font-mono text-[11px] leading-5 text-gray-600">{currentDoc.structuredArtifactBody}</pre>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: HYBRID RAG & TEXT-TO-SQL ROUTER -->
  {:else if activeTab === 'routing'}
    <div class="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50/60 p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          {#each ['sla', 'spend', 'cross'] as const as qId}
            <button
              type="button"
              onclick={() => (selectedQuery = qId)}
              class={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedQuery === qId
                  ? 'bg-black text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:text-black'
              }`}
            >
              {queryScenarios[qId].chip}
            </button>
          {/each}
        </div>

        <span
          class={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
            currentQuery.routeTone === 'emerald'
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
              : currentQuery.routeTone === 'amber'
                ? 'border border-amber-200 bg-amber-50 text-amber-800'
                : 'border border-sky-200 bg-sky-50 text-sky-800'
          }`}
        >
          {currentQuery.routeLabel}
        </span>
      </div>

      <!-- Simulated Chatbot Prompt -->
      <div class="rounded-lg border border-gray-200 bg-white px-4 py-3">
        <p class="font-mono text-[10px] uppercase tracking-wider text-gray-400">
          External Chatbot Query (Synthetic)
        </p>
        <p class="mt-1 text-sm font-medium text-black">"{currentQuery.question}"</p>
      </div>

      <!-- MCP Tool Trace + Evidence -->
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <!-- Tool Execution Trace -->
        <div class="rounded-xl border border-gray-200 bg-white p-4">
          <p class="font-mono text-[11px] font-semibold text-gray-700">
            Decoupled MCP Read-Only Tool Trace
          </p>
          <ol class="mt-3 space-y-2.5">
            {#each currentQuery.steps as step, idx}
              <li
                class="flex items-start gap-2.5 rounded-lg border border-gray-100 bg-gray-50/80 p-2.5"
              >
                <span
                  class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black font-mono text-[10px] text-white"
                >
                  {idx + 1}
                </span>
                <div class="min-w-0">
                  <p class="font-mono text-xs font-semibold text-black">{step.tool}()</p>
                  <p class="mt-0.5 text-xs text-gray-600">{step.detail}</p>
                </div>
              </li>
            {/each}
          </ol>

          {#if currentQuery.sqlSnippet}
            <pre
              class="mt-3 overflow-x-auto rounded-lg border border-gray-200 bg-gray-950 p-3 font-mono text-[11px] leading-relaxed text-amber-200">{currentQuery.sqlSnippet}</pre>
          {/if}
        </div>

        <!-- Evidence & Grounded Response -->
        <div
          class="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4"
        >
          <div>
            <p class="font-mono text-[11px] font-semibold text-gray-700">
              {currentQuery.evidenceTitle}
            </p>
            <div class="mt-3 space-y-2.5">
              {#each currentQuery.evidenceItems as item}
                <div>
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-medium text-gray-800">{item.title}</span>
                    <span class="shrink-0 font-mono text-[11px] font-semibold text-black">
                      {item.score}
                    </span>
                  </div>
                  <p class="text-[11px] text-gray-500">{item.meta}</p>
                  <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      class={`h-full rounded-full transition-all duration-300 ${
                        item.widthPct >= 90
                          ? 'bg-emerald-500'
                          : item.widthPct >= 50
                            ? 'bg-gray-500'
                            : 'bg-gray-300'
                      }`}
                      style={`width: ${item.widthPct}%`}
                    ></div>
                  </div>
                </div>
              {/each}
            </div>
          </div>

          <!-- Grounded Answer Box -->
          <div class="rounded-lg border border-gray-200 bg-gray-50 p-3.5">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Grounded Response Preview
            </p>
            <p class="mt-1.5 text-xs leading-6 text-gray-800">{currentQuery.answer}</p>
            <p class="mt-2 font-mono text-[10px] text-gray-500">{currentQuery.citation}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 3: ON-PREM & HITL GOVERNANCE -->
  {:else}
    <div class="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
      {#each governanceCards as card}
        <div class="rounded-xl border border-gray-200 bg-gray-50/60 p-4">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span
                class="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 bg-white text-black"
              >
                <Icon icon={card.icon} width={15} height={15} />
              </span>
              <h3 class="text-sm font-semibold text-black">{card.title}</h3>
            </div>
            <span
              class="rounded-md border border-gray-200 bg-white px-2 py-0.5 font-mono text-[10px] text-gray-600"
            >
              {card.tag}
            </span>
          </div>
          <p class="mt-2.5 text-xs leading-6 text-gray-600">{card.summary}</p>
        </div>
      {/each}
    </div>
  {/if}

  <!-- CONFIDENTIALITY FOOTNOTE -->
  <p class="mt-4 flex items-start gap-2 text-[11px] leading-5 text-gray-500">
    <Icon icon="lucide:lock" width={13} height={13} class="mt-0.5 shrink-0 text-gray-400" />
    <span>
      <strong>Confidentiality Note:</strong> Developed as an internal enterprise platform at PT. Bali
      Towerindo Sentra, Tbk. To protect company intellectual property and operational data, this showcase
      presents generalized architecture diagrams and 100% synthetic sample data rather than proprietary
      documents, prompts, or deployment internals.
    </span>
  </p>
</div>
