const STAGES = [
  {
    id: 1,
    shortTitle: "Social Media",
    title: "Social Media & Citizen Journalism",
    timeframe: "Instantaneous (seconds to minutes)",
    theme: {
      accent: "#ea580c",
      accentText: "#9a3412",
      bg: "#fff7ed",
      border: "#fdba74",
      badgeBg: "#ffedd5"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="28" width="54" height="36" rx="4" stroke="#ea580c" stroke-width="2.5" fill="#ffffff"/>
        <path d="M12 68h70" stroke="#ea580c" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="88" cy="24" r="9" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
        <circle cx="102" cy="40" r="7" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
        <circle cx="86" cy="54" r="6" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
        <rect x="28" y="36" width="38" height="4" rx="2" fill="#fdba74"/>
        <rect x="28" y="44" width="26" height="4" rx="2" fill="#fed7aa"/>
        <rect x="28" y="52" width="32" height="4" rx="2" fill="#fed7aa"/>
      </svg>
    `,
    characteristics:
      "Instant, unfiltered reactions, live streams, and diverse eyewitness perspectives. Carries the highest velocity of misinformation, algorithmic trend manipulation, and fragmented breaking-news snippets.",
    examples: [
      { label: "X", url: "https://x.com" },
      { label: "TikTok (live and citizen reporting)", url: "https://www.tiktok.com" },
      { label: "Instagram", url: "https://www.instagram.com" },
      { label: "Discord", url: "https://discord.com" },
      { label: "Mastodon", url: "https://joinmastodon.org" },
      { label: "Reddit", url: "https://www.reddit.com" }
    ],
    evaluation: {
      lateral: [
        { label: "Verify the entity", text: "Who is this account or author outside of this platform?" },
        { label: "Cross-check", text: "Search the claim across multiple established news outlets." }
      ],
      critical: [
        { label: "Emotional check", text: "Does this trigger strong emotion or rely on algorithmic outrage?" },
        { label: "AI markers", text: "Are there visual, audio, or textual signs of undisclosed AI-generated media (deepfakes, synthetic voiceovers, or recycled footage)?" }
      ]
    }
  },
  {
    id: 2,
    shortTitle: "Digital News",
    title: "Digital News & Traditional Broadcast",
    timeframe: "Hours to days",
    theme: {
      accent: "#d97706",
      accentText: "#92400e",
      bg: "#fffbeb",
      border: "#fcd34d",
      badgeBg: "#fef3c7"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="42" y="12" width="36" height="66" rx="6" stroke="#d97706" stroke-width="2.5" fill="#ffffff"/>
        <rect x="48" y="22" width="24" height="16" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <rect x="48" y="44" width="24" height="3.5" rx="1.5" fill="#fcd34d"/>
        <rect x="48" y="51" width="18" height="3.5" rx="1.5" fill="#fde68a"/>
        <rect x="48" y="58" width="22" height="3.5" rx="1.5" fill="#fde68a"/>
        <rect x="18" y="30" width="20" height="12" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <rect x="82" y="46" width="20" height="12" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      </svg>
    `,
    characteristics:
      "Rapid verification, reporting, and editorial fact-checking by professional newsrooms. Initial perspectives emerge, establishing broader context and continuously updating facts as stories unfold.",
    examples: [
      { label: "BBC News", url: "https://www.bbc.co.uk/news" },
      { label: "The Guardian", url: "https://www.theguardian.com" },
      { label: "Associated Press (AP)", url: "https://apnews.com" },
      { label: "Reuters", url: "https://www.reuters.com" },
      { label: "The New York Times", url: "https://www.nytimes.com" },
      { label: "Al Jazeera", url: "https://www.aljazeera.com" }
    ],
    evaluation: {
      lateral: [
        { label: "Check editorial standards", text: "Does the outlet follow recognised journalistic guidelines and publish corrections?" },
        { label: "Triangulate", text: "Compare coverage across outlets with different editorial viewpoints to separate confirmed facts from framing." }
      ],
      critical: [
        { label: "Source transparency", text: "Are named eyewitnesses, official records, or primary data cited, rather than vague 'sources say' claims?" },
        { label: "AI markers", text: "Look for disclosures of AI-assisted summaries, automated headlines, or synthetic stock imagery." }
      ]
    }
  },
  {
    id: 3,
    shortTitle: "Podcasts & Newsletters",
    title: "Specialised Podcasts & Newsletters",
    timeframe: "Within a week",
    theme: {
      accent: "#65a30d",
      accentText: "#3f6212",
      bg: "#f7fee7",
      border: "#bef264",
      badgeBg: "#ecfccb"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="44" y="18" width="16" height="30" rx="8" fill="#ecfccb" stroke="#65a30d" stroke-width="2.5"/>
        <path d="M36 42a16 16 0 0 0 32 0" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M52 58v12M42 70h20" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="76" y="28" width="28" height="22" rx="3" fill="#ffffff" stroke="#65a30d" stroke-width="2"/>
        <path d="M76 32l14 9 14-9" stroke="#65a30d" stroke-width="2" stroke-linejoin="round"/>
        <path d="M26 28c-4 5-4 13 0 18M20 23c-7 8-7 20 0 28" stroke="#84cc16" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    characteristics:
      "Focused exploration of specific angles by subject-matter experts, journalists, or dedicated investigative audio series. Delivers targeted commentary, thematic framing, and conversational deep dives for engaged audiences.",
    examples: [
      { label: "Money Talks (The Economist)", url: "https://www.economist.com/podcasts" },
      { label: "FT Alphaville", url: "https://www.ft.com/alphaville" },
      { label: "Unhedged (Financial Times)", url: "https://www.ft.com/unhedged" },
      { label: "The Media Show (BBC Radio 4)", url: "https://www.bbc.co.uk/programmes/b00dv9hq" },
      { label: "Cleaning Up", url: "https://www.cleaningup.live" }
    ],
    evaluation: {
      lateral: [
        { label: "Check credentials", text: "What qualifies this host or writer to analyse this specific topic?" },
        { label: "Seek critiques", text: "What do independent experts or detractors say about their reasoning?" }
      ],
      critical: [
        { label: "Funding", text: "Who sponsors this show or funds the newsletter?" },
        { label: "AI framing", text: "If the creator uses AI tools to summarise complex events or generate transcripts, have they verified the original context?" }
      ]
    }
  },
  {
    id: 4,
    shortTitle: "Longform Media",
    title: "Longform Journalism & Investigative Reports",
    timeframe: "Within a month",
    theme: {
      accent: "#059669",
      accentText: "#065f46",
      bg: "#ecfdf5",
      border: "#6ee7b7",
      badgeBg: "#d1fae5"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="34" y="14" width="52" height="62" rx="4" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>
        <rect x="42" y="22" width="36" height="4" rx="2" fill="#059669"/>
        <rect x="42" y="30" width="36" height="3" rx="1.5" fill="#6ee7b7"/>
        <rect x="42" y="36" width="32" height="3" rx="1.5" fill="#a7f3d0"/>
        <rect x="42" y="45" width="36" height="20" rx="2" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
        <path d="M46 61l8-8 6 6 6-5 8 7H46z" fill="#059669" fill-opacity="0.35"/>
      </svg>
    `,
    characteristics:
      "Comprehensive, multi-source investigative reporting and extended feature writing. Incorporates historical context, policy implications, and nuanced narrative framing that goes well beyond daily news cycles.",
    examples: [
      { label: "ProPublica", url: "https://www.propublica.org" },
      { label: "The Atlantic", url: "https://www.theatlantic.com" },
      { label: "The New Yorker", url: "https://www.newyorker.com" },
      { label: "Harper's Magazine", url: "https://harpers.org" },
      { label: "The Economist 1843 Magazine", url: "https://www.economist.com/1843" }
    ],
    evaluation: {
      lateral: [
        { label: "Follow the evidence", text: "Does the piece link to primary documents, datasets, or court records you can inspect yourself?" },
        { label: "Track the record", text: "Look up the journalist's and publication's investigative history." }
      ],
      critical: [
        { label: "Narrative vs. data", text: "Is an engaging personal anecdote masking limited or cherry-picked evidence?" },
        { label: "AI as a tool", text: "If you use AI to condense a long read, double-check that nuance, caveats, and counterarguments were not stripped out." }
      ]
    }
  },
  {
    id: 5,
    shortTitle: "Grey Literature",
    title: "Grey Literature",
    timeframe: "1–3 months",
    theme: {
      accent: "#0d9488",
      accentText: "#115e59",
      bg: "#f0fdfa",
      border: "#5eead4",
      badgeBg: "#ccfbf1"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="16" width="80" height="50" rx="4" fill="#ffffff" stroke="#0d9488" stroke-width="2.5"/>
        <path d="M52 66v8M68 66v8M42 74h36" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="36" cy="32" r="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
        <path d="M36 24v8h8" stroke="#0d9488" stroke-width="1.5"/>
        <rect x="52" y="26" width="12" height="12" rx="1" fill="#5eead4"/>
        <rect x="68" y="22" width="12" height="16" rx="1" fill="#0d9488" fill-opacity="0.7"/>
        <path d="M30 56c12-10 24-4 36-10s16-8 24-6" stroke="#0d9488" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    characteristics:
      "Government and NHS reports, parliamentary papers, think-tank briefings, theses, preprints, clinical trial registries, and conference materials produced outside commercial publishing. May be more current than peer-reviewed research, though online availability can be temporary (e.g., reports moved or archived).",
    examples: [
      { label: "GOV.UK Research & Statistics", url: "https://www.gov.uk/search/research-and-statistics" },
      { label: "UK Parliament Publications", url: "https://www.parliament.uk/business/publications/" },
      { label: "NHS England Publications", url: "https://www.england.nhs.uk/publications/" },
      { label: "arXiv (preprints)", url: "https://arxiv.org" },
      { label: "EThOS (UK doctoral theses)", url: "https://ethos.bl.uk" }
    ],
    evaluation: {
      lateral: [
        { label: "Identify the producer", text: "Organisations and think tanks may hold political, commercial, or social agendas that shape their findings." },
        { label: "Check publication status", text: "Is this a draft, working paper, or preprint that has not yet passed peer review?" }
      ],
      critical: [
        { label: "Permanence & provenance", text: "Save stable citations or PDFs, as grey literature URLs frequently disappear." },
        { label: "AI verification", text: "AI summaries frequently cite unreviewed preprints or advocacy briefs as settled fact; verify peer-review status directly." }
      ]
    }
  },
  {
    id: 6,
    shortTitle: "Scholarly Journals",
    title: "Scholarly Journals & Peer-Reviewed Studies",
    timeframe: "3–12+ months",
    theme: {
      accent: "#2563eb",
      accentText: "#1e40af",
      bg: "#eff6ff",
      border: "#93c5fd",
      badgeBg: "#dbeafe"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="60" width="80" height="11" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <rect x="28" y="48" width="68" height="11" rx="3" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
        <rect x="22" y="36" width="64" height="11" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <rect x="34" y="24" width="54" height="11" rx="3" fill="#2563eb" fill-opacity="0.85" stroke="#1e40af" stroke-width="2"/>
        <circle cx="92" cy="20" r="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <path d="M90 20l1.5 1.5 3-3" stroke="#1e40af" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    characteristics:
      "Methodologically rigorous, peer-reviewed studies authored by academic researchers and scientists. Empirically grounded and structured to test hypotheses, replicate findings, and build scholarly consensus.",
    examples: [
      { label: "Nature", url: "https://www.nature.com" },
      { label: "Journal of Clinical Oncology", url: "https://ascopubs.org/journal/jco" },
      { label: "American Journal of Sociology", url: "https://www.journals.uchicago.edu/toc/ajs/current" },
      { label: "JSTOR", url: "https://www.jstor.org" },
      { label: "ScienceDirect", url: "https://www.sciencedirect.com" },
      { label: "DOAJ (Open-Access Journals)", url: "https://doaj.org" }
    ],
    evaluation: {
      lateral: [
        { label: "Trace the claim", text: "Follow the central finding back to the original dataset or methodology." },
        { label: "Check affiliations", text: "Does the author have an established track record in this discipline?" }
      ],
      critical: [
        { label: "Methodology & conflicts", text: "Review sample sizes, limitations, and declared funding or conflicts of interest." },
        { label: "AI as a tool", text: "If using an AI research assistant to map literature or extract findings, verify every citation and conclusion against the original paper." }
      ]
    }
  },
  {
    id: 7,
    shortTitle: "Books & Monographs",
    title: "Authoritative Books & Definitive Monographs",
    timeframe: "Years (12+ months to decades)",
    theme: {
      accent: "#7c3aed",
      accentText: "#5b21b6",
      bg: "#f5f3ff",
      border: "#c4b5fd",
      badgeBg: "#ede9fe"
    },
    svg: `
      <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M60 22c-12-6-28-6-40 0v46c12-6 28-6 40 0 12-6 28-6 40 0V22c-12-6-28-6-40 0z" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M60 22v46" stroke="#7c3aed" stroke-width="2.5"/>
        <path d="M46 19v22l4-3 4 3V19" fill="#7c3aed"/>
        <rect x="28" y="34" width="22" height="3" rx="1.5" fill="#c4b5fd"/>
        <rect x="28" y="42" width="22" height="3" rx="1.5" fill="#ddd6fe"/>
        <rect x="28" y="50" width="16" height="3" rx="1.5" fill="#ddd6fe"/>
        <rect x="70" y="34" width="22" height="18" rx="2" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
      </svg>
    `,
    characteristics:
      "Multi-perspective overviews, detailed historical records, and theoretical framework building. Benefits from hindsight, extensive scholarly critique, editorial oversight, and comprehensive revision.",
    examples: [
      { label: "Oxford University Press (Academic)", url: "https://global.oup.com/academic/" },
      { label: "Cambridge University Press (Academic)", url: "https://www.cambridge.org/academic" }
    ],
    evaluation: {
      lateral: [
        { label: "Find consensus", text: "Search for academic book reviews in scholarly databases to see how peers received the work." },
        { label: "Check publisher", text: "Distinguish between university presses (which peer-review manuscripts) and commercial trade publishers." }
      ],
      critical: [
        { label: "Theoretical lens", text: "What framework or perspective is the author using to interpret historical evidence?" },
        { label: "Evolution over time", text: "How has hindsight shifted the understanding of events compared with early news reports?" }
      ]
    }
  }
];

let activeStageIndex = 0;
let activeTab = "characteristics";

const timelineTrack = document.getElementById("timeline-track");
const colourLegend = document.getElementById("colour-legend");
const stageDetail = document.getElementById("stage-detail");
const stageCounter = document.getElementById("stage-counter");
const prevBtn = document.getElementById("prev-stage-btn");
const nextBtn = document.getElementById("next-stage-btn");
const whyMattersBtn = document.getElementById("why-matters-btn");
const whyMattersPanel = document.getElementById("why-matters-panel");
const whyMattersChevron = document.getElementById("why-matters-chevron");

// Toggle "Why this matters" rationale panel
whyMattersBtn.addEventListener("click", () => {
  const isExpanded = whyMattersBtn.getAttribute("aria-expanded") === "true";
  whyMattersBtn.setAttribute("aria-expanded", String(!isExpanded));
  whyMattersPanel.classList.toggle("hidden");
  whyMattersChevron.classList.toggle("rotate-180");
});

function renderTrack() {
  timelineTrack.innerHTML = STAGES.map((stage, index) => {
    const isSelected = index === activeStageIndex;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isSelected}"
        data-index="${index}"
        style="--stage-bg: ${stage.theme.bg}; --stage-accent: ${stage.theme.accent};"
        class="stage-card"
      >
        <span
          class="stage-badge"
          style="background-color: ${stage.theme.badgeBg}; color: ${stage.theme.accentText};"
        >
          ${stage.id}
        </span>
        <div class="stage-icon">${stage.svg}</div>
        <span class="stage-short-title">${stage.shortTitle}</span>
        <span class="stage-timeframe-small">${stage.timeframe}</span>
      </button>
    `;
  }).join("");

  colourLegend.innerHTML = STAGES.map((stage, index) => {
    const opacity = index === activeStageIndex ? "1" : "0.45";
    return `<div class="legend-segment" style="background-color: ${stage.theme.accent}; opacity: ${opacity};"></div>`;
  }).join("");

  timelineTrack.querySelectorAll(".stage-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStageIndex = Number(btn.dataset.index);
      render();
    });
  });
}

function renderTabContent(stage) {
  if (activeTab === "characteristics") {
    return `
      <div class="fade-in">
        <p class="characteristics-text">${stage.characteristics}</p>
      </div>
    `;
  }

  if (activeTab === "examples") {
    return `
      <div class="fade-in">
        <ul class="examples-grid">
          ${stage.examples
            .map(
              (ex) => `
              <li>
                <a
                  href="${ex.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="example-link"
                >
                  <span>${ex.label}</span>
                  <svg class="external-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </li>
            `
            )
            .join("")}
        </ul>
      </div>
    `;
  }

  return `
    <div class="fade-in evaluation-grid">
      <div class="evaluation-card">
        <h4>Lateral Reading (Investigate the Source)</h4>
        <ul class="evaluation-list">
          ${stage.evaluation.lateral
            .map(
              (tip) => `<li><strong>${tip.label}:</strong> ${tip.text}</li>`
            )
            .join("")}
        </ul>
      </div>
      <div class="evaluation-card">
        <h4>Critical &amp; AI Evaluation</h4>
        <ul class="evaluation-list">
          ${stage.evaluation.critical
            .map(
              (tip) => `<li><strong>${tip.label}:</strong> ${tip.text}</li>`
            )
            .join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderDetail() {
  const stage = STAGES[activeStageIndex];
  stageDetail.style.borderColor = stage.theme.border;

  stageDetail.innerHTML = `
    <div class="detail-banner" style="background-color: ${stage.theme.bg};">
      <div class="detail-icon" style="border-color: ${stage.theme.border};">
        ${stage.svg}
      </div>
      <div class="detail-meta">
        <div class="detail-badges">
          <span class="detail-stage-pill" style="background-color: ${stage.theme.badgeBg}; color: ${stage.theme.accentText};">
            Stage ${stage.id} of ${STAGES.length}
          </span>
          <span class="detail-time-pill">
            ${stage.timeframe}
          </span>
        </div>
        <h2 class="detail-title">${stage.title}</h2>
      </div>
    </div>

    <div class="detail-tabs" role="tablist" aria-label="Stage details">
      ${[
        { id: "characteristics", label: "Characteristics" },
        { id: "examples", label: "Examples" },
        { id: "evaluation", label: "Evaluation Tips" }
      ]
        .map(
          (tab) => `
          <button
            type="button"
            role="tab"
            data-tab="${tab.id}"
            aria-selected="${activeTab === tab.id}"
            style="--active-accent: ${stage.theme.accent}; --active-text: ${stage.theme.accentText};"
            class="tab-btn"
          >
            ${tab.label}
          </button>
        `
        )
        .join("")}
    </div>

    <div class="detail-body">
      ${renderTabContent(stage)}
    </div>
  `;

  stageDetail.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      renderDetail();
    });
  });
}

function render() {
  stageCounter.textContent = `Stage ${activeStageIndex + 1} of ${STAGES.length}`;
  prevBtn.disabled = activeStageIndex === 0;
  nextBtn.disabled = activeStageIndex === STAGES.length - 1;
  renderTrack();
  renderDetail();
}

prevBtn.addEventListener("click", () => {
  if (activeStageIndex > 0) {
    activeStageIndex--;
    render();
  }
});

nextBtn.addEventListener("click", () => {
  if (activeStageIndex < STAGES.length - 1) {
    activeStageIndex++;
    render();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && activeStageIndex > 0) {
    activeStageIndex--;
    render();
  } else if (e.key === "ArrowRight" && activeStageIndex < STAGES.length - 1) {
    activeStageIndex++;
    render();
  }
});

render();