import {
  Award,
  Experience,
  OngoingResearch,
  Project,
  Publication,
} from './types';

export const profile = {
  name: 'Aniruddha Chattopadhyay',
  shortName: 'Aniruddha',
  role: 'AI Systems Engineer & Neurosymbolic AI Researcher',
  tagline: 'Building reliable AI agents — and studying why they break.',
  bio: 'I architect multi-tenant agentic systems in production — currently Delta at PVX Partners and KonversAI at Mosaiq AI — and publish research on neurosymbolic AI, inference-time tool robustness, and verifiable LLM reasoning.',
  location: 'India & Singapore · Remote',
  email: 'studyaniruddha@gmail.com',
  phone: '+91-8017243383',
  links: {
    github: 'https://github.com/AniruddhaChattopadhyay',
    linkedin: 'https://linkedin.com/in/aniruddha-chattopadhyay',
    scholar: 'https://scholar.google.com/citations?hl=en&user=_NbKWXYAAAAJ',
    website: 'https://www.studyaniruddha.com',
    cv: '/Aniruddha_Chattopadhyay_CV.pdf',
  },
  scholarStats: {
    publications: 6,
    citations: 6,
    hIndex: 2,
    firstAuthorRecent: 2,
  },
  heroStats: [
    { value: '2,100+', label: 'Production commits across Delta & KonversAI in 2026' },
    { value: '6', label: 'Peer-reviewed papers & arXiv preprints (2020–2026)' },
    { value: '1M+', label: 'Users reached via Care4U (acquired by Govt. of WB)' },
    { value: '$750K', label: 'Peak ARR scaling Bookopedia during undergrad' },
  ],
};

export const experiences: Experience[] = [
  {
    id: 'pvx-partners',
    company: 'PVX Partners',
    product: 'Delta — UA Analytics Copilot & Monitoring',
    role: 'Senior ML Engineer',
    type: 'Full Time',
    location: 'Singapore (Remote)',
    startDate: 'Apr. 2025',
    endDate: 'Present',
    summary:
      'Leading core agent architecture for Delta, a multi-client User Acquisition analytics copilot and autonomous daily monitoring engine over ClickHouse, alongside multimodal ad-intelligence pipelines.',
    impact: '850+ commits in 2026 · Multi-client ClickHouse SQL copilot & autonomous root-cause monitoring',
    description: [
      'Architected Delta, a multi-client natural-language-to-ClickHouse SQL analytics copilot built on FastAPI, PostgreSQL, Next.js, Langfuse, and the nanobot agent harness with strict tenant & app-scope enforcement at SQL-rewrite time.',
      'Unified disparate ad-network (Google Ads, Meta Ads) and MMP (AppsFlyer, Singular, Adjust) data models behind a neutral depth1–depth4 hierarchy abstraction and cross-provider resilient LLM routing (Anthropic → OpenAI failover).',
      'Designed the autonomous monitoring & diagnosis pipeline: deterministic anomaly screening, agentic per-insight deep dives, root-cause card merging, plain-English rewriting with numerical fidelity guards, per-client frequency tiers, and daily Slack cost/quality digests.',
      'Built multimodal VLM + LLM agents for real-time mobile-game ad commentary with reinforcement feedback loops and sub-800ms inference latency, cutting manual overhead by 4+ hours/day.',
    ],
    technologies: [
      'FastAPI',
      'ClickHouse',
      'PostgreSQL',
      'Next.js',
      'LLM Agents',
      'Langfuse',
      'SQL Rewriting',
      'VLMs',
      'Python',
    ],
    projectLink: '/projects/delta',
  },
  {
    id: 'mosaiq-ai',
    company: 'Mosaiq AI',
    product: 'KonversAI — Multi-Tenant Customer Service AI',
    role: 'Senior AI & Systems Engineer',
    type: 'Contract',
    location: 'Remote (Norway)',
    startDate: 'Feb. 2026',
    endDate: 'Present',
    summary:
      'Core systems contributor to KonversAI (konvers.ai), a multi-tenant AI customer-service, hybrid knowledge-base, and real-time voice platform running on Django, React, pgvector, Celery, and AKS.',
    impact: '1,280+ commits in 2026 · Hybrid RAG + Cohere Rerank, Voice AI & polite distributed crawling',
    description: [
      'Built hybrid knowledge-base retrieval merging bounded BM25 keyword search (top-500 chunk scoring) with pgvector semantic search and Cohere Rerank, backed by per-tenant controls and latency budgets.',
      'Engineered source-disagreement detection so assistants detect conflicting knowledge-base documents, surface exact citations in the operator inbox, and aggregate conflict telemetry in conversation summaries.',
      'Shipped real-time Voice AI capabilities on Twilio and OpenAI Live: greeting delivery on call accept, business-context injection, caller-ID callbacks, and SMS OTP caller verification.',
      'Designed fleet-wide polite web crawling and product-sync resilience: per-host pacing (1 req/s, max 2 concurrent), Redis structured host state, fleet-wide HTTP 429 exponential backoff, unreachable-host pausing, and TopBar health monitoring.',
      'Refactored core platform boundaries with add-on & document-owner registries, Shopify e-commerce tools, webhook signature verification, and Azure Key Vault secret isolation.',
    ],
    technologies: [
      'Django 5',
      'DRF',
      'React',
      'PostgreSQL / pgvector',
      'BM25 + Cohere Rerank',
      'Twilio & OpenAI Live',
      'Celery & Redis',
      'Kubernetes (AKS)',
    ],
    projectLink: '/projects/konversai',
  },
  {
    id: 'maxim-ai',
    company: 'Maxim AI',
    product: 'LLM Evaluation, Observability & Safety',
    role: 'Applied LLM Engineer',
    type: 'Full Time',
    location: 'Bangalore, India',
    startDate: 'Mar. 2024',
    endDate: 'Apr. 2025',
    summary:
      'Built automated LLM evaluation frameworks, PII protection models, developer SDKs, and adversarial red-teaming agents for production generative-AI teams.',
    impact: '90% token spend reduction · 98% PII fidelity · <200ms SDK overhead',
    description: [
      'Developed automated LLM-based evaluators using optimized Chain-of-Thought prompting and adaptive LangChain callback mechanisms, reducing evaluation token spend by 90%.',
      'Fine-tuned a LLaMA model on the AI4Privacy dataset and integrated Microsoft Presidio, achieving 98% fidelity on PII detection and anonymization.',
      'Authored the maxim-py Python SDK for structured tracing and quantitative evaluation of LLM workflows with sub-200ms latency overhead.',
      'Built autonomous AI red-teaming agents on top of the Garak framework to run systematic vulnerability assessments against generative AI deployments.',
    ],
    technologies: ['LLMs', 'LLaMA Fine-Tuning', 'LangChain', 'Presidio', 'Garak', 'Python SDK', 'AI Safety'],
  },
  {
    id: 'ab-inbev',
    company: 'Anheuser-Busch InBev',
    product: 'Global Commercial & Logistics ML',
    role: 'Data Scientist',
    type: 'Full Time',
    location: 'Bangalore, India',
    startDate: 'Aug. 2022',
    endDate: 'Mar. 2024',
    summary:
      'Researched and deployed large-scale clustering and logistics risk-prediction models across European and North American markets.',
    impact: '$2M+ market segmentation · +25% F1 gain · 2023 Pint Award',
    description: [
      'Researched and deployed unsupervised clustering models across six European markets, informing strategic commercial segmentation valued at $2M+.',
      'Developed delay-risk prediction models for US and Canada logistics, improving forecast precision and operational reliability.',
      'Re-engineered production ML pipelines to achieve a 25% F1-score improvement and measurable EBITDA uplift.',
      'Awarded the Pint Award for excellence in applied data science research and business impact delivery.',
    ],
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'SQL', 'Unsupervised ML', 'ML Pipelines'],
  },
  {
    id: 'turn-the-bus',
    company: 'Turn The Bus (NGO)',
    product: 'Multimodal EdTech RAG',
    role: 'Lead ML Engineer',
    type: 'Volunteer',
    location: 'Remote',
    startDate: 'Nov. 2022',
    endDate: 'Present',
    summary:
      'Leading open-access AI learning infrastructure for underserved students across India using multimodal retrieval over visual textbook pages.',
    impact: 'ColPali multimodal RAG over NCERT textbooks',
    description: [
      'Led research on multimodal retrieval-augmented generation (RAG) using ColPali over NCERT textbooks for automated student doubt resolution.',
      'Designed the end-to-end RAG pipeline and model-serving stack with Flask backends and React/Kotlin mobile interfaces.',
      'Integrated OpenEDX and Django resources to improve educational content accessibility and evaluation workflows.',
    ],
    technologies: ['ColPali', 'Multimodal RAG', 'Flask', 'Django', 'React', 'Kotlin', 'OpenEDX'],
  },
  {
    id: 'bluebeak-ai',
    company: 'bluebeak.ai',
    role: 'MLOps Platform Engineering Intern',
    type: 'Internship',
    location: 'Remote',
    startDate: 'Dec. 2021',
    endDate: 'Feb. 2022',
    description: [
      'Built a command-line streaming ETL tool over Apache Kafka to replicate data from source to sink databases.',
      'Containerized and deployed the pipeline on Docker and Kubernetes.',
      'Benchmarked ML prototyping frameworks (Gradio, Streamlit) and authored architecture recommendations.',
    ],
    technologies: ['Apache Kafka', 'Docker', 'Kubernetes', 'ETL', 'Python'],
  },
  {
    id: 'hsbc-intern',
    company: 'HSBC',
    role: 'Research & Development Intern',
    type: 'Internship',
    location: 'Kolkata, India',
    startDate: 'Jun. 2020',
    endDate: 'Jul. 2020',
    description: [
      'Implemented quantum amplitude estimation for Monte Carlo stock-option pricing using IBM Qiskit.',
      'Demonstrated quadratic speedup in error convergence and validated estimates against the Black-Scholes-Merton analytical model.',
    ],
    technologies: ['Qiskit', 'Quantum Computing', 'Monte Carlo', 'Python', 'Quantitative Finance'],
  },
  {
    id: 'stepswatch',
    company: 'StepsWatch',
    role: 'Machine Learning Engineer Intern',
    type: 'Internship',
    location: 'Remote',
    startDate: 'May. 2020',
    endDate: 'Jun. 2020',
    description: [
      'Built a Flask analytics backend serving visual telemetry charts to a React Native mobile client.',
      'Created a real-time facial recognition and privacy-preserving Gaussian blur video pipeline with Dlib.',
    ],
    technologies: ['Flask', 'React Native', 'Dlib', 'Computer Vision', 'Python'],
  },
  {
    id: 'lubble',
    company: 'Lubble Technology',
    role: 'Full Stack Android & Django Developer Intern',
    type: 'Internship',
    location: 'Remote',
    startDate: 'Oct. 2019',
    endDate: 'Aug. 2022',
    description: [
      'Developed a consumer Android application (Java) backed by Django REST APIs, Node.js Firebase Cloud Functions, and MySQL.',
      'Maintained asynchronous job processing pipelines using Celery and RabbitMQ.',
    ],
    technologies: ['Android (Java)', 'Django', 'Node.js', 'Firebase', 'MySQL', 'Celery', 'RabbitMQ'],
  },
];

export const publications: Publication[] = [
  {
    id: 'traceforge-2026',
    title:
      'What questions can your data answer? Evidence-Grounded Question-Answer Datasets from Process Records',
    authors: [
      'Ashraf Abdul-Muumin',
      'Himanshu Tripathi',
      'Aniruddha Chattopadhyay',
      'Md Erfan',
      'Ahmed Ryan',
      'Yuxin Zi',
      'Baaba-Yakuub Abdul-Muumin',
      'Noorbakhsh Amiri Golilarz',
      'Md Rayhanur Rahman',
      'Kaushik Roy',
    ],
    venue: 'arXiv Preprint · cs.CL (University of Alabama & PVX Partners)',
    venueShort: 'arXiv 2612.10029',
    type: 'preprint',
    year: 2026,
    month: 'Dec.',
    abstract:
      'Introduces TraceForge, a Python library and interactive web application for constructing and auditing verifiable question-answer datasets anchored in raw process records. An LLM drafts a compact reading plan, deterministic code extracts events with exact provenance, and rule-based gates verify which of five question categories (Direct, Predictive, Counterfactual, Explanatory, Clarification) the records genuinely support — demonstrated across cyber threat intelligence reports, Unitree H2 humanoid robot logs, MuJoCo trajectories, and Type-1 diabetes records.',
    keyResults: [
      'Separates LLM-proposed reading plans from deterministic evidence extraction and provenance recording.',
      'Audits 5 question classes (Direct, Predictive, Counterfactual, Explanatory, Clarification) with explicit refusal rationales when evidence is insufficient.',
      'Evaluated with domain-expert acceptance analysis across 4 heterogeneous process-record domains.',
    ],
    links: {
      arxiv: 'https://arxiv.org/abs/2612.10029',
      live: 'https://traceforge.live',
      code: 'https://github.com/chirix33/traceforge',
    },
    bibtex: `@article{abdulmuumin2026traceforge,
  title={What questions can your data answer? Evidence-Grounded Question-Answer Datasets from Process Records},
  author={Abdul-Muumin, Ashraf and Tripathi, Himanshu and Chattopadhyay, Aniruddha and Erfan, Md and Ryan, Ahmed and Zi, Yuxin and Abdul-Muumin, Baaba-Yakuub and Golilarz, Noorbakhsh Amiri and Rahman, Md Rayhanur and Roy, Kaushik},
  journal={arXiv preprint arXiv:2612.10029},
  year={2026}
}`,
  },
  {
    id: 'vouch-2026',
    title:
      'Reproducing History Is Not Enough: Intervention-Level Assurance for LLM-Generated Simulators',
    authors: [
      'Ashraf Abdul-Muumin',
      'Aniruddha Chattopadhyay',
      'Noorbakhsh Amiri Golilarz',
      'Kaushik Roy',
    ],
    venue: 'arXiv Preprint · cs.AI (University of Alabama & PVX Partners)',
    venueShort: 'arXiv 2611.31736',
    type: 'preprint',
    year: 2026,
    month: 'Nov.',
    abstract:
      'An LLM-generated simulation program can reproduce recorded history with 100% accuracy and still fail catastrophically on what-if interventions (for instance, hardcoding constants that never varied in historical logs). We introduce Vouch, an intervention-level assurance library that translates each what-if query into a structured intervention, tests whether the generated program handles that specific change, and maintains a reusable test ledger across manufacturing, IT operations, pharmacy, and loan-application workflows.',
    keyResults: [
      'Removes 97.6% of wrong what-if answers while still trusting 80.1% of all answers on Claude Haiku & Sonnet-generated simulators.',
      'Outperforms LLM-as-a-judge baselines at equal coverage across 3 program-generation platforms, 5 LLMs, and 4 operational domains.',
      'Replaces coarse whole-program pass/fail checks with per-intervention trust decisions and cached regression suites.',
    ],
    links: {
      arxiv: 'https://arxiv.org/abs/2611.31736',
    },
    bibtex: `@article{abdulmuumin2026vouch,
  title={Reproducing History Is Not Enough: Intervention-Level Assurance for LLM-Generated Simulators},
  author={Abdul-Muumin, Ashraf and Chattopadhyay, Aniruddha and Golilarz, Noorbakhsh Amiri and Roy, Kaushik},
  journal={arXiv preprint arXiv:2611.31736},
  year={2026}
}`,
  },
  {
    id: 'tool-drift-2026',
    title: 'Robust Function Calling for LLM Agents Under Interface Drift',
    authors: ['Aniruddha Chattopadhyay', 'Kanishka Halder', 'Partha Sarathi Roy'],
    venue: '2026 International Conference on Next Generation AI Systems (NGEN-AI 2026)',
    venueShort: 'NGEN-AI 2026',
    type: 'conference',
    year: 2026,
    month: 'Oct.',
    firstAuthor: true,
    abstract:
      'Tool-augmented LLM agents depend on surface-form interface text — tool descriptions, argument schemas, and candidate tool lists — that routinely drift after deployment even while underlying tool semantics stay fixed. We formalize interface drift across description, schema, and candidate-set perturbations and introduce SchemaShield-Lite, a lightweight training-free stack combining deterministic schema validation, candidate-set retry for missing tool names, and one-shot constrained repair.',
    keyResults: [
      'Raises Qwen3.5-9B accuracy from 0.717 → 0.813 on DICE-300 and 0.580 → 0.805 on BFCL-200, recovering 19/22 and 33/45 drift-induced failures with zero observed repair harms.',
      'Replicated BFCL recovery on Qwen3.5-35B-A3B (0.635 → 0.845); outperforms naive retry (0.727 on DICE, 0.610 on BFCL).',
      'Ablations isolate candidate-set distractors and missing tool names as the primary failure bottleneck; 95%+ of drift misses remain validator-visible.',
    ],
    links: {
      arxiv: 'https://arxiv.org/abs/2610.23342',
      code: 'https://github.com/AniruddhaChattopadhyay/tool-drift',
    },
    award: 'Accepted at NGEN-AI 2026 · First Author',
    bibtex: `@inproceedings{chattopadhyay2026robust,
  title={Robust Function Calling for LLM Agents Under Interface Drift},
  author={Chattopadhyay, Aniruddha and Halder, Kanishka and Roy, Partha Sarathi},
  booktitle={International Conference on Next Generation AI Systems (NGEN-AI)},
  year={2026},
  eprint={2610.23342},
  archivePrefix={arXiv}
}`,
  },
  {
    id: 'metatuning-2026',
    title:
      'Metatuning: An Empirical Study of Judge-Guided Prompt Refinement and Its Boundary Conditions',
    authors: ['Aniruddha Chattopadhyay', 'Raj Dandekar', 'Kaushik Roy'],
    venue: 'Neurosymbolic Artificial Intelligence (Vol. 2, 2026) · Extended from NeSy 2025 (pp. 957–976)',
    venueShort: 'Neurosymbolic AI ’26 / NeSy ’25',
    type: 'journal',
    year: 2026,
    month: 'Feb.',
    firstAuthor: true,
    abstract:
      'Introduces Metatuning, a judge-guided prompt-refinement loop that treats an evolving prompt and critique history as a reusable symbolic learned state, updating reasoning behavior through natural-language error diagnoses and targeted demonstrations without modifying model weights. We evaluate GPT-4o and Gemini 1.5 Flash on MATH-500 and CLEVRER, mapping both where non-differentiable feedback helps and its crisp empirical boundary conditions.',
    keyResults: [
      'Formulates judge-guided prompt refinement as non-differentiable symbolic state optimization without parameter updates.',
      'Delivers reliable gains on weaker, rule-like baselines on MATH-500.',
      'Establishes honest boundary conditions: limited additive benefit atop strong CoT/self-reflection prompts and negligible transfer to spatiotemporal video reasoning (CLEVRER).',
    ],
    links: {
      doi: 'https://doi.org/10.1177/29498732261443132',
      arxiv: 'https://arxiv.org/abs/2507.09854',
      code: 'https://github.com/AniruddhaChattopadhyay/research-metatuning',
    },
    award: 'Journal Extension of NeSy 2025 Long Paper · First Author',
    bibtex: `@article{chattopadhyay2026metatuning,
  title={Metatuning: An Empirical Study of Judge-Guided Prompt Refinement and Its Boundary Conditions},
  author={Chattopadhyay, Aniruddha and Dandekar, Raj and Roy, Kaushik},
  journal={Neurosymbolic Artificial Intelligence},
  volume={2},
  pages={29498732261443132},
  year={2026},
  doi={10.1177/29498732261443132}
}`,
  },
  {
    id: 'topic-evolution-2024',
    title: 'Tracing the Evolution of Research Topics in an Academic Genealogy Graph',
    authors: ['Deepak Kumar', 'Jiaul H. Paik', 'Plaban Kumar Bhowmick', 'Aniruddha Chattopadhyay'],
    venue: 'Social Science Research Network (SSRN 5072637)',
    venueShort: 'SSRN 2024',
    type: 'preprint',
    year: 2024,
    month: 'Dec.',
    abstract:
      'Analyzes 3.2 million publications across 275,000 researchers in an academic genealogy graph, modeling research-topic evolution via Latent Dirichlet Allocation (LDA) and quantifying inter-generational topic drift using KL-Divergence.',
    keyResults: [
      'Large-scale empirical study over 3.2M papers and 275k researchers.',
      'Demonstrated positive correlation between research-topic stability, higher h-index, and long-term academic impact.',
    ],
    links: {
      paper: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5072637',
      doi: 'https://doi.org/10.2139/ssrn.5072637',
    },
    award: 'Best M.Tech Thesis Project among 1,200 students · IIT Kharagpur',
    bibtex: `@article{kumar2024tracing,
  title={Tracing the Evolution of Research Topics in an Academic Genealogy Graph},
  author={Kumar, Deepak and Paik, Jiaul H. and Bhowmick, Plaban Kumar and Chattopadhyay, Aniruddha},
  journal={SSRN Electronic Journal},
  year={2024},
  doi={10.2139/ssrn.5072637}
}`,
  },
  {
    id: 'edutree-2020',
    title: 'EduTree: Analysis of the Academic Genealogy of Education',
    authors: [
      'Kanishka Halder',
      'Aniruddha Chattopadhyay',
      'Debarshi Kumar Sanyal',
      'Plaban Kumar Bhowmick',
      'Partha Pratim Das',
    ],
    venue: 'Proceedings of the ACM/IEEE Joint Conference on Digital Libraries (JCDL 2020)',
    venueShort: 'ACM/IEEE JCDL 2020',
    type: 'conference',
    year: 2020,
    month: 'Aug.',
    abstract:
      'Constructs EduTree, an academic genealogy graph capturing mentorship lineages and institutional influence in Education. Combines graph-theoretic centrality measures and topic modeling to surface pioneering institutions, high-impact mentors, and thematic trajectories across researcher generations.',
    keyResults: [
      'Built a multi-generation mentorship lineage graph with centrality and topic-evolution analytics.',
      'Quantified institutional pioneers and cross-generation thematic diffusion in Education research.',
    ],
    links: {
      doi: 'https://doi.org/10.1145/3383583.3398595',
      paper: 'https://dl.acm.org/doi/abs/10.1145/3383583.3398595',
    },
    bibtex: `@inproceedings{halder2020analysis,
  title={Analysis of the Academic Genealogy of Education},
  author={Halder, Kanishka and Chattopadhyay, Aniruddha and Sanyal, Debarshi Kumar and Bhowmick, Plaban Kumar and Das, Partha Pratim},
  booktitle={Proceedings of the ACM/IEEE Joint Conference on Digital Libraries (JCDL)},
  year={2020},
  doi={10.1145/3383583.3398595}
}`,
  },
];

export const ongoingResearch: OngoingResearch[] = [
  {
    id: 'qbranch',
    title: 'QBranch: Question-Driven Neurosymbolic World Models for Multi-Hop RAG',
    collaborators: 'With Prof. Kaushik Roy & Ashraf Abdul-Muumin (University of Alabama)',
    period: 'Nov. 2026 – Present',
    summary:
      'Investigating question-driven neurosymbolic knowledge graphs that incrementally anticipate reasoning bridges across streaming multi-hop corpora (HotpotQA, MuSiQue, MultiHopRAG) — contrasting question-anchored symbolic world models against OpenIE and dense retrieval.',
    tags: ['Neurosymbolic AI', 'Knowledge Graphs', 'Multi-Hop RAG', 'Path Planning'],
  },
  {
    id: 'reliable-agents',
    title: 'Self-Improving Harnesses & Verification for Deployed Tool-Using Agents',
    collaborators: 'Independent & Industry Systems Research',
    period: '2026 – Present',
    summary:
      'Bridging production failure modes observed in Delta and KonversAI with formal inference-time defenses: regression-gated harness optimization (auto-harness), schema drift repair (SchemaShield-Lite), and intervention-level assurance (Vouch).',
    tags: ['Agent Reliability', 'Harness Optimization', 'Verification', 'Tool Use'],
  },
];

export const researchThemes = [
  {
    index: '01',
    title: 'Neurosymbolic AI & Knowledge-Guided Reasoning',
    description:
      'Combining neural language models with explicit symbolic structures — graphs, schemas, critique histories, and deterministic verifiers — so reasoning stays inspectable and bounded.',
  },
  {
    index: '02',
    title: 'Inference-Time Robustness & Tool Reliability',
    description:
      'Defending deployed agents against post-deployment interface drift, distractor tools, and conflicting retrieval sources without expensive retraining loops.',
  },
  {
    index: '03',
    title: 'Verifiable Evaluation & Intervention Assurance',
    description:
      'Moving beyond aggregate pass/fail scores toward per-answer evidence provenance (TraceForge) and counterfactual intervention checks (Vouch).',
  },
  {
    index: '04',
    title: 'Production Agentic Systems at Scale',
    description:
      'Multi-tenant SQL isolation, hybrid BM25 + vector + rerank retrieval, low-latency voice pipelines, and autonomous anomaly-diagnosis workflows.',
  },
];

export const featuredProjects: Project[] = [
  {
    id: 'delta',
    title: 'Delta',
    subtitle: 'Multi-Client UA Analytics Copilot & Autonomous Monitoring Engine',
    organization: 'PVX Partners',
    role: 'Senior ML Engineer · Core Architect',
    status: 'active',
    category: 'systems',
    date: '2026 – Present',
    featured: true,
    diagramKey: 'delta',
    description:
      'A multi-client natural-language-to-ClickHouse SQL analytics copilot and autonomous daily insight engine serving mobile User Acquisition teams across Google Ads, Meta Ads, AppsFlyer, Singular, and Adjust.',
    longDescription:
      'Delta lets User Acquisition (UA) managers interrogate live campaign performance in plain English and receive audited SQL, structured tables, charts, and daily autonomous anomaly briefs. Underneath a single shared ClickHouse gold layer, Delta enforces strict per-client and per-app data isolation at SQL-rewrite time, harmonizes inconsistent ad-network and MMP hierarchies via a neutral depth1–depth4 schema contract, and guarantees uptime with a cross-provider resilient LLM fallback chain (Anthropic → OpenAI). Its monitoring engine pairs deterministic statistical screening with agentic per-insight deep dives, merges duplicate symptoms into unified root-cause cards, rewrites technical briefs into plain English without losing numerical fidelity, and attributes LLM spend per stage in Langfuse and daily Slack digests.',
    metrics: [
      { value: '857', label: 'Commits shipped in 2026' },
      { value: '5+', label: 'Ad networks & MMPs unified' },
      { value: 'D1–D4', label: 'Neutral hierarchy abstraction' },
      { value: 'SSE', label: 'Streaming copilot + async briefs' },
    ],
    highlights: [
      'SQL-rewrite tenant & app-scope isolation: every generated ClickHouse query is rewritten against middleware-supplied clientCode, network accountIds, and warehouse-derived MMP app names before execution.',
      'Neutral depth1–depth4 hierarchy & network/MMP routing: cleanly separates canonical delivery metrics (spend, impressions, clicks) from attributed cohort metrics (D1/D7/D14/D30 ROAS, retention, geo) while preventing cross-grain double counting.',
      'Autonomous root-cause monitoring: deterministic screening across 90%-spend ad sets + launch-cohort checks triggers single-trace Langfuse deep dives, merges correlated anomalies into one root-cause story, and rewrites cards into plain English.',
      'Operational maturity: per-client frequency tiers (daily, twice-weekly, weekly, on-demand), per-key tenant-scoped API auth, ResilientProvider cross-provider overload failover, and per-stage LLM cost accounting.',
    ],
    architecture: [
      {
        stage: '01 · Scope & Ingress',
        title: 'Middleware Auth & Per-Request Data Scope',
        detail:
          'FastAPI SSE backend accepts clientCode, appConfigs, and tenant-scoped API keys; non-permitted scopes fail closed with 404.',
      },
      {
        stage: '02 · Agent Harness',
        title: 'Nanobot Agent + Modular Domain Skills',
        detail:
          'Per-client workspace prompts, UA glossary skills, ClickHouse dimension rules, and ResilientProvider (Anthropic chain → OpenAI fallback).',
      },
      {
        stage: '03 · Data Guardrail',
        title: 'SQL-Rewrite Isolation Over ClickHouse Gold',
        detail:
          'Rewrites every query to enforce client_code, network_type, and MMP app_name boundaries before hitting shared ClickHouse fact tables.',
      },
      {
        stage: '04 · Autonomous Diagnosis',
        title: 'Deterministic Screen → Deep Dive → Plain-English Cards',
        detail:
          'Scheduled monitors detect ROAS/CPI/funnel shifts, run deep-dive root-cause synthesis, link exact Overview table highlights, and emit Langfuse-traced Slack digests.',
      },
    ],
    technologies: [
      'FastAPI',
      'ClickHouse',
      'PostgreSQL',
      'Next.js',
      'Nanobot Harness',
      'Anthropic & OpenAI',
      'Langfuse',
      'Alembic',
      'SSE Streaming',
    ],
  },
  {
    id: 'konversai',
    title: 'KonversAI',
    subtitle: 'Multi-Tenant AI Customer Service, Hybrid RAG & Realtime Voice Platform',
    organization: 'Mosaiq AI',
    role: 'Senior AI & Systems Engineer · Core Contributor',
    status: 'active',
    category: 'systems',
    date: '2026 – Present',
    featured: true,
    diagramKey: 'konversai',
    description:
      'Production multi-tenant customer-service platform ("AI when it’s better, humans when desired") featuring hybrid BM25 + pgvector + Cohere Rerank RAG, source-disagreement detection, real-time Twilio/OpenAI Live voice agents, and fleet-wide polite web crawling.',
    longDescription:
      'KonversAI is a full-stack multi-tenant customer-service platform built on Django 5, DRF, React, PostgreSQL with pgvector, Celery, Redis, and Azure Kubernetes Service. Across 1,280+ commits, I have engineered core retrieval, voice, crawler-resilience, and platform-boundary subsystems: hybrid search combining bounded BM25 keyword retrieval with vector similarity and Cohere Rerank; explicit source-disagreement detection that flags conflicting KB documents directly inside the operator inbox; real-time voice conversations over Twilio and OpenAI Live with business-context injection and SMS OTP caller verification; and a Redis-coordinated polite crawler with per-host rate pacing, fleet-wide HTTP 429 exponential backoff, and live TopBar sync health observability.',
    metrics: [
      { value: '1,287', label: 'Commits shipped in 2026' },
      { value: 'BM25+Vec', label: 'Hybrid search + Cohere Rerank' },
      { value: '1 req/s', label: 'Per-host polite crawl pacing' },
      { value: 'AKS', label: 'Multi-tenant K8s production' },
    ],
    highlights: [
      'Hybrid RAG & Reranking: merges top-500 bounded BM25 keyword candidates with pgvector dense retrieval and Cohere Rerank (with 400ms query guardrails and per-tenant toggles).',
      'Source Disagreement Detection: enables the assistant to detect when two knowledge-base documents contradict each other, display the conflicting sources under the answer in Inbox, and count disagreements in conversation summaries.',
      'Real-Time Voice AI: Twilio + OpenAI Live integration supporting greeting delivery on accept, business-context injection from AI preferences, caller-ID callbacks, and SMS verification codes.',
      'Polite Distributed Web Crawler & Sync Health: Redis-backed structured host state, per-host pacing (1 fetch/s, max 2 concurrent), fleet-wide 429 exponential backoff, unreachable-host pausing, and live TopBar health widget.',
      'Multi-Tenant Security & Modularity: add-on and document-owner registries, Shopify commerce tools, Lettermint webhook verification, strict tenant queryset scoping, and Azure Key Vault platform secret isolation.',
    ],
    architecture: [
      {
        stage: '01 · Omnichannel Ingress',
        title: 'Chat Widget, Email & Real-Time Voice',
        detail:
          'Embeddable multilingual widget, verified email webhooks, and Twilio + OpenAI Live voice calls with SMS OTP caller verification.',
      },
      {
        stage: '02 · Hybrid Retrieval',
        title: 'BM25 + pgvector → Cohere Rerank',
        detail:
          'Tenant-scoped hybrid search merges bounded BM25 lexical matches and vector embeddings before neural reranking.',
      },
      {
        stage: '03 · Grounding & Tools',
        title: 'Conflict Detection & Authorized Tooling',
        detail:
          'Assistant flags disagreeing sources for operators and resolves commerce/booking tool calls strictly through actor-scoped handlers.',
      },
      {
        stage: '04 · Knowledge Ingestion',
        title: 'Polite Fleet Crawler & Health Observability',
        detail:
          'Celery crawl workers enforce per-host Redis pacing and fleet-wide 429 exponential backoff, surfaced in the console TopBar.',
      },
    ],
    technologies: [
      'Django 5 & DRF',
      'React',
      'PostgreSQL / pgvector',
      'BM25 & Cohere Rerank',
      'Twilio & OpenAI Live',
      'Celery & Redis',
      'Azure AKS & Key Vault',
      'Shopify APIs',
    ],
    links: {
      website: 'https://konvers.ai',
    },
  },
  {
    id: 'auto-harness',
    title: 'auto-harness',
    subtitle: 'Self-Improving Agentic Harness with Regression-Gated Optimization',
    organization: 'Open Source',
    role: 'Creator',
    status: 'shipped',
    category: 'opensource',
    date: '2026',
    featured: true,
    diagramKey: 'auto-harness',
    description:
      'Bring your own agent and let an outer coding agent iterate overnight: mine benchmark failures, refine prompts and tools, and gate every edit against a self-maintained regression suite.',
    longDescription:
      'auto-harness operationalizes autonomous agent-harness optimization across real-world benchmarks: tau-bench (customer service), Terminal-Bench 2.0 (Harbor container coding/sysadmin), BIRD-Interact (multi-turn Postgres text-to-SQL), and BFCL (stateful multi-turn function calling). On tau-bench tasks, the closed loop improved agent performance from 0.56 to 0.78 (~40% relative gain) while maintaining a three-stage regression gate (`gating.py`) and structured persistent learnings (`workspace/learnings.md`).',
    metrics: [
      { value: '0.56 → 0.78', label: 'tau-bench score (+40% jump)' },
      { value: '4', label: 'Supported agent benchmarks' },
      { value: '3-Step', label: 'Automated regression gate' },
    ],
    highlights: [
      'Closed-loop iteration: run benchmark → mine failure traces → edit agent prompt/tools → run 3-step regression gate → record TSV telemetry & learnings.',
      'Supports tau-bench, Terminal-Bench 2.0 (Harbor/E2B/Daytona), BIRD-Interact (Google ADK), and BFCL multi-turn evaluation out of the box.',
      'Prevents benchmark overfitting through split eval-suite gating, validation score checks, and automatic suite promotion.',
    ],
    technologies: ['Python', 'LLM Agents', 'tau-bench', 'Terminal-Bench 2.0', 'BIRD-Interact', 'BFCL', 'Docker'],
    links: {
      github: 'https://github.com/AniruddhaChattopadhyay/auto-harness',
    },
  },
  {
    id: 'tool-drift',
    title: 'SchemaShield-Lite (tool-drift)',
    subtitle: 'Training-Free Validation & Repair Layer for LLM Function Calling',
    organization: 'NGEN-AI 2026 · Research Codebase',
    role: 'First Author',
    status: 'published',
    category: 'research',
    date: '2026',
    featured: true,
    diagramKey: 'tool-drift',
    description:
      'Inference-time defense recovering LLM function-calling accuracy under post-deployment description, schema, and candidate-set drift — with zero retraining and zero observed repair harms.',
    longDescription:
      'Accompanying codebase for our NGEN-AI 2026 paper (arXiv:2610.23342). Implements semantics-preserving drift generators (stale description examples, parameter renames, overlapping distractor tools), deterministic schema validation, candidate-set retry for missing tool names, and one-shot constrained repair across DICE-BENCH and BFCL slices.',
    metrics: [
      { value: '0.58 → 0.81', label: 'BFCL-200 recovery (Qwen3.5-9B)' },
      { value: '0.72 → 0.81', label: 'DICE-300 recovery (Qwen3.5-9B)' },
      { value: '0', label: 'Observed repair harms' },
    ],
    highlights: [
      'Recovers 19/22 drift misses on DICE-300 and 33/45 on BFCL-200 under a realistic non-oracle protocol.',
      'Replicated on Qwen3.5-35B-A3B (0.635 → 0.845), substantially outperforming naive retry baselines.',
      'Modular Python package separating drift perturbation generators, defense stack, semantic evaluators, and OpenRouter inference backends.',
    ],
    technologies: ['Python', 'Function Calling', 'JSON Schema', 'DICE-BENCH', 'BFCL', 'Qwen3.5', 'OpenRouter'],
    links: {
      github: 'https://github.com/AniruddhaChattopadhyay/tool-drift',
      paper: 'https://arxiv.org/abs/2610.23342',
    },
  },
  {
    id: 'llm-wiki',
    title: 'LLM Knowledge Wiki',
    subtitle: '1,316 AI/ML Bookmarks Distilled into an Interlinked Obsidian Graph',
    organization: 'Open Source',
    role: 'Author',
    status: 'shipped',
    category: 'opensource',
    date: '2023 – 2026',
    featured: true,
    description:
      'A personal, citation-grounded LLM/AI knowledge graph synthesized from 1,316 bookmarks across three years into 62 concept pages, ~2,090 wiki-links, and 202 contradiction flags.',
    longDescription:
      'Inspired by Andrej Karpathy’s LLM wiki pattern, every single one of 1,316 bookmarks saved between July 2023 and June 2026 was read, synthesized into 62 structured concept pages across 12 AI/ML categories, and cross-linked with ~2,090 Obsidian [[wiki-links]]. Every claim cites its source file, and 202 cross-source notes explicitly flag where newer findings supersede or contradict earlier claims.',
    metrics: [
      { value: '1,316', label: 'Bookmarks ingested (100%)' },
      { value: '62', label: 'Interlinked concept pages' },
      { value: '2,090', label: 'Internal wiki-links' },
      { value: '202', label: 'Contradiction / drift flags' },
    ],
    technologies: ['Obsidian', 'Knowledge Graphs', 'LLM Synthesis', 'Markdown', 'Citation Tracking'],
    links: {
      github: 'https://github.com/AniruddhaChattopadhyay/llm-wiki',
    },
  },
  {
    id: '2vid',
    title: '2Vid',
    subtitle: 'AI UGC Video Generation & Automated B-Roll Platform',
    organization: 'Founded Venture',
    role: 'Co-Founder & AI Architect',
    status: 'shipped',
    category: 'entrepreneurship',
    date: '2023 – 2025',
    featured: true,
    description:
      'End-to-end UGC video generation platform combining automated storyboarding, TTS, face-swapping, lip-syncing, VLM-guided B-roll retrieval, and Unreal Engine compositing.',
    longDescription:
      'Built an end-to-end AI video creation platform enabling brands and creators to synthesize realistic UGC videos from scripts. Engineered GPU-accelerated microservices orchestrating automated storyboarding, neural text-to-speech, facial reenactment (DeepFaceLab, Wav2Lip, OpenCV), and an automated B-roll system powered by video-understanding models (Qwen2.5-VL, Video-LLaMA) and Unreal Engine.',
    metrics: [
      { value: 'End-to-End', label: 'Script → Storyboard → Lip-sync' },
      { value: 'GPU', label: 'Accelerated microservice stack' },
    ],
    technologies: [
      'Qwen2.5-VL',
      'Video-LLaMA',
      'DeepFaceLab',
      'Wav2Lip',
      'OpenCV',
      'Unreal Engine',
      'PyTorch',
      'Microservices',
    ],
    links: {
      website: 'https://www.2vid.ai/',
    },
  },
  {
    id: 'care4u',
    title: 'Care4U',
    subtitle: 'On-Device AI Elderly Caregiver App · Acquired by Govt. of West Bengal',
    organization: 'Founded Venture (Acquired)',
    role: 'Co-Founder & ML Lead',
    status: 'acquired',
    category: 'entrepreneurship',
    date: '2017 – 2019',
    featured: true,
    description:
      'On-device TensorFlow Lite LSTM fall-detection and elderly healthcare app with emotion recognition and caregiver alerts — acquired by the Government of West Bengal and serving 1M+ users.',
    longDescription:
      'Created Care4U while at IIT Kharagpur to act as an always-on digital caregiver for elderly citizens living independently. Trained an LSTM sequence model over smartphone accelerometer and gyroscope telemetry deployed via TensorFlow Lite for low-latency on-device fall detection, paired with facial emotion recognition, medication reminders, and instant caregiver escalation. Covered by national media (India Today) and subsequently acquired by the Government of West Bengal, now serving over 1 million elderly users.',
    metrics: [
      { value: '1M+', label: 'Elderly users served' },
      { value: 'Acquired', label: 'Govt. of West Bengal' },
      { value: 'On-Device', label: 'TFLite LSTM fall detection' },
    ],
    technologies: ['TensorFlow Lite', 'LSTM', 'Android', 'Sensor Fusion', 'Computer Vision', 'Python'],
    links: {
      website:
        'https://www.indiatoday.in/education-today/news/story/iit-kharagpur-students-create-ai-mobile-app-for-elderly-which-can-become-a-digital-caregiver-1572304-2019-07-22',
      github: 'https://github.com/AniruddhaChattopadhyay/CARE4U',
    },
  },
  {
    id: 'bookopedia',
    title: 'Bookopedia & Sharp Cookie',
    subtitle: 'Used-Book Marketplace ($750K ARR) & National Digital Library Archive',
    organization: 'Founded Venture',
    role: 'Founder',
    status: 'shipped',
    category: 'entrepreneurship',
    date: '2018 – 2020',
    featured: false,
    description:
      'Founded an online used-book marketplace onboarding 300+ Kolkata College Street sellers to $750K ARR, alongside Sharp Cookie — 5,000+ study guides archived in the National Digital Library of India.',
    longDescription:
      'Founded Bookopedia during undergraduate studies at IIT Kharagpur, onboarding 300+ independent bookshops from College Street, Kolkata (Asia’s largest used-book hub) and scaling operations to $750K ARR by junior year. Alongside the marketplace, authored and published Sharp Cookie, a curated archive of IIT Kharagpur question papers and solutions distributed to 5,000+ students and now preserved open-source in the National Digital Library of India.',
    metrics: [
      { value: '$750K', label: 'Annual recurring revenue' },
      { value: '300+', label: 'College Street sellers onboarded' },
      { value: '5,000+', label: 'Sharp Cookie copies distributed' },
    ],
    technologies: ['Marketplace Operations', 'E-commerce', 'Web Engineering', 'Publishing'],
  },
];

export const awards: Award[] = [
  {
    id: 'daft-daytona',
    title: 'Daft-Daytona Hackathon — First Prize',
    organization: 'International Hackathon · San Francisco',
    date: '2025',
    description:
      'Built an AI interior-design agent using Gemini Nano Banana and Nano VLM for layout-preserving room redesigns; awarded First Prize.',
    longDescription: `At the Daft-Daytona Hackathon 2025 in San Francisco, our team tackled AI-powered interior design with a focus on practical spatial fidelity. Rather than hallucinating entirely different floor plans, we built an agent that understands room geometry and suggests style refreshes while preserving structure and flow.

Using Gemini Nano Banana paired with Nano VLM (Vision-Language Model), the agent could:

• Analyze room layouts, fixtures, and spatial relationships directly from photographs
• Generate cohesive redesign proposals while preserving room usability and architecture
• Offer multiple aesthetic directions (minimalist, modern, warm editorial) without breaking layout constraints
• Suggest budget-conscious furniture equivalents

That focus on layout-preserving utility over flashy hallucinations resonated with the judges and earned First Prize.`,
    category: 'international',
    link: 'https://www.linkedin.com/posts/daytonaio_last-week-in-san-francisco-developers-came-ugcPost-7368291001192448014-AKgF',
    images: [
      '/images/projects/daft/1756530217488.jpeg',
      '/images/projects/daft/1756530217571.jpeg',
      '/images/projects/daft/1756737458305.jpeg',
      '/images/projects/daft/1756737469161.jpeg',
    ],
    technologies: ['Gemini Nano Banana', 'Nano VLM', 'Computer Vision', 'AI Agents', 'Python'],
  },
  {
    id: 'neo4j-samba',
    title: 'Neo4j × SambaNova Hacknight — Track Winner',
    organization: 'International Hackathon · San Francisco',
    date: '2025',
    description:
      'Built a persistent graph-memory layer for coding agents combining Neo4j and SambaNova high-speed inference; won the SambaNova Track.',
    longDescription: `The Neo4j × SambaNova Hacknight brought together builders working at the intersection of graph databases and low-latency AI inference. Our winning system addressed context amnesia in coding agents — the fact that assistants routinely forget architectural decisions, repository conventions, and developer preferences across sessions.

**Neo4j Memory Graph:**
• Modeled code dependencies, module boundaries, and past decisions as connected nodes
• Captured developer style rules and project-specific invariants incrementally across sessions

**SambaNova Ultra-Fast Inference:**
• Executed real-time graph retrieval and contextual synthesis within interactive coding latency budgets
• Dynamically traversed historical decisions to ground every code suggestion

Judges highlighted the elegance of pairing structured symbolic graph memory with high-throughput inference, awarding us the SambaNova Track Prize.`,
    category: 'international',
    link: 'https://www.linkedin.com/posts/aniruddha-chattopadhyay_participated-in-the-neo4j-hackathon-hosted-activity-7366741527143849984-35G1',
    images: [
      '/images/projects/sambanova/1756368045795.jpeg',
      '/images/projects/sambanova/1756368045839.jpeg',
      '/images/projects/sambanova/1756368045893.jpeg',
    ],
    technologies: ['Neo4j', 'SambaNova', 'Graph Memory', 'Coding Agents', 'Python'],
  },
  {
    id: 'yc-overnight',
    title: 'Y Combinator Overnight Hackathon — Invited Participant',
    organization: 'Y Combinator · San Francisco',
    date: '2025',
    description:
      'Invited participant at the Y Combinator Overnight Hackathon at YC headquarters in San Francisco.',
    longDescription: `Being invited to the Y Combinator Overnight Hackathon in San Francisco brought together builders and founders for an intense 12-hour sprint from raw idea to live demo at YC HQ.

**The Experience:**
• Rapidly prototyped and shipped a working AI product overnight alongside global builders
• Received direct product and technical feedback from YC partners and alumni
• Deepened conviction around tight iteration loops, demo-first execution, and user-grounded engineering`,
    category: 'international',
    images: ['/images/projects/YC/1756005798547.jpeg'],
    technologies: ['Rapid Prototyping', 'AI Systems', 'Product Engineering'],
  },
  {
    id: 'ef-genai-2023',
    title: 'EF GenAI Hackathon — Winner',
    organization: 'Entrepreneur First · National Hackathon',
    date: '2023',
    description:
      'Built a multilingual prompt-to-video engine with intelligent image selection and sentiment-matched BGM; won among 200+ participants.',
    longDescription: `At the Entrepreneur First GenAI Hackathon (2023), we built an end-to-end prompt-to-video engine transforming natural-language narratives into finished multilingual videos.

*Intelligent Visual Grounding:* Analyzed script semantics to select and generate cohesive scene imagery matching tone and subject matter.

*Sentiment-Matched Background Music:* Tracked emotional arcs across the script to match tempo and musical mood to scene transitions.

*Multilingual Synthesis:* Native multilingual text-to-speech and synchronized subtitles out of the box.

Winning first place out of 200+ participants directly inspired our subsequent work on 2Vid.`,
    category: 'national',
    link: 'https://www.linkedin.com/posts/stellaris-venture-partners_input-36-hours-150-participants-output-activity-7074019291041300482-4QXH',
    technologies: ['Generative AI', 'Multimodal Pipelines', 'NLP', 'Audio Processing', 'Python'],
  },
  {
    id: 'pint-award-2023',
    title: 'Pint Award for Research & Impact Excellence',
    organization: 'Anheuser-Busch InBev',
    date: '2023',
    description:
      'Recognized for data-science research excellence and measurable commercial impact across European market segmentation and North American logistics ML.',
    category: 'industry',
  },
  {
    id: 'best-mtech-thesis',
    title: 'Best M.Tech Thesis Project Award',
    organization: 'IIT Kharagpur',
    date: '2022',
    description:
      'Awarded Best Master’s Thesis Project among a graduating cohort of 1,200 students (advised by Prof. Plaban Kumar Bhowmick, Head, Dept. of AI).',
    category: 'academic',
  },
  {
    id: 'vesaithon-2019',
    title: 'vesAIthon — Winner',
    organization: 'National Hackathon',
    date: '2019',
    description:
      'Built Care4U, an AI-driven elderly healthcare app with real-time fall detection, emotion recognition, and caregiver chatbot; later acquired by Govt. of West Bengal.',
    category: 'national',
    link: 'https://github.com/AniruddhaChattopadhyay/My-Files/blob/master/Hackathons/vesAIthon%20hackathon.pdf',
  },
  {
    id: 'hsbc-ai-2018',
    title: 'HSBC AI Hackathon — 1st Place',
    organization: 'HSBC · National Hackathon',
    date: '2018',
    description:
      'Built a medical conversational AI combining MLP networks and a Neo4j symptom-disease graph; ranked 1st among 98 teams.',
    category: 'national',
    link: 'https://github.com/AniruddhaChattopadhyay/My-Files/blob/master/Hackathons/HSBC_Hackathon.pdf',
  },
  {
    id: 'dept-rank-2',
    title: 'Department Rank 2 & Top-10% Department Change',
    organization: 'IIT Kharagpur',
    date: '2018 – 2019',
    description:
      'Secured a top-10% department change in year one and held Department Rank 2 while completing a CS Minor and AI Micro-Specialization.',
    category: 'academic',
  },
  {
    id: 'isc-12th-excellence',
    title: 'ISC 12th Board Examination — All India Rank 8 (97.5%)',
    organization: 'CISCE',
    date: '2016',
    description:
      'Scored 97.5% nationally — Ranked 1st in District, 3rd in West Bengal, and All India Rank 8.',
    category: 'academic',
  },
];

export const education = {
  institution: 'Indian Institute of Technology, Kharagpur',
  period: '2017 – 2022',
  degrees: [
    'B.Tech (Honours) in Engineering Product Design and Manufacturing',
    'M.Tech in Design and Quality Engineering (Industrial Electronics Vertical)',
  ],
  cgpa: '8.66 / 10.0',
  minor: 'Minor in Computer Science & Engineering (8.74 / 10)',
  specialization: 'Micro-Specialization in Artificial Intelligence & Applications (9.31 / 10)',
  advisor: 'Prof. Plaban Kumar Bhowmick (Head, Department of Artificial Intelligence, IIT Kharagpur)',
  thesis: 'Academic genealogy and research-topic evolution across 3.2M papers & 275k researchers — Best M.Tech Thesis Award among 1,200 students.',
  coursework: [
    'Programming & Data Structures',
    'Design & Analysis of Algorithms',
    'Computer Architecture & Operating Systems',
    'High Performance Parallel Programming',
    'Artificial Intelligence: Foundations & Applications',
    'Machine Learning Foundations & Applications',
    'Big Data Processing',
    'Linear Algebra for AI & ML',
    'Image Processing',
    'Computational Foundations of Cyber-Physical Systems',
    'Data Analytics',
    'ML for Earth System Sciences',
  ],
};

export const technicalStack = [
  {
    group: 'Agentic & LLM Systems',
    items: [
      'LLM Agents & Tool Use',
      'Hybrid RAG (BM25 + pgvector + Rerank)',
      'SQL-Rewrite Guardrails',
      'Prompt & Harness Optimization',
      'Neurosymbolic AI & Knowledge Graphs',
      'LLM Evaluation & Red-Teaming',
      'Langfuse & OpenTelemetry',
      'Twilio & OpenAI Live Voice',
    ],
  },
  {
    group: 'Machine Learning & Multimodal',
    items: [
      'PyTorch',
      'Vision-Language Models (VLMs)',
      'ColPali Multimodal Retrieval',
      'LLaMA Fine-Tuning & LoRA',
      'Reinforcement Feedback Loops',
      'TensorFlow Lite (Edge ML)',
      'Scikit-learn & XGBoost',
      'OpenCV & Audio/Video Pipelines',
    ],
  },
  {
    group: 'Backend, Data & Infrastructure',
    items: [
      'Python & FastAPI',
      'Django 5 & DRF',
      'ClickHouse & PostgreSQL',
      'Celery, Redis & Kafka',
      'TypeScript, React & Next.js',
      'Docker & Kubernetes (AKS)',
      'Azure Key Vault & CI/CD',
      'Neo4j Graph DB',
    ],
  },
];
