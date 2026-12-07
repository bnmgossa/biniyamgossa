import { useRef, useState } from 'react';
import {
  ExternalLink,
  Maximize2,
  MonitorPlay,
  Network,
  Play,
  X,
} from 'lucide-react';

import { personalProjects } from '../../data/personalProjects';
import { academicProjects } from '../../data/academicProjects';
import {
  googleDrivePreview,
  isGoogleDriveUrl,
} from '../../data/data';

const createProjectGroups = (projects) => [
  {
    id: 'it',
    label: 'IT & Systems',
    activeClass:
      'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20',
    textClass: 'text-emerald-600',
    dotClass: 'bg-emerald-500',
    projects: projects.filter((project) => project.category === 'it'),
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    activeClass:
      'bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/20',
    textClass: 'text-blue-600',
    dotClass: 'bg-blue-500',
    projects: projects.filter((project) => project.category === 'frontend'),
  },
];

const ProjectShowcase = () => {
  const [activeGroupId, setActiveGroupId] = useState('it');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const driveFrameRef = useRef(null);

  const showcaseProjects = [...personalProjects, ...academicProjects];
  const projectGroups = createProjectGroups(showcaseProjects);
  const activeGroup =
    projectGroups.find((group) => group.id === activeGroupId) ||
    projectGroups[0];

  const openVideo = (project) => {
    if (project.video && isGoogleDriveUrl(project.video)) {
      setSelectedVideo(project);
    }
  };

  const closeVideo = () => setSelectedVideo(null);

  const enterVideoFullscreen = async () => {
    const frame = driveFrameRef.current;
    if (!frame) return;

    try {
      if (frame.requestFullscreen) {
        await frame.requestFullscreen();
      } else if (frame.webkitRequestFullscreen) {
        frame.webkitRequestFullscreen();
      }
    } catch (error) {
      // The built-in Google Drive fullscreen control remains available.
    }
  };

  return (
    <>
      <section id="showcase" className="space-y-7 -mt-8">
        {/* Section heading */}
        <div className="flex items-center gap-4 px-1">
          <div className="shrink-0">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500">
              03. Showcase
            </p>
            <h2 className="mt-1 text-2xl font-black uppercase tracking-tighter text-gray-900 dark:text-white md:text-4xl">
              Work in <span className="text-blue-500">motion</span>
            </h2>
          </div>
          <div className="h-px flex-1 bg-linear-to-r from-emerald-500 via-blue-500 to-transparent" />
        </div>

        {/* Category tabs */}
        <div className="mx-auto w-full max-w-3xl">
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-black/10 bg-gray-50 p-1.5 dark:border-white/10 dark:bg-gray-900">
            {projectGroups.map((group) => {
              const isActive = activeGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={`
                    rounded-xl border px-3 py-3 text-[10px] font-black
                    uppercase tracking-wider transition-all duration-300
                    md:text-xs
                    ${
                      isActive
                        ? group.activeClass
                        : 'border-transparent text-gray-500 hover:bg-white hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white'
                    }
                  `}
                >
                  {group.label}
                  <span className="ml-1 opacity-60">({group.projects.length})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active category */}
        <div className="flex items-center gap-2 px-1">
          <span className={`h-2 w-2 rounded-full ${activeGroup.dotClass}`} />
          <h3 className={`text-sm font-black uppercase tracking-[0.16em] ${activeGroup.textClass}`}>
            {activeGroup.label}
          </h3>
          <div className="h-px flex-1 bg-linear-to-r from-black/10 to-transparent dark:from-white/10" />
        </div>

        {/* Project cards */}
        <div className="mx-auto grid w-full max-w-270 grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {!activeGroup.projects.length && (
            <p className="col-span-full py-10 text-center text-sm text-gray-500">
              No projects in this category.
            </p>
          )}

          {activeGroup.projects.map((project, index) => {
            const hasDriveVideo =
              project.video && isGoogleDriveUrl(project.video);

            return (
              <article
                key={`${project.title}-${index}`}
                className="
                  group w-full max-w-105 min-w-0 overflow-hidden rounded-2xl
                  border border-black/10 bg-white shadow-[0_6px_25px_rgba(0,0,0,0.06)]
                  transition-all duration-300 hover:-translate-y-1
                  hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]
                  dark:border-white/10 dark:bg-gray-900
                "
              >
                {/* Consistent 16:9 project media */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : hasDriveVideo ? (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_70%_20%,rgba(16,185,129,0.28),transparent_45%),linear-gradient(135deg,#071522_0%,#101c2b_55%,#07111b_100%)] p-5 sm:p-7">
                      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.25)_1px,transparent_1px)] [background-size:28px_28px]" />
                      <div className="relative z-10 w-full max-w-xs">
                        <div className="mb-3 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
                          <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-emerald-300 sm:text-[10px]">
                            Hands-on lab demonstration
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 sm:h-14 sm:w-14">
                            <Network size={26} strokeWidth={1.6} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xl font-black tracking-tight text-white sm:text-2xl">
                              CISCO <span className="text-emerald-300">2960</span>
                            </p>
                            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-[10px]">
                              Switching · VLAN configuration
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['VLAN 10', 'VLAN 20', 'VTP', 'Switch CLI'].map((tag) => (
                            <span key={tag} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[8px] font-bold tracking-wider text-slate-300 sm:text-[9px]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gray-100 text-xs font-bold uppercase tracking-widest text-gray-400 dark:bg-gray-800">
                      Preview unavailable
                    </div>
                  )}

                  {hasDriveVideo ? (
                    <>
                      <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
                      <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-white backdrop-blur-md">
                        Video demo
                      </span>
                      <button
                        type="button"
                        onClick={() => openVideo(project)}
                        aria-label={`Play ${project.title} demonstration`}
                        className="
                          absolute inset-0 flex items-center justify-center
                          focus:outline-none focus-visible:ring-4
                          focus-visible:ring-inset focus-visible:ring-emerald-400
                        "
                      >
                        <span className="
                          flex h-14 w-14 items-center justify-center rounded-full
                          border border-white/50 bg-emerald-500 text-white
                          shadow-[0_8px_30px_rgba(16,185,129,.4)]
                          transition-all duration-300 group-hover:scale-110
                          group-hover:bg-emerald-400 sm:h-16 sm:w-16
                        ">
                          <Play size={25} fill="currentColor" className="ml-1" />
                        </span>
                        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-2.5 py-2 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                          <MonitorPlay size={13} />
                          Watch demo
                        </span>
                      </button>
                    </>
                  ) : (
                    <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-black/65 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-white backdrop-blur-sm">
                      Project
                    </span>
                  )}
                </div>

                {/* Project details */}
                <div className="space-y-3.5 p-4 md:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-500">
                        Featured project
                      </p>
                      <h3 className="mt-1 text-base font-black leading-tight tracking-tight text-gray-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>

                    {hasDriveVideo ? (
                      <button
                        type="button"
                        onClick={() => openVideo(project)}
                        aria-label={`Watch ${project.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-all hover:scale-105 hover:bg-emerald-500 hover:text-white"
                      >
                        <Play size={14} fill="currentColor" />
                      </button>
                    ) : project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-500/20 text-blue-500 transition-all hover:bg-blue-500 hover:text-white"
                      >
                        <ExternalLink size={15} />
                      </a>
                    ) : null}
                  </div>

                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/10 bg-gray-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-gray-500 dark:border-white/10 dark:bg-gray-800 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Video opens in a dedicated responsive player instead of squeezing
          Google's entire preview interface into the project card. */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedVideo.title} video player`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeVideo();
          }}
        >
          <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400">
                  Project demonstration
                </p>
                <h3 className="truncate text-sm font-bold text-white sm:text-base">
                  {selectedVideo.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={enterVideoFullscreen}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-400/20"
                  aria-label="View video fullscreen"
                  title="View fullscreen"
                >
                  <Maximize2 size={14} />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
                <a
                  href={googleDrivePreview(selectedVideo.video)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 sm:inline-flex"
                >
                  Open in Drive <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={closeVideo}
                  aria-label="Close video player"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              ref={driveFrameRef}
              className="relative aspect-video w-full overflow-hidden bg-black"
            >
              <iframe
                src={googleDrivePreview(selectedVideo.video)}
                title={`${selectedVideo.title} demonstration video`}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <p className="text-xs text-slate-400">
                Cisco switching lab · VLAN configuration
              </p>
              <a
                href={googleDrivePreview(selectedVideo.video)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 transition hover:text-emerald-300 sm:hidden"
              >
                Open in Drive <ExternalLink size={12} />
              </a>
              <button
                type="button"
                onClick={closeVideo}
                className="hidden text-xs font-semibold text-slate-400 transition hover:text-white sm:block"
              >
                Close player
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectShowcase;
