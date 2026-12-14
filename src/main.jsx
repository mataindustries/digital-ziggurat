import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import {
  siteMeta,
  contactRoutes,
  implementationServices,
  processSteps,
  processEvidence,
  projectsByTier,
  publicProjects,
  getProject,
  zigguratTiers,
} from './data/projects';
import {
  ExternalLink,
  FlagshipMedia,
  ReelDialog,
  SiteFooter,
  SiteHeader,
  VisuallyHidden,
  WatchReelButton,
  lockBodyScroll,
} from './shared';
import { deadChannelArchived } from './data/deadChannelPublication';
import publicManifest from './data/publicManifest.json';
import {
  behindTheBuild,
  creativeApplications,
  latestCreativeWork,
  productionVelocity,
} from './data/creativeWork';
import './styles.css';

const flagshipProject = getProject('shoot-the-moon');
const permitPulseProject = getProject('permitpulse');
const daemonV12Project = getProject('daemonv12');
const deadChannelProject = getProject('dead-channel');
const supportingProjects = projectsByTier('supporting');
const labProjects = projectsByTier('lab');

const buildOffers = contactRoutes.filter((route) => route.summary);
const emailRoutes = contactRoutes.filter((route) => !route.summary);

const profileLinks = [
  { label: 'Résumé', href: siteMeta.resumeUrl },
  { label: 'GitHub', href: siteMeta.githubUrl },
  { label: 'LinkedIn', href: siteMeta.linkedinUrl },
].filter((link) => link.href);

function DetailsButton({ project, onOpen, className = 'button button-secondary' }) {
  return (
    <button className={className} type="button" onClick={() => onOpen(project)}>
      Details
      <VisuallyHidden> about {project.name}</VisuallyHidden>
    </button>
  );
}

// Phones get a tighter crop of the same image when a project has one, in the same frame.
function MobileImageSource({ project }) {
  return project.imageMobile ? (
    <source media="(max-width: 719px)" srcSet={project.imageMobile} />
  ) : null;
}

function ProjectArtifact({ project }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <figure
      className={`project-artifact project-artifact--chamber ${
        project.image ? 'has-image' : 'has-state'
      }`}
    >
      {project.image ? (
        <picture>
          <MobileImageSource project={project} />
          <img
            className={imageLoaded ? 'is-loaded' : ''}
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
            style={{
              objectFit: project.visualFit ?? 'cover',
              objectPosition: project.visualPosition ?? 'center center',
            }}
          />
        </picture>
      ) : (
        <div className="project-artifact__state">
          <span>{project.status}</span>
          <small>{project.category}</small>
        </div>
      )}
      <figcaption>
        <span>{project.name}</span>
        <small>{project.visualStatus ?? project.status}</small>
      </figcaption>
    </figure>
  );
}

function FeatureImage({ project }) {
  return (
    <div className="feature-image">
      <picture>
        <MobileImageSource project={project} />
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.visualPosition ?? 'center center' }}
        />
      </picture>
    </div>
  );
}

function ProjectFlow({ project }) {
  return (
    <ol className="permitpulse-flow" aria-label={`${project.name} workflow`}>
      {project.operationalFlow.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

function PermitPulseArtifactStory({ project }) {
  return (
    <section className="permitpulse-artifact-story" aria-labelledby="permitpulse-artifacts-title">
      <div className="permitpulse-section-heading">
        <p className="section-kicker">Recovered system surfaces</p>
        <h3 id="permitpulse-artifacts-title">From record intake to review packet</h3>
        <p>
          Each surface exposes another part of the same case. Evidence enters with provenance,
          chronology is reconstructed, certainty is labeled, and human review gates delivery.
        </p>
      </div>
      <div className="permitpulse-artifacts">
        {project.artifacts.map((artifact) => (
          <figure className="permitpulse-artifact" key={artifact.src}>
            <div className="permitpulse-artifact__viewport">
              <img
                src={artifact.src}
                alt={artifact.alt}
                width={artifact.width}
                height={artifact.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>
              <strong>{artifact.label}</strong>
              <span>{artifact.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function PermitPulseSystemNotes({ project }) {
  return (
    <>
      <section className="permitpulse-milestones" aria-labelledby="permitpulse-milestones-title">
        <div className="permitpulse-section-heading">
          <p className="section-kicker">Operational readout</p>
          <h3 id="permitpulse-milestones-title">The prototype became a research service</h3>
          <p>
            Research, review, document generation, real-property proof, and a live offer now work
            as one controlled system.
          </p>
        </div>
        <div className="permitpulse-milestone-grid">
          {project.milestones.map((milestone) => (
            <span key={milestone}>{milestone}</span>
          ))}
        </div>
      </section>

      <section className="permitpulse-engineering" aria-labelledby="permitpulse-engineering-title">
        <div className="permitpulse-section-heading">
          <p className="section-kicker">Builder field notes</p>
          <h3 id="permitpulse-engineering-title">Infrastructure behind the chamber</h3>
          <p>{project.engineeringNotes.summary}</p>
          <p>
            AI is used as an engineering accelerator for research organization, implementation,
            debugging, and test passes. It is not an autonomous permit reviewer or decision maker.
          </p>
        </div>
        <div className="signal-list" aria-label="PermitPulse engineering technologies">
          {project.engineeringNotes.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>
    </>
  );
}

// The stone faces every tier shares, around its label.
function TierFaces({ level, children }) {
  return (
    <>
      <span className="tier-top-plane" aria-hidden="true" />
      <span className="tier-side tier-side--left" aria-hidden="true" />
      <span className="tier-side tier-side--right" aria-hidden="true" />
      <span className="tier-surface">
        <span className="tier-index" aria-hidden="true">
          {String(level).padStart(2, '0')}
        </span>
        {children}
        <span className="tier-etching" aria-hidden="true" />
      </span>
      <span className="tier-glow" aria-hidden="true" />
    </>
  );
}

function Ziggurat() {
  // Rendered top to bottom so keyboard and screen reader order matches page order.
  const tiersTopDown = zigguratTiers
    .map((tier, index) => ({ ...tier, level: index + 1 }))
    .reverse();

  return (
    <div className="ziggurat-stage">
      <div className="monument-atmosphere" aria-hidden="true">
        <span className="monument-horizon" />
        <span className="monument-haze monument-haze--one" />
        <span className="monument-haze monument-haze--two" />
        <span className="monument-orbit monument-orbit--outer" />
        <span className="monument-orbit monument-orbit--inner" />
        <span className="monument-rail monument-rail--left" />
        <span className="monument-rail monument-rail--right" />
        <span className="monument-node monument-node--one" />
        <span className="monument-node monument-node--two" />
        <span className="monument-node monument-node--three" />
      </div>

      <div className="signal-beam" aria-hidden="true">
        <span />
      </div>

      <svg className="grid-lines" viewBox="0 0 900 540" aria-hidden="true">
        <defs>
          <linearGradient id="gridGlow" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#1fe7ff" stopOpacity="0.08" />
            <stop offset="56%" stopColor="#1fe7ff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#f7c66b" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="frameGlow" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0%" stopColor="#20e4ff" stopOpacity="0" />
            <stop offset="48%" stopColor="#20e4ff" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#f4c76b" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        {Array.from({ length: 13 }).map((_, index) => (
          <path
            key={`v-${index}`}
            d={`M${index * 75} 530 L450 10 L${900 - index * 75} 530`}
            stroke="url(#gridGlow)"
            strokeWidth="1"
            fill="none"
          />
        ))}
        {Array.from({ length: 9 }).map((_, index) => (
          <path
            key={`h-${index}`}
            d={`M${90 + index * 20} ${510 - index * 55} H${810 - index * 20}`}
            stroke="url(#gridGlow)"
            strokeWidth="1"
            fill="none"
          />
        ))}
        <path
          className="grid-frame"
          d="M86 510 L450 44 L814 510"
          stroke="url(#frameGlow)"
          strokeWidth="2"
          fill="none"
        />
        <path
          className="grid-frame grid-frame--low"
          d="M155 468 H745"
          stroke="url(#frameGlow)"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>

      <nav className="ziggurat-core" aria-label="Page sections">
        {tiersTopDown.map((tier) => {
          const className = `tier tier-${tier.level} ${
            tier.level === zigguratTiers.length ? 'is-summit' : ''
          }`;

          // Peers share one step as a labelled group; each name is its own link.
          return tier.links ? (
            <div
              className={`${className} tier--peers`}
              key={tier.id}
              role="group"
              aria-label={tier.name}
            >
              <TierFaces level={tier.level}>
                <span className="tier-label tier-label--peers">
                  {tier.links.map((link) => (
                    <a className="tier-peer" key={link.id} href={link.href}>
                      {link.name}
                    </a>
                  ))}
                </span>
              </TierFaces>
            </div>
          ) : (
            <a className={className} key={tier.id} href={tier.href}>
              <TierFaces level={tier.level}>
                <span className="tier-label">{tier.name}</span>
              </TierFaces>
            </a>
          );
        })}
        <div className="ceremonial-ascent" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, index) => (
            <span key={`stair-${index}`} />
          ))}
        </div>
        <div className="temple-foundation" aria-hidden="true" />
        <div className="temple-halo" aria-hidden="true" />
        <div className="summit-beacon" aria-hidden="true" />
      </nav>

      <div className="monument-plaza" aria-hidden="true">
        <span className="plaza-causeway" />
        <span className="plaza-stone plaza-stone--left" />
        <span className="plaza-stone plaza-stone--right" />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">{siteMeta.role}</p>
          <h1 id="hero-title">{siteMeta.heroHeadline}</h1>
          <p className="hero-subhead">{siteMeta.heroSummary}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={publicManifest.experience.url}
              data-track="enter_experience"
              data-track-label="Enter the Experience"
              data-track-location="hero"
            >
              {publicManifest.experience.label}
            </a>
            <a
              className="button button-outline"
              href="#contact"
              data-track="hire_click"
              data-track-label="Hire ENM Studio"
              data-track-location="hero"
            >
              Hire ENM Studio
            </a>
            <a className="button button-secondary" href="#shoot-the-moon">
              {siteMeta.workCta}
            </a>
          </div>
          <a className="text-action" href="/partners/">
            Event &amp; LED Visuals <span aria-hidden="true">→</span>
          </a>
          <p className="availability">
            <span className="availability__dot" aria-hidden="true" />
            {siteMeta.availability}
          </p>
        </div>

        <div className="hero-art">
          <Ziggurat />
        </div>
      </div>
    </section>
  );
}

const parallax = publicManifest.public.find((asset) => asset.key === 'parallax-commercial');

// PARALLAX is the only exhibition film cleared for public distribution (see publicManifest.json).
// It reuses the Latest Creative Work layout; the film is staged by scripts/prepare-parallax.mjs.
function CommercialProductions() {
  const sendProgress = (event) => {
    const video = event.currentTarget;
    if (!video.duration) return;
    const share = video.currentTime / video.duration;
    if (share >= 0.5) window.zigTrack?.('video_progress', { video_title: 'PARALLAX', video_percent: 50 }, 'parallax:50');
  };
  return (
    <section
      className="section creative-work"
      id="commercial-productions"
      aria-label="Commercial productions"
      tabIndex={-1}
    >
      <article className="gmerica" id="parallax" aria-labelledby="parallax-title">
        <header className="gmerica__head">
          <p className="section-kicker">Commercial production · Product film</p>
          <h2 id="parallax-title">PARALLAX</h2>
          <p className="gmerica__identity">{parallax.edition} · 12 s · 9:16</p>
        </header>

        <figure className="gmerica__poster">
          <video
            src={parallax.path}
            poster={parallax.poster}
            width={parallax.video.width}
            height={parallax.video.height}
            controls
            playsInline
            preload="metadata"
            controlsList="nodownload"
            aria-label="PARALLAX, music and mechanical Foley edition"
            onPlay={() => window.zigTrack?.('video_start', { video_title: 'PARALLAX' }, 'parallax:start')}
            onTimeUpdate={sendProgress}
            onEnded={() => window.zigTrack?.('video_complete', { video_title: 'PARALLAX' }, 'parallax:complete')}
          />
          <figcaption>
            <span>Obsidian &amp; Ruby, with an original score and mechanical Foley</span>
            <span aria-hidden="true">9:16</span>
          </figcaption>
        </figure>

        <div className="gmerica__body">
          <p className="gmerica__lede">
            A twelve-second product film for a mechanical watch: the aperture turns, the ruby surfaces,
            and every gear and escapement is scored by hand.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="#contact"
              data-track="hire_click"
              data-track-label="Hire ENM Studio"
              data-track-location="parallax"
            >
              Hire ENM Studio
            </a>
            <a
              className="button button-outline"
              href={publicManifest.experience.url}
              data-track="enter_experience"
              data-track-label="Enter the Experience"
              data-track-location="parallax"
            >
              {publicManifest.experience.label}
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}

function LatestCreativeWork() {
  return (
    <section
      className="section creative-work"
      id="latest-creative-work"
      aria-label="Latest creative work"
      tabIndex={-1}
    >
      {latestCreativeWork.map((project) => (
        <article
          className="gmerica"
          key={project.id}
          id={project.id}
          aria-labelledby={`${project.id}-title`}
        >
          <header className="gmerica__head">
            <p className="section-kicker">Latest creative work · {project.type}</p>
            <h2 id={`${project.id}-title`}>{project.headline}</h2>
            <p className="gmerica__identity">{project.identity}</p>
          </header>

          <figure className="gmerica__poster">
            <img
              src={project.poster}
              width={project.width}
              height={project.height}
              alt={project.posterAlt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>{project.posterCaption}</span>
              <span aria-hidden="true">9:16</span>
            </figcaption>
          </figure>

          <div className="gmerica__body">
            <p className="gmerica__lede">{project.description}</p>
            <ExternalLink className="button button-primary gmerica__watch" href={project.url}>
              Watch {project.title} on YouTube Shorts
            </ExternalLink>
            <ul className="fact-chips" aria-label={`${project.title} facts`}>
              {project.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <div className="gmerica-readout">
              <p className="gmerica-readout__label">{project.readoutLabel}</p>
              <ol className="gmerica-readout__list" aria-label="Chart points labelled on the poster">
                {project.readout.map((point) => (
                  <li key={point.date}>
                    <span className="gmerica-readout__date">{point.date}</span>
                    <span className="gmerica-readout__price">{point.price}</span>
                    <span className="gmerica-readout__note">{point.note}</span>
                  </li>
                ))}
              </ol>
              <p className="gmerica-readout__caption">{project.readoutNote}</p>
            </div>
            <p className="gmerica__approach">{project.approach}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function BehindTheBuild() {
  return (
    <section
      className="section build-story"
      id="behind-the-build"
      aria-labelledby="build-story-title"
      tabIndex={-1}
    >
      <div className="section-heading">
        <p className="section-kicker">{behindTheBuild.kicker}</p>
        <h2 id="build-story-title">{behindTheBuild.title}</h2>
        <p>{behindTheBuild.intro}</p>
      </div>

      <ol className="build-pipeline" aria-label={behindTheBuild.stagesLabel}>
        {behindTheBuild.stages.map((stage, index) => (
          <li className="build-stage" key={stage.id}>
            <span className="build-stage__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{stage.label}</h3>
            <p>{stage.summary}</p>
            <p className="build-stage__proof">{stage.proof}</p>
          </li>
        ))}
      </ol>

      <div className="build-lab">
        <figure className="build-renders">
          <ul className="build-renders__grid">
            {behindTheBuild.stageRenders.map((render) => (
              <li key={render.id}>
                <img
                  src={render.src}
                  width="432"
                  height="768"
                  alt={render.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="build-renders__name">{render.name}</span>
                <span className="build-renders__setting">{render.setting}</span>
              </li>
            ))}
          </ul>
          <figcaption>{behindTheBuild.stageRendersCaption}</figcaption>
        </figure>

        <ul className="build-toolkit" aria-label={behindTheBuild.toolkitLabel}>
          {behindTheBuild.toolkit.map((tool) => (
            <li key={tool.id}>
              <strong>{tool.name}</strong>
              <span>{tool.body}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="velocity">
        <div className="velocity__headline">
          <p className="section-kicker">{productionVelocity.kicker}</p>
          <h3>
            <span className="velocity__figure">{productionVelocity.figure}</span>{' '}
            <span className="velocity__label">{productionVelocity.label}</span>
          </h3>
        </div>
        <div className="velocity__detail">
          <p>{productionVelocity.body}</p>
          <div className="velocity__track" aria-hidden="true">
            <span>{productionVelocity.trackStart}</span>
            <i />
            <span>{productionVelocity.trackEnd}</span>
          </div>
          <p className="velocity__caveat">{productionVelocity.caveat}</p>
        </div>
      </div>
    </section>
  );
}

function CreativeApplications() {
  return (
    <section
      className="section applications"
      id="creative-applications"
      aria-labelledby="applications-title"
      tabIndex={-1}
    >
      <div className="section-heading">
        <p className="section-kicker">{creativeApplications.kicker}</p>
        <h2 id="applications-title">{creativeApplications.title}</h2>
        <p>{creativeApplications.intro}</p>
      </div>

      <div className="applications__layout">
        <ul className="applications__list" aria-label={creativeApplications.listLabel}>
          {creativeApplications.items.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>

        <figure className="applications__figure">
          <ul className="applications__frames">
            {creativeApplications.specAdFrames.map((frame) => (
              <li key={frame.id}>
                <img
                  src={frame.src}
                  width="250"
                  height="444"
                  alt={frame.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="applications__time">{frame.time}</span>
                <span className="applications__name">{frame.name}</span>
              </li>
            ))}
          </ul>
          <figcaption>{creativeApplications.specAdCaption}</figcaption>
        </figure>

        <div className="applications__cta">
          <div>
            <h3>{creativeApplications.ctaHeading}</h3>
            <p>{creativeApplications.ctaNote}</p>
          </div>
          <a className="button button-primary" href={siteMeta.contactHref}>
            {siteMeta.commissionCta}
            <VisuallyHidden> (opens an email draft)</VisuallyHidden>
          </a>
        </div>
      </div>
    </section>
  );
}

function FactChips({ project }) {
  return (
    <ul className="fact-chips" aria-label={`${project.name} facts`}>
      {project.feature.facts.map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
  );
}

function FeatureReadout({ project }) {
  const lines = [
    ['Hard part', project.feature.hardPart],
    ['Proves', project.feature.proves],
  ].filter(([, text]) => text);

  if (!lines.length) {
    return null;
  }

  return (
    <dl className="feature-readout">
      {lines.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function FeatureSection({ project, variant, media, mediaAction, liveLabel, sourceLabel, onOpen }) {
  const titleId = `${project.id}-title`;
  const live = project.links.live;
  const source = project.links.source;
  const caseStudy = project.links.caseStudy;

  return (
    <section
      className={`section feature feature--${variant}`}
      id={project.id}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <div className="feature__layout">
        <div className="feature__heading">
          <p className="section-kicker">{project.feature.eyebrow}</p>
          <h2 id={titleId}>{project.name}</h2>
        </div>
        <div className="feature__media">{media}</div>
        <div className="feature__body">
          <p className="feature__text">{project.feature.body ?? project.description}</p>
          <FeatureReadout project={project} />
          <FactChips project={project} />
          {project.media?.contentNote ? (
            <p className="feature__content-note">{project.media.contentNote}</p>
          ) : null}
          <div className="feature__actions">
            {live?.href ? (
              <ExternalLink className="button button-primary" href={live.href}>
                {liveLabel}
              </ExternalLink>
            ) : null}
            {mediaAction}
            {sourceLabel && source?.href ? (
              <ExternalLink
                className="button button-outline"
                href={source.href}
                context={`for ${project.name}`}
              >
                {sourceLabel}
              </ExternalLink>
            ) : null}
            {/* A case study page supersedes the Details chamber for the same project. */}
            {caseStudy?.href ? (
              <a className="button button-secondary" href={caseStudy.href}>
                Case study
                <VisuallyHidden>: {project.name}</VisuallyHidden>
              </a>
            ) : (
              <DetailsButton project={project} onOpen={onOpen} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ project, onOpen }) {
  const live = project.links.live;

  return (
    <article className="work-card">
      <div className="work-card__thumb">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.thumbPosition ?? project.visualPosition ?? 'center' }}
        />
      </div>
      <div className="work-card__body">
        <h3>{project.name}</h3>
        <p>{project.oneLiner}</p>
        <p className="work-card__stack">{project.stack}</p>
      </div>
      <div className="work-card__actions">
        {live?.href ? (
          <ExternalLink className="text-action" href={live.href} context={project.name}>
            Open
          </ExternalLink>
        ) : null}
        <DetailsButton project={project} onOpen={onOpen} className="text-action" />
      </div>
    </article>
  );
}

function WorkSection({ onOpen }) {
  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <p className="section-kicker">More shipped work</p>
        <h2 id="work-title">Different problems. Same standard.</h2>
        <p>Smaller products and experiments that prove different parts of the stack.</p>
      </div>
      <ul className="work-grid">
        {supportingProjects.map((project) => (
          <li key={project.id}>
            <WorkCard project={project} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <div className="section-heading">
        <p className="section-kicker">How I build with AI</p>
        <h2 id="process-title">AI makes the loop faster. The standard stays human.</h2>
      </div>
      <ol className="process-steps">
        {processSteps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-step__index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="process-evidence">{processEvidence}</p>
    </section>
  );
}

function LabSection() {
  return (
    <section className="section lab-section" id="lab" aria-labelledby="lab-title">
      <div className="section-heading">
        <p className="section-kicker">Lab</p>
        <h2 id="lab-title">Experiments worth keeping around.</h2>
      </div>
      <ul className="lab-list">
        {labProjects.map((project) => (
          <li className="lab-item" key={project.id}>
            <div>
              <h3>{project.name}</h3>
              <p>{project.oneLiner}</p>
            </div>
            {project.links.live?.href ? (
              <ExternalLink
                className="text-action"
                href={project.links.live.href}
                context={project.name}
              >
                Open
              </ExternalLink>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function copyWithSelection(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

function ContactSection() {
  const [copyStatus, setCopyStatus] = useState('');
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      copied = true;
    } catch {
      copied = copyWithSelection(siteMeta.email);
    }
    setCopyStatus(
      copied ? 'Email address copied.' : 'Copy failed. Select the address to copy it.',
    );
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyStatus(''), 4000);
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-panel__intro">
          <p className="section-kicker">Commissions & agency overflow</p>
          <h2 id="contact-title">{siteMeta.contactHeading}</h2>
          <p>{siteMeta.contactGuidance}</p>
          <ul className="contact-services" aria-label="Commission work">
            {implementationServices.map((service) => (
              <li key={service.title}>
                <strong>{service.title}</strong>
                <span>{service.description}</span>
              </li>
            ))}
          </ul>
          <div className="contact-actions">
            <a className="button button-primary" href={siteMeta.contactHref}>
              {siteMeta.commissionCta}
              <VisuallyHidden> (opens an email draft)</VisuallyHidden>
            </a>
            <button className="button button-secondary" type="button" onClick={copyEmail}>
              Copy email
            </button>
          </div>
          <a className="contact-email__address contact-actions__address" href={siteMeta.contactHref}>
            {siteMeta.email}
          </a>
          <p className="copy-status" role="status">
            {copyStatus}
          </p>
          <a className="contact-route" href="/partners/">
            <span>Explore ENM Studio Motion Services</span>
            <span className="contact-route__arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div className="contact-panel__routes">
          <ul className="build-offers" aria-label="Build sprints">
            {buildOffers.map((offer) => (
              <li className="build-offer" key={offer.id}>
                <h3>{offer.label}</h3>
                <p>{offer.summary}</p>
                <a className="text-action build-offer__action" href={offer.href}>
                  {offer.action}
                  <VisuallyHidden> (opens an email draft)</VisuallyHidden>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="contact-routes">
            {emailRoutes.map((route) => (
              <li key={route.id}>
                <a className="contact-route" href={route.href}>
                  <span>{route.label}</span>
                  <VisuallyHidden> (opens an email draft)</VisuallyHidden>
                  <span className="contact-route__arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {profileLinks.length ? (
            <ul className="contact-profiles">
              {profileLinks.map((link) => (
                <li key={link.label}>
                  <ExternalLink className="text-action" href={link.href}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ProjectChamber({ project, onClose }) {
  const chamberRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) {
      return undefined;
    }

    const previouslyFocusedElement = document.activeElement;
    const unlockScroll = lockBodyScroll();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableElements = chamberRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
      previouslyFocusedElement?.focus?.();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const chamberTitleId = `project-chamber-title-${project.id}`;
  const chamberDescriptionId = `project-chamber-description-${project.id}`;
  const chamberLinks = [
    { type: 'Live', ...project.links.live },
    { type: 'Source', ...project.links.source },
    { type: 'Case study', ...project.links.caseStudy },
  ].filter((link) => link.href);
  const isPermitPulse = project.chamberVariant === 'permitpulse';

  return (
    <div className="chamber-backdrop" role="presentation" onClick={onClose}>
      <section
        className={`project-chamber ${
          project.chamberVariant ? `project-chamber--${project.chamberVariant}` : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={chamberTitleId}
        aria-describedby={chamberDescriptionId}
        onClick={(event) => event.stopPropagation()}
        ref={chamberRef}
      >
        <button
          className="chamber-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          ref={closeButtonRef}
        >
          Close
        </button>
        <div className="chamber-header">
          <p className="section-kicker">Project detail</p>
          {project.badge ? <span className="flagship-badge">{project.badge}</span> : null}
          <h2 id={chamberTitleId}>{project.name}</h2>
          {project.subtitle ? <p className="chamber-subtitle">{project.subtitle}</p> : null}
          <span className={`status status--${project.statusTone}`}>{project.status}</span>
        </div>

        <div className="chamber-category">{project.category}</div>
        {project.media ? (
          <div className="chamber-media">
            <FlagshipMedia media={project.media} />
          </div>
        ) : (
          <div className={`chamber-gallery ${project.detailImage ? 'has-pair' : ''}`}>
            <ProjectArtifact project={project} />
            {project.detailImage ? (
              <figure className="detail-artifact">
                <img
                  src={project.detailImage.src}
                  alt={project.detailImage.alt}
                  width={project.detailImage.width}
                  height={project.detailImage.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{project.detailImage.label}</figcaption>
              </figure>
            ) : null}
          </div>
        )}
        <div className="chamber-summary">
          <span>{isPermitPulse ? 'Service + system brief' : 'Short description'}</span>
          <p className="chamber-description" id={chamberDescriptionId}>
            {project.description}
          </p>
        </div>

        {chamberLinks.length ? (
          <div
            className="chamber-links chamber-links--primary"
            aria-label={`${project.name} project links`}
          >
            {chamberLinks.map((link) => {
              // Site-relative links (a case study page) stay in this tab.
              const external = !link.href.startsWith('/');
              return (
                <a
                  className="chamber-link"
                  href={link.href}
                  key={link.type}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span>{link.type}</span>
                  <strong>{link.label}</strong>
                  <small>
                    {external ? (
                      <>
                        Public link<VisuallyHidden> (opens in a new tab)</VisuallyHidden>
                      </>
                    ) : (
                      'On this site'
                    )}
                  </small>
                </a>
              );
            })}
          </div>
        ) : null}

        {project.operationalFlow ? <ProjectFlow project={project} /> : null}

        {isPermitPulse ? <PermitPulseArtifactStory project={project} /> : null}

        <div className="chamber-grid">
          {project.ownership ? (
            <>
              {[
                ['objective', 'The objective'],
                ['decisions', 'My decisions & responsibilities'],
                ['aiRole', 'How AI contributed'],
                ['verification', 'What was checked'],
                ['result', 'Working result'],
                ['buyerUse', 'What I can build for you'],
              ].map(([key, label]) => (
                <div className="chamber-block" key={key}>
                  <span>{label}</span>
                  <p>{project.ownership[key]}</p>
                </div>
              ))}
            </>
          ) : null}
          <div className="chamber-block chamber-block--wide">
            <span>What it proves</span>
            <p>{project.proves}</p>
          </div>
          <div className="chamber-block">
            <span>Hard part</span>
            <p>{project.hardPart}</p>
          </div>
          <div className="chamber-block">
            <span>How it was built</span>
            <p>{project.howBuilt}</p>
          </div>
          {project.currentStatus ? (
            <div className="chamber-block chamber-block--wide">
              <span>Current status</span>
              <p>{project.currentStatus}</p>
            </div>
          ) : null}
        </div>

        {isPermitPulse ? <PermitPulseSystemNotes project={project} /> : null}

        <div className="chamber-evidence">
          <div>
            <span>Proof signals</span>
            <div className="signal-list">
              {project.proofSignals.map((signal) => (
                <span key={signal}>{signal}</span>
              ))}
            </div>
          </div>
          {project.tags?.length ? (
            <div>
              <span>Stack and tags</span>
              <div className="signal-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [reelProject, setReelProject] = useState(null);
  const reelDialogRef = useRef(null);
  const closeChamber = useCallback(() => setSelectedProject(null), []);
  const openReel = useCallback((project) => {
    if (project.media.playWithSound) {
      // Mount and play within the original tap so mobile browsers retain the audio gesture.
      flushSync(() => setReelProject(project));
      reelDialogRef.current?.playFromGesture();
    } else {
      setReelProject(project);
    }
  }, []);
  const closeReel = useCallback(() => setReelProject(null), []);
  const flagshipMedia = flagshipProject.media;
  // Preview loops pause behind any modal.
  const loopsPaused = Boolean(reelProject || selectedProject);

  // The chamber and the reel are this page's in-app views: one virtual page view per open view.
  useEffect(() => {
    if (selectedProject) {
      window.zigTrack?.('page_view', {
        page_path: `/work/${selectedProject.id}/details`,
        page_title: `${selectedProject.name} · The Ziggurat`,
      });
    }
  }, [selectedProject]);
  useEffect(() => {
    if (reelProject) {
      window.zigTrack?.('video_start', { video_title: reelProject.name }, `reel:${reelProject.id}`);
    }
  }, [reelProject]);

  return (
    <>
      <a className="skip-link" href="#latest-creative-work">
        Skip to latest creative work
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <CommercialProductions />
        <LatestCreativeWork />
        <BehindTheBuild />
        <CreativeApplications />
        <FeatureSection
          project={flagshipProject}
          variant="flagship"
          media={<FlagshipMedia media={flagshipMedia} preview paused={loopsPaused} />}
          mediaAction={
            flagshipMedia.reel ? (
              <WatchReelButton
                project={flagshipProject}
                onOpen={() => openReel(flagshipProject)}
                className={`button ${
                  flagshipProject.links.live?.href ? 'button-outline' : 'button-primary'
                }`}
              />
            ) : null
          }
          liveLabel="Play it live"
          onOpen={setSelectedProject}
        />
        <FeatureSection
          project={permitPulseProject}
          variant="major"
          media={<FeatureImage project={permitPulseProject} />}
          liveLabel="Visit PermitPulse"
          onOpen={setSelectedProject}
        />
        <FeatureSection
          project={daemonV12Project}
          variant="daemonv12"
          media={<FlagshipMedia media={daemonV12Project.media} preview paused={loopsPaused} />}
          liveLabel="Visit DaemonV12"
          sourceLabel="View source"
          onOpen={setSelectedProject}
        />
        {/* Archived mode retires the showcase: no film media exists to show. See deadChannelPublication.json. */}
        {deadChannelArchived ? null : (
          <FeatureSection
            project={deadChannelProject}
            variant="channel"
            media={<FlagshipMedia media={deadChannelProject.media} preview paused={loopsPaused} />}
            mediaAction={
              <WatchReelButton
                project={deadChannelProject}
                onOpen={() => openReel(deadChannelProject)}
                label={deadChannelProject.media.watchLabel}
                className="button button-primary"
              />
            }
            onOpen={setSelectedProject}
          />
        )}
        <WorkSection onOpen={setSelectedProject} />
        <ProcessSection />
        <LabSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <ProjectChamber project={selectedProject} onClose={closeChamber} />
      {reelProject ? (
        <ReelDialog ref={reelDialogRef} project={reelProject} onClose={closeReel} />
      ) : null}
    </>
  );
}

// A case study URL missing its trailing slash can fall back to this page on hosts that
// serve the homepage for unknown paths (vite preview does). Forward it to the real page.
const caseStudyPath = `${window.location.pathname}/`;
if (publicProjects.some((project) => project.links.caseStudy?.href === caseStudyPath)) {
  window.location.replace(`${caseStudyPath}${window.location.search}${window.location.hash}`);
} else {
  createRoot(document.getElementById('root')).render(<App />);
}
