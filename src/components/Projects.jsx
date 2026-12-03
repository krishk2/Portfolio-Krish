// src/components/Projects.jsx
import { useRef, useCallback, useState } from 'react';
import { animate } from 'animejs';
import { projects } from '../data/content';
import { useAnimeOnView } from '../hooks/useAnimeOnView';
import GitHubActivity from './GitHubActivity';
import styles from './Projects.module.css';

function ProjectItem({ project, index, onOpenProject }) {
  const itemRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const viewCallback = useAnimeOnView(
    (el) => {
      animate(el, {
        opacity: [0, 1],
        translateY: [35, 0],
        duration: 700,
        delay: index * 90,
        ease: 'out(4)',
      });
    },
    { threshold: 0.05 }
  );

  const mergedRef = useCallback(
    (el) => {
      itemRef.current = el;
      viewCallback(el);
    },
    [viewCallback]
  );

  return (
    <article ref={mergedRef} className={styles.projectItem} style={{ opacity: 0 }}>
      {/* Title & Year Row */}
      <div className={styles.headerRow}>
        <div className={styles.titleWrap}>
          <h3
            className={styles.projectTitle}
            onClick={() => onOpenProject(project)}
            title={`View ${project.title} details`}
          >
            {project.title}
          </h3>
          {project.badge && (
            <span className={styles.badge}>{project.badge}</span>
          )}
        </div>
        <span className={styles.year}>{project.year || '2026'}</span>
      </div>

      {/* Pitch & "How it works →" */}
      <p className={styles.pitchRow}>
        <span className={styles.pitchText}>
          {project.summary || project.description}
        </span>
        <button
          type="button"
          className={styles.howItWorksLink}
          onClick={() => onOpenProject(project)}
          title={`Open focused view with extended description for ${project.title}`}
        >
          How it works <span className={styles.arrowIcon}>→</span>
        </button>
      </p>

      {/* Pill Tags */}
      <div className={styles.tagsRow}>
        {project.tags.map((tag) => (
          <span key={tag} className={styles.pillTag}>
            {tag}
          </span>
        ))}
      </div>

      {/* In-Website Video Player / Preview Frame */}
      <div className={styles.mediaFrame}>
        {project.video ? (
          <div className={styles.videoBox}>
            <div className={styles.playerHeader}>
              <div className={styles.liveIndicator}>
                <span className={styles.liveDot} />
                <span className={styles.liveText}>
                  {isPlaying ? 'STREAMING DEMO' : 'DEMO RECORDING'}
                </span>
              </div>
              <div className={styles.playerHeaderRight}>
                {isPlaying && (
                  <button
                    type="button"
                    className={styles.closePlayerBtn}
                    onClick={() => setIsPlaying(false)}
                    title="Stop inline video player"
                  >
                    ✕ Stop
                  </button>
                )}
                <button
                  type="button"
                  className={styles.expandBtn}
                  onClick={() => onOpenProject(project)}
                  title="Expand to full focused modal view"
                >
                  Expand Details ↗
                </button>
              </div>
            </div>

            {isPlaying ? (
              <iframe
                src={project.video}
                className={styles.iframe}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                title={`${project.title} Video Recording`}
              />
            ) : (
              <div
                className={styles.videoPoster}
                onClick={() => setIsPlaying(true)}
                title={`Play video demo for ${project.title}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsPlaying(true);
                  }
                }}
              >
                {project.thumbnail && (
                  <img
                    src={project.thumbnail}
                    alt=""
                    className={styles.posterImg}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className={styles.posterOverlay}>
                  <div className={styles.playButtonWrap}>
                    <div className={styles.playIconCircle}>
                      <svg viewBox="0 0 24 24" fill="currentColor" className={styles.playSvg}>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className={styles.playText}>Watch Video Demo</span>
                    <span className={styles.playSubtext}>Click to stream demo inline</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : project.thumbnail ? (
          <div className={styles.thumbBox}>
            <img
              src={project.thumbnail}
              alt={`${project.title} preview`}
              className={styles.thumbImg}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.thumbOverlay}>
              <span className={styles.liveTag}>
                {project.live ? '● LIVE DEPLOYMENT' : 'SOURCE REPOSITORY'}
              </span>
              <div className={styles.thumbActions}>
                {(project.live || project.github) && (
                  <a
                    href={project.live || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryLiveBtn}
                  >
                    {project.live ? 'Open Live App ↗' : 'View Source Code ↗'}
                  </a>
                )}
                <button
                  type="button"
                  className={styles.secondaryWorksBtn}
                  onClick={() => onOpenProject(project)}
                >
                  How it works →
                </button>
              </div>
            </div>
          </div>
        ) : project.live ? (
          <div className={styles.liveBox}>
            <div className={styles.liveContent}>
              <span className={styles.liveTag}>● LIVE CLOUD DEPLOYMENT</span>
              <h4 className={styles.liveBoxTitle}>{project.title}</h4>
              <p className={styles.liveBoxSubtitle}>{project.subtitle}</p>
              <div className={styles.liveBoxActions}>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryLiveBtn}
                >
                  Open Live Deployment ↗
                </a>
                <button
                  type="button"
                  className={styles.secondaryWorksBtn}
                  onClick={() => onOpenProject(project)}
                >
                  How it works →
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.repoBox}>
            <div className={styles.liveContent}>
              <span className={styles.liveTag}>SOURCE REPOSITORY</span>
              <h4 className={styles.liveBoxTitle}>{project.title}</h4>
              <p className={styles.liveBoxSubtitle}>{project.subtitle}</p>
              <div className={styles.liveBoxActions}>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryLiveBtn}
                  >
                    View Source Code ↗
                  </a>
                )}
                <button
                  type="button"
                  className={styles.secondaryWorksBtn}
                  onClick={() => onOpenProject(project)}
                >
                  How it works →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick External Links Row */}
      <div className={styles.quickLinksRow}>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkAction}
          >
            Live App ↗
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkAction}
          >
            {project.sourceLabel || 'Source Code'} ↗
          </a>
        )}
        {project.driveFolder && (
          <a
            href={project.driveFolder}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkAction}
          >
            Drive Folder ↗
          </a>
        )}
        {project.demo && project.video && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkAction}
          >
            Direct Video Link ↗
          </a>
        )}
      </div>
    </article>
  );
}

function MoreProjectCard({ project, index, onOpenProject }) {
  const ref = useAnimeOnView(
    (el) =>
      animate(el, {
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 600,
        delay: (index % 2) * 90,
        ease: 'out(4)',
      }),
    { threshold: 0.05 }
  );

  return (
    <article ref={ref} className={styles.moreCard} style={{ opacity: 0 }}>
      {project.thumbnail && (
        <button
          type="button"
          className={styles.moreThumb}
          onClick={() => onOpenProject(project)}
          aria-label={`Open ${project.title} details`}
        >
          <img src={project.thumbnail} alt="" loading="lazy" decoding="async" />
          {project.video && <span className={styles.moreThumbBadge}>▶ Demo video</span>}
        </button>
      )}
      <div className={styles.moreTop}>
        <h4 className={styles.moreTitle}>
          <button type="button" onClick={() => onOpenProject(project)} title={`View ${project.title} details`}>
            {project.title}
          </button>
        </h4>
        {project.badge && <span className={styles.badge}>{project.badge}</span>}
      </div>
      <p className={styles.moreSummary}>{project.summary}</p>
      <div className={styles.moreTags}>
        {project.tags.slice(0, 4).map((tag) => (
          <span key={tag} className={styles.pillTag}>
            {tag}
          </span>
        ))}
      </div>
      <div className={styles.moreLinks}>
        <button type="button" className={styles.linkAction} onClick={() => onOpenProject(project)}>
          How it works →
        </button>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className={styles.linkAction}>
            Live App ↗
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.linkAction}>
            {project.sourceLabel || 'Source'} ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects({ onOpenProject }) {
  const titleRef = useAnimeOnView((el) =>
    animate(el, { opacity: [0, 1], translateY: [20, 0], duration: 600, ease: 'out(4)' })
  );
  const headingRef = useAnimeOnView((el) =>
    animate(el, { opacity: [0, 1], translateY: [25, 0], duration: 700, ease: 'out(4)' })
  );

  const openProject = (p) => {
    if (onOpenProject) onOpenProject(p);
    else window.dispatchEvent(new CustomEvent('open-project', { detail: p }));
  };
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects">
      <div className="container">
        <div className={styles.sectionHeader}>
          <p className="section-label" ref={titleRef} style={{ opacity: 0 }}>
            Projects
          </p>
          <h2 className={styles.sectionHeading} ref={headingRef} style={{ opacity: 0 }}>
            Selected Works
          </h2>
        </div>

        <div className={styles.projectsList}>
          {featured.map((project, i) => (
            <ProjectItem key={project.id} project={project} index={i} onOpenProject={openProject} />
          ))}
        </div>

        {more.length > 0 && (
          <>
            <p className={styles.moreHeading}>More projects</p>
            <div className={styles.moreGrid}>
              {more.map((project, i) => (
                <MoreProjectCard key={project.id} project={project} index={i} onOpenProject={openProject} />
              ))}
            </div>
          </>
        )}

        <p className={styles.moreHeading}>GitHub activity</p>
        <GitHubActivity />
      </div>
    </section>
  );
}
