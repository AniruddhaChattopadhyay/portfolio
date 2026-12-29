import React from 'react';

interface SystemDiagramProps {
  variant: 'delta' | 'konversai' | 'auto-harness' | 'tool-drift';
  className?: string;
}

export function SystemDiagram({ variant, className }: SystemDiagramProps) {
  if (variant === 'delta') {
    return (
      <svg
        viewBox="0 0 760 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Delta architecture: Middleware Scope, Nanobot Agent with ResilientProvider, SQL-Rewrite Guardrail over ClickHouse Gold, and Autonomous Monitoring Engine"
      >
        <defs>
          <marker id="arrow-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#949CAE" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E87D64" />
          </marker>
          <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52B2BF" />
          </marker>
        </defs>

        {/* Subtle lane labels */}
        <text x="16" y="20" fill="#949CAE" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
          INTERACTIVE COPILOT (SSE STREAM)
        </text>
        <text x="16" y="156" fill="#52B2BF" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
          AUTONOMOUS MONITORING &amp; ROOT-CAUSE DIAGNOSIS
        </text>

        {/* Top Row: Copilot Pipeline */}
        <rect x="16" y="34" width="138" height="78" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="28" y="55" fill="#E87D64" fontSize="9.5" fontFamily="monospace">01 · INGRESS</text>
        <text x="28" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">UA Manager</text>
        <text x="28" y="90" fill="#949CAE" fontSize="10" fontFamily="monospace">clientCode +</text>
        <text x="28" y="103" fill="#949CAE" fontSize="10" fontFamily="monospace">appConfigs</text>

        <line x1="154" y1="73" x2="184" y2="73" stroke="#949CAE" strokeWidth="1.5" markerEnd="url(#arrow-light)" />

        <rect x="188" y="34" width="164" height="78" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="200" y="55" fill="#E87D64" fontSize="9.5" fontFamily="monospace">02 · AGENT HARNESS</text>
        <text x="200" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Nanobot + Skills</text>
        <text x="200" y="90" fill="#949CAE" fontSize="10" fontFamily="monospace">Anthropic → OpenAI</text>
        <text x="200" y="103" fill="#949CAE" fontSize="10" fontFamily="monospace">ResilientProvider</text>

        <line x1="352" y1="73" x2="382" y2="73" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />

        <rect x="386" y="34" width="168" height="78" rx="8" fill="#2A1B19" stroke="#D14D30" />
        <text x="398" y="55" fill="#F4A592" fontSize="9.5" fontFamily="monospace">03 · ISOLATION GATE</text>
        <text x="398" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">SQL-Rewrite Engine</text>
        <text x="398" y="90" fill="#F4C9BA" fontSize="10" fontFamily="monospace">client_code, D1–D4</text>
        <text x="398" y="103" fill="#F4C9BA" fontSize="10" fontFamily="monospace">app_name injection</text>

        <line x1="554" y1="73" x2="584" y2="73" stroke="#52B2BF" strokeWidth="1.5" markerEnd="url(#arrow-teal)" />

        <rect x="588" y="34" width="156" height="78" rx="8" fill="#142529" stroke="#22727E" />
        <text x="600" y="55" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">04 · GOLD LAYER</text>
        <text x="600" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">ClickHouse UA</text>
        <text x="600" y="90" fill="#B5E0E6" fontSize="10" fontFamily="monospace">Google · Meta Ads</text>
        <text x="600" y="103" fill="#B5E0E6" fontSize="10" fontFamily="monospace">AF · Singular · Adj</text>

        {/* Connector from ClickHouse down to Monitoring */}
        <path d="M 666 112 L 666 136 L 98 136 L 98 166" stroke="#52B2BF" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrow-teal)" />

        {/* Bottom Row: Monitoring Pipeline */}
        <rect x="16" y="170" width="164" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="28" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">SCREENING</text>
        <text x="28" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Deterministic Rules</text>
        <text x="28" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">ROAS / CPI / Launch</text>

        <line x1="180" y1="203" x2="208" y2="203" stroke="#52B2BF" strokeWidth="1.5" markerEnd="url(#arrow-teal)" />

        <rect x="212" y="170" width="166" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="224" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">DIAGNOSIS</text>
        <text x="224" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Agentic Deep Dive</text>
        <text x="224" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Root-cause merging</text>

        <line x1="378" y1="203" x2="406" y2="203" stroke="#52B2BF" strokeWidth="1.5" markerEnd="url(#arrow-teal)" />

        <rect x="410" y="170" width="164" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="422" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">SYNTHESIS</text>
        <text x="422" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Plain-English Card</text>
        <text x="422" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Cell path + chart</text>

        <line x1="574" y1="203" x2="602" y2="203" stroke="#949CAE" strokeWidth="1.5" markerEnd="url(#arrow-light)" />

        <rect x="606" y="170" width="138" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="618" y="191" fill="#E87D64" fontSize="9.5" fontFamily="monospace">TELEMETRY</text>
        <text x="618" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Langfuse + Slack</text>
        <text x="618" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Cost &amp; trace audit</text>
      </svg>
    );
  }

  if (variant === 'konversai') {
    return (
      <svg
        viewBox="0 0 760 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="KonversAI architecture: Omnichannel Chat, Email, and Twilio OpenAI Live Voice feeding Hybrid BM25 plus pgvector Cohere Rerank RAG with Source Disagreement Detection and Polite Distributed Crawler"
      >
        <defs>
          <marker id="k-arrow-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#949CAE" />
          </marker>
          <marker id="k-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E87D64" />
          </marker>
          <marker id="k-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52B2BF" />
          </marker>
        </defs>

        <text x="16" y="20" fill="#949CAE" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
          MULTI-TENANT CONVERSATION &amp; HYBRID RAG CORE (DJANGO 5 + REACT + AKS)
        </text>
        <text x="16" y="156" fill="#52B2BF" fontSize="10" fontFamily="monospace" letterSpacing="1.4">
          POLITE DISTRIBUTED KNOWLEDGE INGESTION (CELERY + REDIS)
        </text>

        {/* Top Row */}
        <rect x="16" y="34" width="150" height="78" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="28" y="55" fill="#E87D64" fontSize="9.5" fontFamily="monospace">01 · CHANNELS</text>
        <text x="28" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Widget &amp; Voice AI</text>
        <text x="28" y="90" fill="#949CAE" fontSize="10" fontFamily="monospace">Twilio + OpenAI Live</text>
        <text x="28" y="103" fill="#949CAE" fontSize="10" fontFamily="monospace">SMS OTP caller verify</text>

        <line x1="166" y1="73" x2="196" y2="73" stroke="#949CAE" strokeWidth="1.5" markerEnd="url(#k-arrow-light)" />

        <rect x="200" y="34" width="176" height="78" rx="8" fill="#142529" stroke="#22727E" />
        <text x="212" y="55" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">02 · HYBRID RETRIEVAL</text>
        <text x="212" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">BM25 + pgvector</text>
        <text x="212" y="90" fill="#B5E0E6" fontSize="10" fontFamily="monospace">Top-500 lexical merge</text>
        <text x="212" y="103" fill="#B5E0E6" fontSize="10" fontFamily="monospace">→ Cohere Rerank</text>

        <line x1="376" y1="73" x2="406" y2="73" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#k-arrow-accent)" />

        <rect x="410" y="34" width="166" height="78" rx="8" fill="#2A1B19" stroke="#D14D30" />
        <text x="422" y="55" fill="#F4A592" fontSize="9.5" fontFamily="monospace">03 · VERIFICATION</text>
        <text x="422" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Conflict Detection</text>
        <text x="422" y="90" fill="#F4C9BA" fontSize="10" fontFamily="monospace">Source disagreement</text>
        <text x="422" y="103" fill="#F4C9BA" fontSize="10" fontFamily="monospace">Actor-scoped tools</text>

        <line x1="576" y1="73" x2="606" y2="73" stroke="#949CAE" strokeWidth="1.5" markerEnd="url(#k-arrow-light)" />

        <rect x="610" y="34" width="134" height="78" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="622" y="55" fill="#E87D64" fontSize="9.5" fontFamily="monospace">04 · CONSOLE</text>
        <text x="622" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Operator Inbox</text>
        <text x="622" y="90" fill="#949CAE" fontSize="10" fontFamily="monospace">Citations &amp; flags</text>
        <text x="622" y="103" fill="#949CAE" fontSize="10" fontFamily="monospace">Add-on registry</text>

        {/* Bottom Row: Crawler feeding Hybrid Retrieval */}
        <rect x="16" y="170" width="176" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="28" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">HOST POLITENESS</text>
        <text x="28" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Redis Pacing State</text>
        <text x="28" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">1 req/s · max 2 conc.</text>

        <line x1="192" y1="203" x2="220" y2="203" stroke="#52B2BF" strokeWidth="1.5" markerEnd="url(#k-arrow-teal)" />

        <rect x="224" y="170" width="184" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="236" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">RESILIENCE</text>
        <text x="236" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Fleet 429 Backoff</text>
        <text x="236" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Pause unreachable hosts</text>

        <line x1="408" y1="203" x2="436" y2="203" stroke="#52B2BF" strokeWidth="1.5" markerEnd="url(#k-arrow-teal)" />

        <rect x="440" y="170" width="152" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="452" y="191" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">OWNERSHIP</text>
        <text x="452" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Document Registry</text>
        <text x="452" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Web · Shopify · Sites</text>

        <line x1="592" y1="203" x2="620" y2="203" stroke="#949CAE" strokeWidth="1.5" markerEnd="url(#k-arrow-light)" />

        <rect x="624" y="170" width="120" height="66" rx="8" fill="#181D24" stroke="#2E3645" />
        <text x="636" y="191" fill="#E87D64" fontSize="9.5" fontFamily="monospace">OBSERVABILITY</text>
        <text x="636" y="209" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">TopBar Health</text>
        <text x="636" y="224" fill="#949CAE" fontSize="10" fontFamily="monospace">Sync status UI</text>

        {/* Upward feed to pgvector */}
        <path d="M 516 170 L 516 138 L 288 138 L 288 115" stroke="#52B2BF" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#k-arrow-teal)" />
      </svg>
    );
  }

  if (variant === 'auto-harness') {
    return (
      <svg
        viewBox="0 0 760 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="auto-harness optimization loop"
      >
        <defs>
          <marker id="ah-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#E87D64" />
          </marker>
        </defs>
        <rect x="16" y="28" width="150" height="72" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="28" y="49" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">01 · EVALUATE</text>
        <text x="28" y="68" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Run Benchmark</text>
        <text x="28" y="85" fill="#949CAE" fontSize="10" fontFamily="monospace">tau / TB2 / BFCL</text>

        <line x1="166" y1="64" x2="198" y2="64" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#ah-arrow)" />

        <rect x="202" y="28" width="160" height="72" rx="8" fill="#1C2029" stroke="#363D4D" />
        <text x="214" y="49" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">02 · DIAGNOSE</text>
        <text x="214" y="68" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Mine Failures</text>
        <text x="214" y="85" fill="#949CAE" fontSize="10" fontFamily="monospace">Edit agent/agent.py</text>

        <line x1="362" y1="64" x2="394" y2="64" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#ah-arrow)" />

        <rect x="398" y="28" width="166" height="72" rx="8" fill="#2A1B19" stroke="#D14D30" />
        <text x="410" y="49" fill="#F4A592" fontSize="9.5" fontFamily="monospace">03 · 3-STEP GATE</text>
        <text x="410" y="68" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Regression Gate</text>
        <text x="410" y="85" fill="#F4C9BA" fontSize="10" fontFamily="monospace">Eval + Val + Promote</text>

        <line x1="564" y1="64" x2="596" y2="64" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#ah-arrow)" />

        <rect x="600" y="28" width="144" height="72" rx="8" fill="#142529" stroke="#22727E" />
        <text x="612" y="49" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">04 · PERSIST</text>
        <text x="612" y="68" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Record Learnings</text>
        <text x="612" y="85" fill="#B5E0E6" fontSize="10" fontFamily="monospace">0.56 → 0.78 (+40%)</text>

        <path d="M 672 100 L 672 128 L 91 128 L 91 103" stroke="#949CAE" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#ah-arrow)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SchemaShield-Lite validation and repair pipeline"
    >
      <defs>
        <marker id="td-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#E87D64" />
        </marker>
      </defs>
      <rect x="16" y="34" width="160" height="76" rx="8" fill="#1C2029" stroke="#363D4D" />
      <text x="28" y="55" fill="#E87D64" fontSize="9.5" fontFamily="monospace">DRIFTED INTERFACE Δ(I)</text>
      <text x="28" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Base Tool Call</text>
      <text x="28" y="92" fill="#949CAE" fontSize="10" fontFamily="monospace">Desc · Schema · Distract</text>

      <line x1="176" y1="72" x2="206" y2="72" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#td-arrow)" />

      <rect x="210" y="34" width="162" height="76" rx="8" fill="#2A1B19" stroke="#D14D30" />
      <text x="222" y="55" fill="#F4A592" fontSize="9.5" fontFamily="monospace">STAGE 1 · VALIDATOR</text>
      <text x="222" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Schema Check</text>
      <text x="222" y="92" fill="#F4C9BA" fontSize="10" fontFamily="monospace">95%+ misses visible</text>

      <line x1="372" y1="72" x2="402" y2="72" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#td-arrow)" />

      <rect x="406" y="34" width="164" height="76" rx="8" fill="#1C2029" stroke="#363D4D" />
      <text x="418" y="55" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">STAGE 2 · RECOVERY</text>
      <text x="418" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Candidate Retry</text>
      <text x="418" y="92" fill="#949CAE" fontSize="10" fontFamily="monospace">+ 1-shot constrained</text>

      <line x1="570" y1="72" x2="600" y2="72" stroke="#E87D64" strokeWidth="1.5" markerEnd="url(#td-arrow)" />

      <rect x="604" y="34" width="140" height="76" rx="8" fill="#142529" stroke="#22727E" />
      <text x="616" y="55" fill="#7AD1DC" fontSize="9.5" fontFamily="monospace">VERIFIED OUTPUT</text>
      <text x="616" y="74" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">Zero Harm Repair</text>
      <text x="616" y="92" fill="#B5E0E6" fontSize="10" fontFamily="monospace">BFCL 0.58 → 0.805</text>
    </svg>
  );
}
