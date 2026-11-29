// Single source of truth for the homepage, project chambers, ziggurat section
// navigation, contact routes, and generated public metadata.

import deadChannelFilm from './deadChannelFilm.json' with { type: 'json' };
import { deadChannelArchived } from './deadChannelPublication.js';

const contactEmail = 'matasergio741@gmail.com';

export const buildMailto = (subject, body) =>
  `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`;

export const siteMeta = {
  name: 'The Ziggurat',
  owner: 'Sergio Mata',
  role: 'Creative Technologist & AI Builder',
  tagline: 'Human flaws. Machine leverage. Public proof.',
  title: 'Sergio Mata | Creative Technologist & AI Builder',
  description:
    'Creative Technologist & AI Builder in Los Angeles. Custom software, interactive experiences, prototypes and creative tools, with tested browser-game and media work. Open to commissions and agency overflow.',
  heroHeadline: 'I turn ambitious ideas into software and interactive experiences.',
  heroSummary:
    'I help founders and creative teams build custom tools, playable demos, cinematic web experiences and original sound. I direct AI agents across implementation and production, then review, test and refine the result.',
  commissionCta: 'Tell me what you want to build',
  workCta: 'Explore the work',
  contactHeading: 'What do you want to bring to life?',
  contactGuidance:
    'Send the idea, who it is for, what needs to work, and your timeline. We can define a focused paid first step with a clear deliverable and quote.',
  publicUrl: 'https://ziggurat.pages.dev',
  socialPreviewUrl: 'https://ziggurat.pages.dev/media/shoot-the-moon/og-home-1200x630.jpg',
  socialPreviewAlt:
    'Shoot the Moon, a 3D lunar strategy game by Sergio Mata: a warhead trailing its exhaust across the lit edge of the Moon',
  preferredInterpretation:
    'A creative-technologist portfolio with engineering evidence. Sergio Mata directs AI-assisted software and creative production, owns the decisions and validation, and shows working results.',
  purpose:
    'Show working software and creative projects, explain Sergio Mata’s ownership and testing, and help founders and creative teams scope a paid commission or agency-overflow task.',
  availability: 'Open to scoped commissions and agency overflow.',
  serviceArea: 'Los Angeles / remote',
  email: contactEmail,
  contactHref: buildMailto('Commission inquiry for Sergio', `Hi Sergio,

I would like to discuss a project.

The idea:

Who it is for:

What needs to work:

Timeline:

Links, assets or access available:
`),
  githubUrl: 'https://github.com/mataindustries',
  // Only set these once a verified, current destination exists.
  linkedinUrl: null,
  resumeUrl: null,
};

// Routes with a `summary` are the fixed-scope build offers shown as cards in the contact
// section. The rest render as plain email routes.
export const contactRoutes = [
  {
    id: 'launch-polish',
    label: 'Launch Polish Sprint',
    summary:
      'A focused pass on an existing demo or web experience: responsive layout, motion, interaction and presentation, checked at agreed screen sizes. Send the link, rough edges, deadline and ready assets/access. We agree the deliverable and quote first; a 48-hour turnaround depends on a confirmed small scope and everything being ready.',
    action: 'Scope a polish sprint',
    subject: 'Launch Polish Sprint for Sergio',
    body: `Hi Sergio,

I would like to scope a Launch Polish Sprint and receive a quote.

Product link:

What feels unfinished:

Audience and required behavior:

Ready assets and access:

Launch or demo date:

If a 48-hour turnaround is possible for this scope, please confirm after review.
`,
  },
  {
    id: 'ai-build',
    label: 'Prototype / Tool Sprint',
    summary:
      'One working prototype, custom tool or AI-assisted workflow with agreed acceptance checks and a handoff. Send the idea, audience, required behavior, stack and timeline. We define a paid first step and quote after reviewing the scope.',
    action: 'Scope a prototype or tool',
    subject: 'AI Build Sprint for Sergio',
    body: `Hi Sergio,

I would like to scope a prototype or custom tool and receive a quote.

The feature, prototype or workflow:

Who it is for:

What done looks like:

Stack and timeline:

Existing tools, sample inputs and available access:
`,
  },
  {
    id: 'sonic-production',
    label: 'Original Sound & Sonic Identity',
    summary:
      'Custom instrumental soundtracks, sonic logos, jingles and sound design for films, games or product launches. Share the intended feeling, audience, duration and picture or references. We agree a paid scope, revision allowance and usage terms before production.',
    action: 'Scope an original sound project',
    subject: 'Original sound project with Sergio',
    body: `Hi Sergio,

I would like to discuss an original sound project.

Project and audience:
Mood or musical direction:
Duration and delivery format:
Picture or references:
Intended use and rights needed:
Timeline:
`,
  },
  {
    id: 'creative-production',
    label: 'Interactive experiences, cinematic launch work & data visualization',
    subject: 'Creative production inquiry for Sergio',
    body: `Hi Sergio,

I would like to discuss an interactive experience, cinematic launch project or data-driven visualization.

Project and audience:

What the audience should see, hear or do:

Available assets or data:

Delivery format and timeline:
`,
  },
  {
    id: 'overflow',
    label: 'Agency overflow / frontend implementation',
    subject: 'Agency overflow work for Sergio',
    body: `Hi Sergio,

I am looking for implementation help on an existing project.

Project link and audience:

Stack:

Work needed:

Acceptance criteria and handoff:

Available assets and access:

Timeline:

Please suggest a focused first task and quote after reviewing the scope.
`,
  },
].map((route) => ({ ...route, href: buildMailto(route.subject, route.body) }));

export const implementationServices = [
  {
    title: 'Interactive demos & launch experiences',
    description:
      'Playable browser concepts, cinematic web presentation and launch polish.',
  },
  {
    title: 'Custom tools & AI workflows',
    description:
      'Focused prototypes, creative tools and reviewed workflows with clear inputs and outputs.',
  },
  {
    title: 'Original audio & sonic identity',
    description:
      'Custom scores, sonic logos and procedural sound design for product films, interactive experiences and games; scoped usage terms for each commission.',
  },
  {
    title: 'Frontend implementation & agency overflow',
    description:
      'Responsive interfaces, interaction fixes and a defined task delivered into an existing project.',
  },
];

export const processSteps = [
  {
    title: 'Find the real problem',
    body: 'Start with the workflow, constraint or failure that is actually costing someone time.',
  },
  {
    title: 'Specify the behavior',
    body: 'Define what should happen, what must not change and how success will be tested.',
  },
  {
    title: 'Use the right model for the job',
    body: 'Give coding agents narrow, testable work instead of asking one model to own the whole product.',
  },
  {
    title: 'Verify before it ships',
    body: 'Run the tests, inspect the output and keep the evidence.',
  },
];

export const processEvidence =
  'Shoot the Moon reached 576 passing unit tests before feature freeze.';

// Tiers, in display order: flagship > major > supporting > lab > archived. An
// `archived` project keeps its public case study but has no showcase and publishes no
// media. `archive` projects stay in source for reference but never render or export
// publicly.
export const projectTiers = ['flagship', 'major', 'supporting', 'lab', 'archived', 'archive'];

// DEAD CHANNEL's approved film-mode media and social card, kept verbatim. Archived mode
// (deadChannelPublication.json) leaves them out; film mode restores them.
const deadChannelFilmRelease = {
  // Approved release media is staged separately from the public Git repository.
  // The film path holds the unchanged master bytes; keep it ignored by Git.
  media: {
    width: deadChannelFilm.width,
    height: deadChannelFilm.height,
    tone: 'channel',
    privateReview: false,
    poster: {
      webp: '/media/dead-channel/poster-1280.webp',
      jpg: '/media/dead-channel/poster-1280.jpg',
    },
    alt: 'A field scanner with a glitching readout in the dark, apparently empty hall of an abandoned aerospace plant',
    loop: '/media/dead-channel/loop-8s-1280.mp4',
    reel: '/media/dead-channel/film-22s-1280x720p60.mp4',
    captions: '/media/dead-channel/captions-en.vtt',
    reelTitle: 'Dead Channel · watch with sound',
    watchLabel: 'Watch with sound',
    playWithSound: true,
    caption: `● TX ACTIVE · sound off: an empty building · ${deadChannelFilm.duration} s`,
    contentNote: 'Horror-comedy · sudden loud sounds near the end · best with headphones',
  },
  socialPreview: {
    url: `${siteMeta.publicUrl}/media/dead-channel/og-1200x630.jpg`,
    alt: 'Dead Channel: a field scanner reads zero entities and Discoverable: Everyone in an empty aerospace plant.',
  },
};

export const projects = [
  {
    id: 'shoot-the-moon',
    name: 'Shoot the Moon',
    tier: 'flagship',
    category: '3D strategy game / phone browsers',
    ownership: {
      objective: 'Make a cinematic strategy game playable in a phone browser.',
      decisions: 'I own the product scope, visual direction, architecture, performance budget and acceptance of each milestone.',
      aiRole: 'Coding agents implement written briefs. I review their output, run verification and decide what is accepted.',
      verification: 'Recorded at feature freeze: 576 unit tests across 63 files, 24 Playwright spec files, save migrations and frame-by-frame reel checks.',
      result: 'A feature-frozen browser game with a playable public build, source and a CI-rendered reel.',
      buyerUse: 'Playable demos and ambitious browser experiences with testable behavior.',
    },
    description:
      'A 3D lunar strategy game built for phone browsers. Land, mine, build, strike, survive the counterattack and defend your claim on the Moon.',
    feature: {
      eyebrow: 'Flagship project',
      facts: ['576 unit tests', '24 Playwright spec files', 'React + TypeScript + Three.js'],
      // One line each, so the homepage answers what was hard and what it proves at a glance.
      hardPart:
        'Deterministic real-time 3D in a phone browser, with every older save still migrating to schema v9.',
      proves: 'Ambitious, cinematic browser work can be tested like production software.',
    },
    proves:
      'Ambitious 3D browser work can be built with real test coverage behind it.',
    hardPart:
      'Keeping player saves compatible while the game kept growing. The save schema is at v9, with migration support for saves from v1 through v8.',
    howBuilt:
      'React 19, TypeScript, Three.js and React Three Fiber on Vite. The game uses zero external 3D model files and two NASA lunar textures. Verification: 576 unit tests across 63 files and 24 Playwright spec files.',
    status: 'Feature freeze',
    statusTone: 'gold',
    badge: 'Flagship project',
    // 16:9 flagship media from the Shoot the Moon final reel assembly, committed under
    // public/media/shoot-the-moon/; the build fails if a set path is missing. A slot set
    // to null drops its control: no poster renders the CSS-only lunar fallback, and no
    // loop or reel hides the preview video or the Watch reel button.
    media: {
      width: 1280,
      height: 720,
      poster: {
        webp: '/media/shoot-the-moon/poster-1280.webp',
        jpg: '/media/shoot-the-moon/poster-1280.jpg',
      },
      alt: 'A Shoot the Moon warhead trailing its exhaust across the lit edge of the Moon',
      // Silent 13.8s preview loop.
      loop: '/media/shoot-the-moon/loop-13s-1280.mp4',
      // Full 57.6s reel with native controls, loaded only from Watch reel. It has no audio.
      reel: '/media/shoot-the-moon/reel-57s-1080.mp4',
    },
    proofSignals: [
      '576 unit tests across 63 files',
      '24 Playwright spec files',
      'Zero external 3D model files',
      'Save schema v9 with v1 to v8 migrations',
    ],
    hireableCapabilities: [
      '3D browser interfaces',
      'React and TypeScript',
      'Automated testing',
      'Mobile-first game UI',
    ],
    tags: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'Vite', 'NASA lunar textures'],
    links: {
      live: {
        label: 'Play Shoot the Moon',
        href: 'https://shootthemoon.pages.dev/',
      },
      source: {
        label: 'View Shoot the Moon source',
        href: 'https://github.com/mataindustries/shootthemoon',
      },
      // Site-relative: rendered as an in-tab link and made absolute in public metadata.
      caseStudy: {
        label: 'Shoot the Moon case study',
        href: '/work/shoot-the-moon/',
      },
    },
  },
  {
    id: 'permitpulse',
    name: 'PermitPulse',
    tier: 'major',
    subtitle:
      'Public-record software evolved into a human-reviewed Los Angeles parcel research service.',
    category: 'Permit + property research / evidence systems',
    ownership: {
      objective: 'Turn inconsistent public records into cited parcel research with visible uncertainty.',
      decisions: 'I shape the research workflow and evidence boundaries: findings stay Supported, Conflict or Unknown, and delivery requires human review.',
      aiRole: 'AI helps organize case material, implement the workspace and run quality checks. It does not make permit decisions.',
      verification: 'Findings are tied to official sources and reviewed by a person; packet outputs retain citations, conflicts and gaps.',
      result: 'A live research offer and case workspace with evidence records, timelines and reviewed HTML/PDF packets.',
      buyerUse: 'Custom research tools, operational interfaces and reports people can inspect.',
    },
    // Offer, labels and wording checked against the live site source,
    // mataindustries/permitpulse-frontend at cafc876 (2026-10-04).
    description:
      'Cited parcel research for Los Angeles properties. Every finding in a brief is labeled Supported, Conflict or Unknown, tied to its official source and reviewed by a person.',
    feature: {
      eyebrow: 'Real-world product',
      body: 'A live parcel research service for Los Angeles, and the case workspace behind it. Each brief checks official zoning, permit and fire hazard sources, then labels every finding Supported, Conflict or Unknown, with its citation.',
      facts: ['Every finding cited', 'Unknown stays unknown', 'Reviewed by a person'],
      hardPart:
        'Official sources disagree, go stale or go missing, and a gap can never be rounded up to a yes.',
      proves: 'Real-world research software can stay honest: every claim sourced, every gap visible.',
    },
    proves:
      'A software and data experiment can become a disciplined research workflow, real-property proof, and paid-service offer.',
    hardPart:
      'Jurisdiction records arrived with inconsistent structure, incomplete ownership signals, stale portal states, and chronology that had to be reconstructed rather than assumed.',
    howBuilt:
      'AI assists with organizing and reviewing case material, implementation passes, and quality checks. It never approves evidence or acts as an autonomous permit reviewer; findings and delivery require human approval. Briefs preserve source limits and unknowns and do not make legal, title, architectural, engineering, entitlement, code-compliance, or government determinations.',
    status: 'Introductory offer live',
    currentStatus:
      '$149 per property, or three properties for $299, City of Los Angeles first. Briefs are delivered within 48 business hours after scope and payment are confirmed.',
    statusTone: 'gold',
    badge: 'In market now',
    // Rendered from the live homepage's Parcel Research Brief component, which the site
    // itself labels a fictional parcel illustration. Below 720px the findings crop is
    // served instead, so the labels stay legible on a phone.
    image: '/projects/permitpulse/permitpulse-parcel-brief-1500.webp',
    imageMobile: '/projects/permitpulse/permitpulse-parcel-brief-findings-1200.webp',
    imageAlt:
      'PermitPulse Parcel Research Brief for a fictional Los Angeles parcel: zoning designation Supported by ZIMAS, fire hazard zone mapping in Conflict between CAL FIRE and ZIMAS, and older permit records Unknown at LADBS. Every finding cited and reviewed by a person.',
    imageWidth: 1500,
    imageHeight: 1000,
    visualStatus: 'Parcel research brief',
    visualPosition: 'center center',
    chamberVariant: 'permitpulse',
    operationalFlow: [
      'Research public sources',
      'Separate certainty',
      'Human review',
      'Deliver concise brief',
    ],
    artifacts: [
      {
        src: '/projects/permitpulse/permitpulse-01-mission-control.png',
        alt: 'PermitPulse Mission Control workspace showing case status, investigation health, evidence, timeline, reviewer, and packet navigation',
        label: 'Mission Control',
        caption:
          'A single authenticated workspace holds case state, investigation health, review readiness, and packet operations.',
        width: 720,
        height: 1341,
      },
      {
        src: '/projects/permitpulse/permitpulse-02-evidence-register.png',
        alt: 'PermitPulse evidence register showing verified source records with provenance and contributor details',
        label: 'Evidence Register',
        caption:
          'Source records retain provenance, dates, contributors, verification state, and the boundary between evidence and analysis.',
        width: 719,
        height: 1443,
      },
      {
        src: '/projects/permitpulse/permitpulse-03-case-timeline.png',
        alt: 'PermitPulse reconstructed case timeline with dated permit and communication events',
        label: 'Timeline',
        caption:
          'Dated records are assembled into a reviewable chronology while gaps and unresolved handoffs remain visible.',
        width: 719,
        height: 1350,
      },
      {
        src: '/projects/permitpulse/permitpulse-04-packet-preview.png',
        alt: 'PermitPulse packet preview workspace with readiness checks and generated document pages',
        label: 'Packet Preview',
        caption:
          'Readiness checks gate a deterministic preview before reviewed case material becomes a client deliverable.',
        width: 719,
        height: 1465,
      },
      {
        src: '/projects/permitpulse/permitpulse-05-review-packet-cover.png',
        alt: 'PermitPulse permit review packet cover for an ADU resubmittal case',
        label: 'Review Packet',
        caption:
          'A restrained, client-ready cover records jurisdiction, permit identity, packet version, and generation state.',
        width: 717,
        height: 866,
      },
      {
        src: '/projects/permitpulse/permitpulse-06-executive-summary.png',
        alt: 'PermitPulse executive summary distinguishing confirmed records, unknowns, risks, and strengths',
        label: 'Executive Summary',
        caption:
          'Confirmed facts, missing confirmation, material risks, and useful strengths are separated for human review.',
        width: 719,
        height: 932,
      },
      {
        src: '/projects/permitpulse/permitpulse-07-dependency-map.png',
        alt: 'PermitPulse agency dependency map showing review blockers, supporting evidence, and recommended next steps',
        label: 'Agency Dependency Map',
        caption:
          'Evidence-grounded blockers are translated into agency dependencies and concrete follow-up questions.',
        width: 719,
        height: 925,
      },
      {
        src: '/projects/permitpulse/permitpulse-08-supporting-evidence.png',
        alt: 'PermitPulse supporting evidence page preserving source, review, provenance, and verification details',
        label: 'Supporting Evidence',
        caption:
          'The rendered packet carries evidence summaries and provenance forward so conclusions remain inspectable.',
        width: 720,
        height: 924,
      },
    ],
    milestones: [
      'Primary and public-source research',
      'Facts, inference, conflicts, and unknowns separated',
      'Anonymized real-property proof',
      'Human-reviewed briefs',
      'Decision-ready output',
      'Live introductory offer',
    ],
    engineeringNotes: {
      summary:
        'React and TypeScript shape the operational interface. Cloudflare Workers run the application edge, D1 holds structured case state, R2 keeps evidence private, and Better Auth protects the workspace. The packet engine produces consistent HTML and PDF deliverables from reviewed records.',
      technologies: [
        'React',
        'TypeScript',
        'Cloudflare Workers',
        'Cloudflare D1',
        'Cloudflare R2',
        'Better Auth',
        'Deterministic rendering',
        'PDF generation',
        'AI-assisted review',
        'Human approval',
      ],
    },
    proofSignals: [
      'Anonymized real-property proof',
      'Human-reviewed research briefs',
      'Live introductory offer',
      'Evidence-centered workflow',
    ],
    hireableCapabilities: [
      'Public-record systems',
      'Evidence-centered interfaces',
      'Operational workflow design',
      'Document generation',
    ],
    tags: [
      'Civic operations',
      'Evidence provenance',
      'Reviewer workflow',
      'Cloudflare infrastructure',
      'Private storage',
      'Deterministic rendering',
    ],
    links: {
      live: {
        label: 'Visit PermitPulse',
        href: 'https://getpermitpulse.com',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'daemonv12',
    name: 'DaemonV12',
    ownership: {
      objective: 'Give coding agents instruments they can control through structured data and a validated tool interface.',
      decisions: 'My tool design keeps composition as data, rendering deterministic and the language model outside the engine.',
      aiRole: 'Agents compose through nine MCP tools. The engine validates their inputs and renders the audio.',
      verification: 'The documented proof includes pinned GLASS//FIRE audio tests, SHA-256 render provenance and a clean-room package test in CI.',
      result: 'The v0.7 public beta provides an instrument and rendering tool for coding agents. The separate private studio explores original physical instruments and recursive sampling; GLASS//FIRE remains the earlier public proof.',
      buyerUse: 'Creative tools, MCP integrations, original sound production and reproducible media workflows.',
    },
    tier: 'major',
    subtitle: 'Coding agents have code tools. DaemonV12 gives them instruments.',
    category: 'Agent tooling / headless music engine',
    // Current release checked against mataindustries/daemonv12 package.json (blob
    // 838434b) and README (blob a1790fc), 2026-10-19: public beta 0.7.0. GLASS//FIRE
    // and GHOST//SHIFT remain historical v0.6 proof. Only WAV, stems and manifests
    // repeat byte for byte; the project calls MP3 a listening copy.
    description:
      'A headless, deterministic music engine for coding agents. Agents write music as JSON through nine MCP tools, and DaemonV12 renders it offline to WAV, MP3, MIDI and sample-aligned stems, with effects, automation, loudness analysis and a SHA-256 provenance manifest.',
    feature: {
      eyebrow: 'Agent-native engine',
      body: 'A headless music engine built for coding agents. There is no model inside: the agent writes every note as data through nine MCP tools, and DaemonV12 renders it offline to WAV, MP3 and stems, with effects and automation. GLASS//FIRE, a 24-second piece an agent composed entirely through MCP, is the production proof.',
      facts: ['9 MCP tools', 'Deterministic WAV + stems', 'v0.7 sampler articulation'],
      hardPart:
        'Keeping renders byte-identical while v0.6 taught samples to change speed, glide and start mid-file.',
      proves: 'Agents can compose, render and verify real music when the instrument is built as a tool.',
    },
    proves:
      'Agent tooling can be held to production standards: validated, revision-checked edits, exact timelines, sample-aligned stems and a provenance hash for every render.',
    hardPart:
      'Determinism while the engine grows. Version 0.6 adds per-note playback rate, glides and source offsets through band-limited interpolation that is bit-exact on every platform, and projects without the new fields still render byte-identical audio to 0.5.0, with the GLASS//FIRE master and stems pinned in the test suite.',
    howBuilt:
      'Node and TypeScript, with FluidSynth and a SoundFont for General MIDI voices and FFmpeg for MP3, effects and analysis. Nine stdio MCP tools cover project create, read, validate and patch, instrument and kit discovery, render, analyze and render provenance. Each release came from a real piece of music: GLASS//FIRE needed samples performed, not just triggered, and that became v0.6.',
    status: 'Public beta',
    currentStatus:
      'Version 0.7 adds sampler articulation: source slices, musical gates, per-voice attack/release envelopes and track-local choke groups, through the same nine MCP tools. ONE SOUND demonstrates the same original low boom before and after articulation. GHOST//SHIFT remains the v0.6 sample-performance demo. DaemonV12 runs from a GitHub clone or packed release tarball and is not yet published to npm.',
    statusTone: 'cyan',
    badge: 'v0.7 public beta',
    // GLASS//FIRE media under public/media/daemonv12/: the poster is the live site's own
    // end card, and the loop is a silent 7.5-second cut (16.0–23.5 s, five bars at 160 BPM)
    // of the 24-second showcase. `tone: 'glass'` gives the frame its monochrome treatment.
    media: {
      width: 1280,
      height: 720,
      tone: 'glass',
      poster: {
        jpg: '/media/daemonv12/glass-fire-poster-1280.jpg',
      },
      alt: 'GLASS//FIRE end card for DaemonV12: "Give agents instruments." in white type on black',
      loop: '/media/daemonv12/glass-fire-loop-7_5s-720.mp4',
      reel: null,
      caption: 'GLASS//FIRE · composed by an agent through MCP · silent excerpt',
    },
    operationalFlow: [
      'Connect one workspace',
      'Compose as data',
      'Process + automate',
      'Render WAV, MP3, stems',
      'Analyze the result',
    ],
    proofSignals: [
      'Nine stdio MCP tools',
      'SHA-256 provenance for every render',
      'GLASS//FIRE pinned byte for byte in tests',
      'Clean-room package test in CI',
    ],
    hireableCapabilities: [
      'MCP servers for coding agents',
      'Deterministic render pipelines',
      'Audio DSP and offline rendering',
      'Validated, transactional tool APIs',
    ],
    tags: [
      'Node.js',
      'TypeScript',
      'Model Context Protocol',
      'FluidSynth',
      'FFmpeg',
      'Deterministic rendering',
      'CC0 sound packs',
    ],
    links: {
      live: {
        label: 'Visit DaemonV12',
        href: 'https://daemonv12.pages.dev',
      },
      source: {
        label: 'View DaemonV12 source',
        href: 'https://github.com/mataindustries/daemonv12',
      },
      caseStudy: null,
    },
  },
  {
    id: 'dead-channel',
    name: 'Dead Channel',
    tier: deadChannelArchived ? 'archived' : 'major',
    category: 'Original short film / cinematic sound',
    ownership: {
      objective: 'Make an invisible threat feel present through sound, environmental effects and timing.',
      decisions: 'I created and directed the film and approved the picture, credits, captions and preservation of the original stereo mix.',
      aiRole: 'AI-assisted visual production; original Python/NumPy sound under my creative direction using Claude-assisted production, in a separate pipeline from DaemonV12.',
      verification: 'The case study connects measured stereo changes with verified picture frames; release checks preserve the approved V4.2 master identity.',
      result: deadChannelArchived
        ? 'An approved 22-second V4.2 horror-comedy, kept as an archived case study with its measured Signal Trace and integrity record.'
        : 'An approved 22-second V4.2 horror-comedy with an accessible screening page and measured Signal Trace.',
      buyerUse: 'Cinematic web experiences, technical creative production and accessible media presentation.',
    },
    description:
      `A ${deadChannelFilm.duration}-second horror-comedy about a spirit detector whose readout glitches during the approach, then returns to zero while broadcasting to an unseen swarm. Its original Convergence soundtrack was synthesized separately in Python/NumPy DSP with ${deadChannelFilm.sourceCount} coordinated virtual sound sources.`,
    feature: {
      eyebrow: 'Original short film',
      body: `An investigator enters an abandoned aerospace plant with a vibe-coded spirit detector. Its readout glitches during the approach, then returns to zero. It has been broadcasting all along. The swarm stays unseen, carried by ${deadChannelFilm.sourceCount} synthesized sound sources and the air of the building.`,
      facts: [
        `${deadChannelFilm.duration} seconds · original horror-comedy`,
        `${deadChannelFilm.sourceCount} virtual sound sources`,
        `${deadChannelFilm.width} × ${deadChannelFilm.height} · ${deadChannelFilm.fps} fps`,
      ],
      hardPart: 'Making an invisible threat feel present through original sound, environmental VFX and precise timing.',
      proves: 'Cinematic storytelling and technical implementation can work as one finished experience.',
    },
    proves:
      'Original sound, cinematic presentation and measured evidence can turn an interface idea into a finished film experience.',
    hardPart:
      'The detector glitches as the threat approaches. Sound and environmental VFX carry the unseen presence.',
    howBuilt:
      `Developed through iterative collaboration with frontier coding models. Convergence was synthesized separately in original Python/NumPy DSP using ${deadChannelFilm.sourceCount} coordinated virtual sound sources, rendered to stereo. The case study connects the picture lock to measured changes in the soundtrack.`,
    status: deadChannelArchived ? 'Archived' : 'Released',
    statusTone: 'gold',
    ...(deadChannelArchived
      ? {
          currentStatus:
            'Archived. The original film is held privately and is not hosted on this site. The case study stays public as text, with its descriptive transcript, credits, measured Signal Trace and the approved integrity hashes.',
        }
      : {}),
    badge: deadChannelFilm.version.replace(' review', ''),
    // Film mode publishes the approved media (deadChannelFilmRelease, above); archived
    // mode publishes none, so no page, player or social card can point at a missing file.
    ...(deadChannelArchived ? { media: null, socialPreview: null } : deadChannelFilmRelease),
    proofSignals: [
      deadChannelFilm.version.replace(' review', ''),
      `${deadChannelFilm.frames.toLocaleString('en-US')} frames at ${deadChannelFilm.fps} fps`,
      'Original Python/NumPy DSP soundtrack',
      'Signal Trace measured from the stereo master',
    ],
    hireableCapabilities: [
      'Cinematic web presentation',
      'Creative and technical implementation',
      'Original sound in code',
      'Accessible media interfaces',
    ],
    tags: ['Original film', 'Python', 'NumPy', 'Audio DSP', 'Stereo sound', 'Cinematic web'],
    links: {
      live: null,
      source: null,
      caseStudy: {
        label: deadChannelArchived ? 'Dead Channel archived case study' : 'Dead Channel case study',
        href: '/work/dead-channel/',
      },
    },
  },
  {
    id: 'sgvturf',
    name: 'SGVTurf',
    tier: 'supporting',
    subtitle: 'An SGV homeowner planning and contractor-discovery system.',
    category: 'Local search / homeowner acquisition system',
    oneLiner:
      'A local-service site built around search intent, service-area pages and lead capture.',
    stack: 'Local search · Official-source research · Lead capture',
    description:
      'Connects local homeowner search intent to city guidance, official-source rebate context, a structured project brief, and relevant contractor discovery.',
    proves:
      'Useful local information can form a clear acquisition path from search intent to a contractor-ready inquiry.',
    hardPart:
      'Rebate rules change, city context varies, and an empty contractor roster must not look like participation.',
    howBuilt:
      'AI assists with research organization, city-page implementation, funnel iteration, and outreach preparation. Rebate claims are checked against official sources. The founding test is explicit about its limits: no contractor participation, lead volume, revenue, or result is claimed.',
    status: 'Live market test',
    currentStatus:
      'The homeowner brief, 2026 turf-replacement rebate resource, city guides, and editorial system are live. Founding-contractor outreach is testing the referral side.',
    statusTone: 'cyan',
    image: '/projects/sgvturf.webp',
    imageType: 'project image',
    imageAlt: 'Drought-smart front yard visual used by SGVTurf',
    imageWidth: 1672,
    imageHeight: 941,
    visualStatus: 'Live SGV planning system',
    visualPosition: 'center center',
    operationalFlow: [
      'Local search intent',
      'Planning + rebate context',
      'Structured project brief',
      'Contractor discovery',
    ],
    proofSignals: [
      'Official-source rebate research',
      'Homeowner-to-contractor funnel',
      'SGV city planning guides',
    ],
    hireableCapabilities: [
      'Local search strategy',
      'Acquisition funnel design',
      'Research systems',
      'Structured intake',
    ],
    tags: [
      'San Gabriel Valley',
      'Local acquisition',
      'Official-source research',
      'Editorial systems',
      'Contractor discovery',
    ],
    links: {
      live: {
        label: 'Visit SGVTurf',
        href: 'https://sgvturf.com',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'snapshot-studio',
    name: 'Snapshot Studio',
    tier: 'supporting',
    category: 'Local business / AI search audit tool',
    oneLiner:
      'Turns a business intake into a structured improvement snapshot and action plan.',
    stack: 'Report generation · Local visibility audits',
    description:
      'A lightweight sales tool for turning local visibility problems into fast visual reports and improvement plans.',
    proves:
      'Small businesses can receive fast, visual snapshots of search visibility problems and practical improvement plans.',
    hardPart:
      'The offer started too broad, outreach responses were inconsistent, and report value had to be made obvious faster.',
    howBuilt:
      'AI supports prospect research, report drafting, local search framing, landing-page passes, and a repeatable audit structure. The human work is closing the gap between a useful audit and a paid offer.',
    status: 'Live sample tool',
    statusTone: 'cyan',
    image: '/projects/snapshot-studio.jpg',
    imageAlt: 'Snapshot Studio lead-to-report workflow interface',
    imageWidth: 720,
    imageHeight: 1368,
    visualStatus: 'Live workflow interface',
    thumbPosition: 'center top',
    proofSignals: ['Local visibility audit', 'Report generation', 'Offer testing'],
    hireableCapabilities: [
      'Local business audits',
      'Report systems',
      'Prospect research',
      'Landing pages',
    ],
    links: {
      live: {
        label: 'Open live sample',
        href: 'https://snapshot-studio.pages.dev',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'xibalba-pinball',
    name: 'Xibalba Pinball',
    tier: 'supporting',
    category: 'Physics game / premium browser toy',
    oneLiner: 'Browser pinball with physics, scoring and a global leaderboard.',
    stack: 'Phaser · Browser physics · Touch controls',
    description:
      'A mythic five-ball score attack with touch controls, browser physics, and a global Wall of Champions.',
    proves: 'AI-assisted development can ship a weird, playable, visually distinctive browser game.',
    hardPart:
      'Table tuning fought the art direction, collisions misbehaved, and several visual passes missed the intended underworld mood.',
    howBuilt:
      'Built with AI support for physics implementation, Phaser iteration, asset direction prompts, debugging loops, and mobile polish. Table feel, collision edge cases, and taste decisions were earned through failed passes.',
    status: 'Live game',
    statusTone: 'gold',
    image: '/projects/xibalba.jpg',
    imageAlt: 'Xibalba Pinball live game screenshot',
    imageWidth: 720,
    imageHeight: 1319,
    thumbPosition: 'center 30%',
    proofSignals: ['Playable browser game', 'Physics iteration', 'Premium toy direction'],
    hireableCapabilities: [
      'Game prototyping',
      'Interactive browser toys',
      'Mobile-first game UI',
      'Rapid polish passes',
    ],
    links: {
      live: {
        label: 'Play live',
        href: 'https://xibalba.pages.dev',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'bouncebox',
    name: 'BounceBox',
    tier: 'archive',
    subtitle: 'Physics Groovebox',
    category: 'Experimental Browser Instrument',
    oneLiner:
      'A mobile music playground built with Web Audio, generative MIDI and dense touch controls.',
    stack: 'TypeScript · Web Audio · Generative MIDI',
    description:
      'A mobile-first physics groovebox that turns bouncing balls and AI-generated MIDI patterns into a playable instrument.',
    proves:
      'Browser-native physics, audio, generative controls, and mobile UI can become a distinctive playable instrument.',
    hardPart:
      'Rhythm feel, touch ergonomics, MIDI prompt boundaries, and dense performance controls all had to be tuned into something playable.',
    howBuilt:
      'TypeScript iteration with a custom ChatGPT MIDI Lab for generative pattern design, plus mobile UI passes, control naming, and performance-state testing. The taste work was making unusual mechanics feel intentional.',
    status: 'Live instrument',
    statusTone: 'gold',
    image: '/images/bouncebox/bouncebox-808-performance.png',
    imageAlt: 'BounceBox 808 performance screen',
    imageWidth: 720,
    imageHeight: 1342,
    thumbPosition: 'center top',
    detailImage: {
      src: '/images/bouncebox/bouncebox-midi-lab.png',
      alt: 'BounceBox MIDI Lab screen',
      label: 'MIDI Lab',
      width: 720,
      height: 1457,
    },
    visualStatus: 'Live performance',
    visualPosition: 'center center',
    proofSignals: ['Physics groovebox', 'AI-generated MIDI', 'Mobile performance UI'],
    hireableCapabilities: [
      'Creative coding',
      'Interactive audio systems',
      'Generative UI',
      'Mobile-first web instruments',
    ],
    links: {
      live: {
        label: 'Open live instrument',
        href: 'https://bouncebox.pages.dev',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'enm-studio',
    name: 'ENM Studio',
    tier: 'lab',
    category: 'Procedural cinematics / original sound',
    oneLiner: 'Original screen worlds, procedural 3D characters and bespoke soundtracks. ONE SHOT is a published continuous-camera film; BRUMA is a mammoth character and music-synced film study.',
    description: 'ENM Studio combines procedural 3D scenes, camera choreography, original sound and cue-driven production. ONE SHOT is a published film, while BRUMA is a character and film study still under owner review.',
    proves: 'Reusable visual and audio tools can support ambitious original storytelling.',
    hardPart: 'Coordinating camera movement, character motion, scene transitions and score timing.',
    howBuilt: 'Three.js scene descriptions, procedural assets, original music and frame-level review under Sergio’s creative direction.',
    status: 'Creative R&D',
    statusTone: 'cyan',
    proofSignals: ['Published ONE SHOT film', 'BRUMA character and motion study', 'Procedural 3D and original sound'],
    tags: ['Three.js', 'Creative direction', 'Original sound', 'Procedural animation'],
    hireableCapabilities: ['Cinematic product films', 'Original soundtracks', 'Interactive 3D experiences'],
    links: { live: null, source: null, caseStudy: null },
  },
  {
    id: 'daemon-crate',
    name: 'THE DAEMON CRATE',
    tier: 'lab',
    category: 'Private music research / original sound archives',
    oneLiner: 'PALEO LAB imagines prehistoric instruments from physical models; FRECUENCIA CERO transforms original spoken performances into new sounds and stories.',
    description: 'A private sound research archive exploring procedural instruments, original compositions, recursive sampling and voice-derived instruments. PALEO LAB v1.0.0 preserves two owner-approved recordings, alternate versions, scores, stems and verifiable sampler cuts. FRECUENCIA CERO explores original spoken performances and their transformations.',
    proves: 'Creative source material can become a reusable, traceable instrument and recording library.',
    hardPart: 'Preserving source genealogy and reproducibility across new compositions without exposing private recordings.',
    howBuilt: 'Agent-directed composition, deterministic DSP, physical modeling, checksums and human listening reviews. The archive is separate from the public DaemonV12 engine.',
    status: 'Private research',
    statusTone: 'violet',
    proofSignals: ['PALEO LAB frozen release', 'Source genealogy and reproducible renders', 'Original voice-derived instrument experiments'],
    hireableCapabilities: ['Custom instrument design', 'Original soundtrack production', 'Audio DSP'],
    tags: ['Physical modeling', 'Recursive sampling', 'Audio provenance'],
    links: { live: null, source: null, caseStudy: null },
  },
  {
    id: 'resonance',
    name: 'RESONANCE',
    tier: 'lab',
    category: 'Acoustic research / signal intelligence',
    oneLiner: 'Operation SIGINT: a private microphone-based prototype to capture acoustic signatures and compare recordings. Research only, not a fault detector.',
    description: 'RESONANCE investigates how acoustic fingerprints change under different operating conditions, using local signal processing, reference comparisons and controlled experiments. Separate from the DAEMON music engine; no validated diagnosis or calibrated measurement claims.',
    proves: 'An experimental workflow for repeatable audio measurements and transparent spectral comparisons.',
    hardPart: 'Distinguishing meaningful acoustic changes from distance, gain, noise and normal operating variation.',
    howBuilt: 'Browser-based microphone and audio-file analysis, frequency-domain features, transparent comparison metrics and synthetic test signals. Real-world validation is a future research gate.',
    status: 'Gate 00 · private prototype',
    statusTone: 'amber',
    proofSignals: ['Local processing', 'Transparent spectral comparisons', 'Synthetic validation only'],
    hireableCapabilities: ['Signal processing research', 'Experimental browser tools', 'Data visualization'],
    tags: ['Acoustics', 'DSP', 'Signal intelligence'],
    links: { live: null, source: null, caseStudy: null },
  },
  {
    id: 'danger-close',
    name: 'Danger Close',
    tier: 'lab',
    category: 'Browser game / drone survival prototype',
    oneLiner: 'Interactive browser experiment focused on fast tactical feedback.',
    description:
      'A tactical browser survival game about piloting a salvage drone through dead zones, collecting resources, surviving enemy pressure, and upgrading hardware between runs.',
    proves:
      'AI-assisted development can ship a polished browser game loop with sector selection, upgrade systems, enemy pressure, resource collection, survival pacing, and premium sci-fi interface design.',
    hardPart:
      'Early balancing passes created uneven pressure, dense combat states reduced clarity, and experimental systems did not always share a clean plan.',
    howBuilt:
      'Used Codex and frontier AI models for gameplay systems, UI polish, enemy behavior, upgrade design, copy, testing checklists, and rapid iteration. Balancing is still evolving and visual density needs tuning.',
    status: 'Live game',
    currentStatus: 'Live playable prototype',
    statusTone: 'cyan',
    image: '/projects/danger-close.jpg',
    imageAlt: 'Danger Close browser survival game screenshot',
    imageWidth: 720,
    imageHeight: 1357,
    visualStatus: 'live project',
    visualPosition: 'center center',
    artifacts: [
      {
        src: '/projects/danger-close-sector.jpg',
        alt: 'Danger Close sector selection screenshot',
        label: 'Sector selection',
        width: 720,
        height: 1351,
      },
      {
        src: '/projects/danger-close-upgrades.jpg',
        alt: 'Danger Close hangar upgrades screenshot',
        label: 'Hangar upgrades',
        width: 719,
        height: 1302,
      },
      {
        src: '/projects/danger-close-combat.jpg',
        alt: 'Danger Close combat in the Dead Datacenter screenshot',
        label: 'Combat / Dead Datacenter',
        width: 720,
        height: 1350,
      },
    ],
    tags: [
      'Browser game',
      'Survival loop',
      'Drone combat',
      'Upgrade systems',
      'AI-assisted game design',
      'Cloudflare Pages',
      'Playable prototype',
    ],
    proofSignals: ['Playable browser game', 'Drone survival loop', 'AI-assisted game design'],
    hireableCapabilities: [
      'Browser game prototyping',
      'Gameplay system design',
      'Premium sci-fi interfaces',
      'AI-assisted iteration',
    ],
    links: {
      live: {
        label: 'Play live',
        href: 'https://dangerclose.pages.dev',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'angeles-crest',
    name: 'The Angeles Crest',
    tier: 'lab',
    category: 'Editorial resource / local endurance guide',
    oneLiner: 'An ongoing local publishing and web experiment.',
    description:
      'An unofficial AC100 guide covering training, course strategy, crew logistics, qualifiers, gear, and local San Gabriel knowledge.',
    proves:
      'Research, editorial structure, local context, and frontend implementation can become a useful niche information system.',
    hardPart:
      'A broad brand concept had to narrow into one useful editorial resource with clearer reader intent.',
    howBuilt:
      'AI supports research organization, editorial structure, site implementation, visual direction, and deployment. The project evolved in public, changed direction, and still carries the limits of an unofficial guide.',
    status: 'Public draft',
    statusTone: 'stone',
    image: '/projects/angeles-crest.jpg',
    imageAlt: 'The Angeles Crest unofficial AC100 guide draft screenshot',
    imageWidth: 719,
    imageHeight: 1348,
    visualStatus: 'Draft editorial guide',
    proofSignals: ['Editorial research system', 'Local endurance guide', 'Niche web resource'],
    hireableCapabilities: [
      'Editorial information design',
      'Research organization',
      'Niche content systems',
      'Frontend implementation',
    ],
    links: {
      live: {
        label: 'Open public draft',
        href: 'https://theangelescrest.pages.dev',
      },
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'black-swan',
    name: 'Black Swan',
    tier: 'archive',
    category: 'Space survival physics game',
    description:
      'A survival-loop prototype with travel, mining, events, upgrades, and physics-driven risk.',
    proves:
      'A rough game premise can become a functioning loop with movement, resources, upgrades, event pressure, and progression.',
    hardPart:
      'Pacing was uneven, spawn logic created strange difficulty spikes, and balancing exposed how much design judgment still matters.',
    howBuilt:
      'Game-system scaffolding, debugging prompts, staged roadmap planning, event design, and test-case generation.',
    status: 'Private prototype',
    statusTone: 'violet',
    proofSignals: ['Survival loop', 'Physics risk', 'Systems roadmap'],
    hireableCapabilities: [
      'Game-loop design',
      'Prototype systems',
      'AI-assisted debugging',
      'Roadmap staging',
    ],
    links: {
      live: null,
      source: null,
      caseStudy: null,
    },
  },
  {
    id: 'pumpkin-ar-face-filter',
    name: 'Pumpkin AR Face Filter',
    tier: 'archive',
    category: 'Mobile camera / AR toy',
    description:
      'A playful camera experiment shaped around face tracking, seasonal overlays, and kid-tested reactions.',
    proves:
      'AI-assisted prototyping can produce playful camera experiences that respond to real feedback, not just a spec.',
    hardPart:
      'Face tracking drifted, assets needed repeated alignment, and spawned effects needed more restraint than the first pass had.',
    howBuilt:
      'Camera UI support, asset-prompt iteration, interaction logic, edge-case debugging, and quick feedback loops.',
    status: 'Working prototype',
    statusTone: 'amber',
    proofSignals: ['Camera UI', 'AR interaction', 'Feedback-driven toy'],
    hireableCapabilities: [
      'Mobile camera interfaces',
      'Playful prototypes',
      'Asset prompt direction',
      'Feedback-driven iteration',
    ],
    links: {
      live: null,
      source: null,
      caseStudy: null,
    },
  },
];

export const publicProjects = projects.filter((project) => project.tier !== 'archive');

export const projectsByTier = (tier) => projects.filter((project) => project.tier === tier);

export const getProject = (id) => projects.find((project) => project.id === id);

// The visual Ziggurat tiers are section navigation, listed bottom to top. A tier with
// `links` instead of `href` holds peers: the major projects share one step, and
// each name links to its own section.
export const zigguratTiers = [
  { id: 'lab', name: 'Lab', href: '#lab' },
  { id: 'process', name: 'How I build', href: '#process' },
  { id: 'work', name: 'Shipped work', href: '#work' },
  {
    id: 'major',
    name: 'Major projects',
    links: [
      { id: 'permitpulse', name: 'PermitPulse', href: '#permitpulse' },
      { id: 'daemonv12', name: 'DaemonV12', href: '#daemonv12' },
      ...(deadChannelArchived
        ? []
        : [{ id: 'dead-channel', name: 'Dead Channel', href: '#dead-channel' }]),
    ],
  },
  { id: 'shoot-the-moon', name: 'Shoot the Moon', href: '#shoot-the-moon' },
];

export const hireableCapabilities = [
  'Frontend engineering with React and TypeScript',
  '3D web interfaces with Three.js and React Three Fiber',
  'AI-assisted workflow implementation',
  'MCP servers and tools for coding agents',
  'Original soundtracks and procedural sound design',
  'Automated testing with unit tests and Playwright',
  'Cloudflare Workers, D1, and R2 systems',
  'Review workflows and deterministic PDF generation',
  'Landing pages and local-service sites',
  'WordPress and Elementor support',
];

export const projectCategories = [
  ...new Set(publicProjects.map((project) => project.category)),
];

export const proofSignals = [
  'Shoot the Moon: 576 unit tests across 63 files',
  'Shoot the Moon: 24 Playwright spec files',
  'PermitPulse: live source-backed research product',
  'DaemonV12: reference renders pinned byte for byte in its tests',
  'Human review before research delivery',
  'Live deployed browser projects',
  'Structured public metadata',
];
