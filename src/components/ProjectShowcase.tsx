import React, { useMemo, useState } from 'react';
import { getIconSrc } from '@/lib/utils';

export type ProjectCategory = 'AI & ML' | 'Data Analytics' | 'Web & Mobile';

export interface ShowcaseProject {
    slug: string;
    title: string;
    type: string;
    category: ProjectCategory;
    featured: boolean;
    metrics?: Array<{ value: string; label: string }>;
    role?: string | null;
    hasImage: boolean;
    imageSrc?: string;
    year: string;
    monthYear: string;
    description: string;
    demo?: string | null;
    sourceModel?: string | null;
    sourceClient?: string | null;
    sourceServer?: string | null;
    sourceColab?: string | null;
    stack: string[];
    contributors?: Array<{
        role: string;
        name: string;
        link?: string | null;
    }>;
}

interface ProjectShowcaseProps {
    projects: ShowcaseProject[];
}

const FILTER_TABS: Array<'All' | ProjectCategory> = [
    'All',
    'AI & ML',
    'Data Analytics',
    'Web & Mobile',
];

const isRealExternalLink = (url?: string | null): url is string => {
    if (!url) return false;
    const normalized = url.trim().replace(/\/+$/, '');
    return (
        normalized.startsWith('http') &&
        normalized !== 'https://www.linkedin.com' &&
        normalized !== 'https://www.linkedin.com/in'
    );
};

const ExternalIcon = () => (
    <svg className="size-3.5 md:size-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
);

const TechPill: React.FC<{ tech: string; compact?: boolean }> = ({ tech, compact = false }) => {
    const [imgFailed, setImgFailed] = useState(false);
    const iconSrc = getIconSrc(tech);

    return (
        <span
            className={`bg-[#f6f6f6] border border-[#e5e7eb] inline-flex items-center gap-1.5 rounded-full shrink-0 ${
                compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs md:text-sm'
            }`}
        >
            {iconSrc && !imgFailed && (
                <span className={`${compact ? 'size-3.5' : 'size-4'} shrink-0 flex items-center justify-center`}>
                    <img
                        src={iconSrc}
                        alt=""
                        aria-hidden="true"
                        width="16"
                        height="16"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain block"
                        onError={() => setImgFailed(true)}
                    />
                </span>
            )}
            <span className="font-medium leading-[1.2] text-[#535862] whitespace-nowrap">{tech}</span>
        </span>
    );
};

const ActionLinks: React.FC<{ project: ShowcaseProject; compact?: boolean }> = ({ project, compact = false }) => {
    const baseBtn = compact
        ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors'
        : 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs md:text-sm font-medium transition-colors';

    const hasAny =
        project.demo ||
        project.sourceClient ||
        project.sourceServer ||
        project.sourceModel ||
        project.sourceColab;

    if (!hasAny) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            {project.demo && (
                <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${baseBtn} bg-[#0f0f0f] text-white hover:bg-[#2a2a2a]`}
                >
                    <ExternalIcon />
                    <span>Live Demo</span>
                </a>
            )}
            {project.sourceClient && (
                <a
                    href={project.sourceClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${baseBtn} bg-white border border-[#d5d7da] text-[#0f0f0f] hover:bg-[#f6f6f6]`}
                >
                    <ExternalIcon />
                    <span>Client</span>
                </a>
            )}
            {project.sourceServer && (
                <a
                    href={project.sourceServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${baseBtn} bg-white border border-[#d5d7da] text-[#0f0f0f] hover:bg-[#f6f6f6]`}
                >
                    <ExternalIcon />
                    <span>Server</span>
                </a>
            )}
            {project.sourceModel && (
                <a
                    href={project.sourceModel}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${baseBtn} bg-white border border-[#d5d7da] text-[#0f0f0f] hover:bg-[#f6f6f6]`}
                >
                    <ExternalIcon />
                    <span>{project.sourceClient ? 'Model' : 'GitHub'}</span>
                </a>
            )}
            {project.sourceColab && (
                <a
                    href={project.sourceColab}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${baseBtn} bg-[#e37125] text-white hover:bg-[#d1651f]`}
                >
                    <img
                        src="/assets/icons/Colab.svg"
                        alt=""
                        aria-hidden="true"
                        width="16"
                        height="16"
                        className="size-4 object-contain shrink-0"
                        loading="lazy"
                    />
                    <span>Colab</span>
                </a>
            )}
        </div>
    );
};

const ContributorsList: React.FC<{ contributors: NonNullable<ShowcaseProject['contributors']> }> = ({ contributors }) => (
    <div className="flex flex-col gap-2.5 pt-2">
        {contributors.map((contributor, idx) => {
            const validLink = isRealExternalLink(contributor.link);
            const content = (
                <>
                    <span className={`size-4 shrink-0 mt-0.5 ${validLink ? 'text-[#0f0f0f] group-hover:text-[#e37125]' : 'text-[#a4a7ae]'} transition-colors`}>
                        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                    </span>
                    <div className="flex flex-col min-w-0">
                        <span className={`text-sm font-medium text-[#0f0f0f] leading-[1.3] ${validLink ? 'group-hover:text-[#e37125]' : ''} transition-colors`}>
                            {contributor.name.trim()}
                        </span>
                        <span className="text-xs text-[#717680] leading-[1.3]">{contributor.role}</span>
                    </div>
                </>
            );

            return validLink ? (
                <a
                    key={idx}
                    href={contributor.link!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 group w-fit"
                >
                    {content}
                </a>
            ) : (
                <div key={idx} className="flex items-start gap-2">
                    {content}
                </div>
            );
        })}
    </div>
);

const FeaturedProjectCard: React.FC<{ project: ShowcaseProject }> = ({ project }) => {
    const [imageFailed, setImageFailed] = useState(false);
    const [showAllStack, setShowAllStack] = useState(false);
    const [showContributors, setShowContributors] = useState(false);

    const showImage = project.hasImage && Boolean(project.imageSrc) && !imageFailed;
    const maxVisibleStack = 6;
    const visibleStack = showAllStack ? project.stack : project.stack.slice(0, maxVisibleStack);
    const hiddenStackCount = project.stack.length - maxVisibleStack;

    return (
        <article className="bg-white border border-[#e9eaeb] rounded-[20px] overflow-hidden flex flex-col hover:border-[#d5d7da] hover:shadow-[0_10px_30px_rgba(15,15,15,0.06)] transition-all duration-200">
            {/* Visual Header: Image OR KPI Stat Banner */}
            {showImage && project.imageSrc ? (
                <div className="relative aspect-[16/10] w-full bg-[#f6f6f6] overflow-hidden border-b border-[#f0f1f3]">
                    <img
                        src={project.imageSrc}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                        className="w-full h-full object-contain"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                        <span className="bg-white/95 backdrop-blur-xs border border-[#e5e7eb] px-3 py-1 rounded-full text-xs font-medium text-[#535862]">
                            {project.category}
                        </span>
                        <span className="bg-white/95 backdrop-blur-xs border border-[#e5e7eb] px-3 py-1 rounded-full text-xs font-medium text-[#717680] tabular-nums">
                            {project.monthYear}
                        </span>
                    </div>
                </div>
            ) : (
                <div className="relative aspect-[16/10] w-full bg-[#0f0f0f] text-white p-5 md:p-6 flex flex-col justify-between overflow-hidden">
                    <div
                        className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full opacity-25 blur-3xl"
                        style={{ background: 'radial-gradient(circle, #e37125 0%, transparent 70%)' }}
                        aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-between gap-2">
                        <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-xs font-medium text-white/90">
                            {project.type}
                        </span>
                        <span className="text-xs font-medium text-white/60 tabular-nums">
                            {project.monthYear}
                        </span>
                    </div>

                    {project.metrics && project.metrics.length > 0 ? (
                        <div className="relative grid grid-cols-3 gap-3 my-auto py-3">
                            {project.metrics.slice(0, 3).map((metric, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col gap-1">
                                    <span className="text-xl sm:text-2xl md:text-[26px] font-semibold tracking-[-0.02em] text-[#f58a4a] leading-none">
                                        {metric.value}
                                    </span>
                                    <span className="text-[11px] sm:text-xs text-white/75 leading-[1.3]">
                                        {metric.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="relative my-auto">
                            <p className="text-2xl font-semibold text-white/90">{project.title}</p>
                        </div>
                    )}

                    <div className="relative flex items-center gap-2 text-xs text-white/60">
                        <span className="size-1.5 rounded-full bg-[#e37125]" aria-hidden="true" />
                        <span className="truncate">{project.stack.slice(0, 4).join(' · ')}</span>
                    </div>
                </div>
            )}

            {/* Card Body */}
            <div className="p-5 md:p-6 flex flex-col gap-4 flex-1">
                <div className="flex flex-col gap-1.5">
                    {project.role && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#e37125]">
                            {project.role}
                        </span>
                    )}
                    <h3 className="text-xl md:text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-[#0f0f0f]">
                        {project.title}
                    </h3>
                </div>

                {/* Highlight KPI Pills for Image Cards */}
                {showImage && project.metrics && project.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {project.metrics.map((metric, idx) => (
                            <span
                                key={idx}
                                className="inline-flex items-center gap-1.5 bg-[#fff5ee] border border-[#f8d5bd] px-2.5 py-1 rounded-full text-xs font-medium text-[#b95314]"
                            >
                                <strong className="font-semibold">{metric.value}</strong>
                                <span className="text-[#717680] font-normal">{metric.label}</span>
                            </span>
                        ))}
                    </div>
                )}

                <p className="text-sm md:text-base leading-[1.6] text-[#535862]">
                    {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 md:gap-2 items-center">
                    {visibleStack.map((tech, idx) => (
                        <TechPill key={idx} tech={tech} compact />
                    ))}
                    {hiddenStackCount > 0 && !showAllStack && (
                        <button
                            type="button"
                            onClick={() => setShowAllStack(true)}
                            className="px-2.5 py-1 rounded-full text-xs font-medium text-[#717680] hover:text-[#0f0f0f] bg-[#f6f6f6] border border-[#e5e7eb] cursor-pointer transition-colors"
                        >
                            +{hiddenStackCount} more
                        </button>
                    )}
                </div>

                {/* Contributors Inline Toggle (if present) */}
                {showContributors && project.contributors && project.contributors.length > 0 && (
                    <div className="bg-[#fafafa] border border-[#e9eaeb] rounded-xl p-3.5 animate-fadeIn">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#717680]">
                            Contributors
                        </p>
                        <ContributorsList contributors={project.contributors} />
                    </div>
                )}

                {/* Card Footer: Links & Contributors Button */}
                <div className="mt-auto pt-3 border-t border-[#f0f1f3] flex flex-wrap items-center justify-between gap-2.5">
                    <ActionLinks project={project} />
                    {project.contributors && project.contributors.length > 0 && (
                        <button
                            type="button"
                            aria-expanded={showContributors}
                            onClick={() => setShowContributors((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-[#717680] hover:text-[#0f0f0f] cursor-pointer transition-colors"
                        >
                            <span>{showContributors ? 'Hide team' : `Team (${project.contributors.length})`}</span>
                            <svg
                                className={`size-4 transition-transform duration-200 ${showContributors ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
};

const ArchiveProjectRow: React.FC<{ project: ShowcaseProject }> = ({ project }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    const hasPreviewImage = project.hasImage && Boolean(project.imageSrc) && !imageFailed;

    return (
        <article className="transition-colors">
            <div
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded((prev) => !prev)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsExpanded((prev) => !prev);
                    }
                }}
                className="w-full grid grid-cols-1 md:grid-cols-[64px_1fr_auto] lg:grid-cols-[64px_1fr_auto_auto] gap-3 md:gap-5 items-start md:items-center px-4 sm:px-5 md:px-6 py-4 md:py-5 hover:bg-[#fafafa] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e37125]"
            >
                {/* Year */}
                <span className="text-sm font-medium text-[#a4a7ae] tabular-nums">
                    {project.year}
                </span>

                {/* Title, Role & Highlight Metric */}
                <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base md:text-lg font-semibold text-[#0f0f0f] leading-[1.3]">
                            {project.title}
                        </h4>
                        {project.metrics && project.metrics[0] && (
                            <span className="inline-flex items-center gap-1 bg-[#fff5ee] border border-[#f8d5bd] px-2 py-0.5 rounded-full text-[11px] font-semibold text-[#b95314]">
                                {project.metrics[0].value} {project.metrics[0].label}
                            </span>
                        )}
                    </div>
                    <p className="text-xs md:text-sm text-[#717680]">
                        {project.role ? `${project.role} · ` : ''}
                        {project.category}
                    </p>
                </div>

                {/* Top Stack Preview (Desktop) */}
                <div className="hidden lg:flex items-center gap-1.5 flex-wrap justify-end max-w-[300px]">
                    {project.stack.slice(0, 3).map((tech, idx) => (
                        <TechPill key={idx} tech={tech} compact />
                    ))}
                    {project.stack.length > 3 && (
                        <span className="text-xs font-medium text-[#a4a7ae] pl-1">
                            +{project.stack.length - 3}
                        </span>
                    )}
                </div>

                {/* Quick Links + Expand Button */}
                <div className="flex items-center justify-between md:justify-end gap-2.5 w-full md:w-auto">
                    <ActionLinks project={project} compact />
                    <span
                        className="bg-[#f5f5f5] border border-[#e5e7eb] text-[#0f0f0f] flex items-center justify-center rounded-full shrink-0 size-9 transition-colors"
                        aria-hidden="true"
                    >
                        <svg
                            className={`size-4 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </span>
                </div>
            </div>

            {/* Expanded Details */}
            {isExpanded && (
                <div className="px-4 sm:px-5 md:px-6 pb-5 md:pb-6 pt-1 bg-[#fafafa]/60 animate-fadeIn">
                    <div className={`grid grid-cols-1 ${hasPreviewImage ? 'lg:grid-cols-[260px_1fr]' : ''} gap-5 items-start md:pl-[84px]`}>
                        {hasPreviewImage && project.imageSrc && (
                            <div className="bg-[#f6f6f6] border border-[#e9eaeb] rounded-xl overflow-hidden aspect-[16/10] w-full">
                                <img
                                    src={project.imageSrc}
                                    alt={project.title}
                                    loading="lazy"
                                    decoding="async"
                                    onError={() => setImageFailed(true)}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        )}

                        <div className="flex flex-col gap-4 min-w-0">
                            <p className="text-sm md:text-base leading-[1.6] text-[#535862]">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-1.5">
                                {project.stack.map((tech, idx) => (
                                    <TechPill key={idx} tech={tech} compact />
                                ))}
                            </div>

                            {project.contributors && project.contributors.length > 0 && (
                                <div className="pt-1">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#717680]">
                                        Contributors
                                    </p>
                                    <ContributorsList contributors={project.contributors} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </article>
    );
};

const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projects }) => {
    const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

    const counts = useMemo(() => {
        const map: Record<'All' | ProjectCategory, number> = {
            All: projects.length,
            'AI & ML': 0,
            'Data Analytics': 0,
            'Web & Mobile': 0,
        };
        for (const p of projects) {
            map[p.category] += 1;
        }
        return map;
    }, [projects]);

    const filtered = useMemo(
        () => (activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter)),
        [activeFilter, projects],
    );

    const featuredProjects = filtered.filter((p) => p.featured);
    const archiveProjects = filtered.filter((p) => !p.featured);

    return (
        <div className="flex flex-col gap-8 md:gap-10 w-full">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
                {FILTER_TABS.map((tab) => {
                    const isActive = activeFilter === tab;
                    return (
                        <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveFilter(tab)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e37125] ${
                                isActive
                                    ? 'bg-[#0f0f0f] text-white'
                                    : 'bg-[#f6f6f6] text-[#535862] hover:bg-[#ebebeb]'
                            }`}
                        >
                            <span>{tab}</span>
                            <span
                                className={`text-xs tabular-nums ${
                                    isActive ? 'text-white/75' : 'text-[#a4a7ae]'
                                }`}
                            >
                                {counts[tab]}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Featured Projects Grid */}
            {featuredProjects.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-7 w-full">
                    {featuredProjects.map((project) => (
                        <FeaturedProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            )}

            {/* Compact Expandable Project Archive */}
            {archiveProjects.length > 0 && (
                <div className="flex flex-col gap-4 w-full">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg md:text-xl font-semibold text-[#0f0f0f] tracking-[-0.01em]">
                            {featuredProjects.length > 0 ? 'More Projects' : 'Projects Archive'}
                        </h3>
                        <span className="text-xs md:text-sm text-[#717680]">
                            Click any row for details
                        </span>
                    </div>
                    <div className="bg-white border border-[#e9eaeb] rounded-[20px] divide-y divide-[#e9eaeb] overflow-hidden w-full">
                        {archiveProjects.map((project) => (
                            <ArchiveProjectRow key={project.slug} project={project} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectShowcase;
