import React, { useEffect, useState } from 'react';
import type { ProjectMeta } from "@/model/projects";
import { getIconPath } from "@/lib/utils";

interface ProjectCardProps {
    project: ProjectMeta;
    href?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, href }) => {
    const [imageExists, setImageExists] = useState<boolean | null>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const missingProjectImage = project.hasImage === false || imageExists === false;
    const hasProjectImage = !missingProjectImage;

    // Check if image exists
    useEffect(() => {
        if (!href) {
            setImageExists(false);
            return;
        }

        const img = new Image();
        img.onload = () => setImageExists(true);
        img.onerror = () => setImageExists(false);
        img.src = href;
    }, [href]);

    // Get badge text based on project type
    const getBadgeText = () => {
        if (project.type?.toLowerCase().includes('mobile')) return 'Mobile App';
        if (project.type?.toLowerCase().includes('website') || project.type?.toLowerCase().includes('web')) return 'Website App';
        if (project.type?.toLowerCase().includes('deep learning') || project.type?.toLowerCase().includes('neural')) return 'Deep Learning';
        if (project.type?.toLowerCase().includes('machine learning')) return 'Machine Learning';
        return project.type || 'Project';
    };

    // Get badge icon
    const getBadgeIcon = () => {
        const type = project.type?.toLowerCase() || '';
        if (type.includes('mobile')) {
            return (
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            );
        }
        if (type.includes('website') || type.includes('web')) {
            return (
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            );
        }
        return (
            <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        );
    };

    return (
        <div className="flex flex-col gap-4 md:gap-5 lg:gap-6 items-start relative shrink-0 w-full">
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}</style>

            {hasProjectImage && (
                <div className="bg-[#f6f6f6] flex flex-col gap-[11.151px] h-[250px] md:h-[300px] lg:h-[350px] xl:h-[400px] items-center justify-center overflow-hidden py-[14.868px] relative rounded-[16px] md:rounded-[20px] lg:rounded-[24px] shrink-0 w-full">
                    {imageExists && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <img
                                src={href}
                                alt={project.title}
                                className="max-w-full max-h-full object-contain"
                                loading="lazy"
                            />
                        </div>
                    )}
                    <div className="absolute bg-white border border-[#d5d7da] flex gap-1.5 md:gap-2 items-center justify-center left-3 md:left-4 lg:left-5 px-2 md:px-3 lg:px-[14px] py-1.5 md:py-2 rounded-[64px] top-3 md:top-4 lg:top-5">
                        <div className="flex w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 items-center justify-center shrink-0">
                            {getBadgeIcon()}
                        </div>
                        <p className="font-medium leading-[1.2] relative shrink-0 text-[#717680] text-xs md:text-sm lg:text-[16px] text-center tracking-[-0.32px]">
                            {getBadgeText()}
                        </p>
                    </div>
                </div>
            )}

            {/* Project Details */}
            <div className="flex flex-col gap-6 items-start relative shrink-0 w-full">
                {missingProjectImage && (
                    <div className="bg-[#f6f6f6] border border-[#d5d7da] flex gap-1.5 md:gap-2 items-center justify-center px-3 md:px-[14px] py-2 rounded-[64px]">
                        <div className="flex w-4 h-4 md:w-5 md:h-5 items-center justify-center text-[#717680] shrink-0">
                            {getBadgeIcon()}
                        </div>
                        <p className="font-medium leading-[1.2] text-[#717680] text-sm md:text-base text-center tracking-[-0.32px]">
                            {getBadgeText()}
                        </p>
                    </div>
                )}
                {/* Title with Collapse/Expand Toggle */}
                <div className="flex items-center justify-between relative w-full gap-3 md:gap-4 min-w-0">
                    <p className="font-medium leading-[1.2] relative text-[#0f0f0f] text-xl md:text-2xl lg:text-[28px] tracking-[-0.56px] flex-1 min-w-0 break-words">
                        {project.title}
                    </p>
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="bg-[#0f0f0f] flex items-center justify-center p-3 md:p-4 relative rounded-[42.667px] shrink-0 size-11 md:size-14 hover:bg-[#2a2a2a] transition-colors"
                        aria-label={isExpanded ? "Collapse details" : "Expand details"}
                    >
                        <svg 
                            className={`w-6 h-6 md:w-8 md:h-8 text-white transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                {/* Project Info - Collapsible */}
                {isExpanded && (
                <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 items-start relative shrink-0 w-full animate-fadeIn">
                    <div className="flex flex-col gap-4 md:gap-5 lg:gap-6 items-start relative shrink-0 w-full">
                        {/* Project Description */}
                        <div className="flex flex-col md:flex-row font-medium gap-3 md:gap-[60px] items-start leading-[1.2] relative shrink-0 text-base md:text-lg lg:text-[20px] tracking-[-0.4px] w-full">
                            <p className="relative shrink-0 text-[#a4a7ae] w-full md:w-[160px]">
                                Project Description
                            </p>
                            <p className="w-full md:flex-[1_1_0] min-h-px min-w-0 relative text-[#0f0f0f] break-words">
                                {project.description}
                            </p>
                        </div>

                        {/* Role */}
                        <div className="flex flex-col md:flex-row font-medium gap-3 md:gap-[60px] items-start leading-[1.2] relative shrink-0 text-base md:text-lg lg:text-[20px] tracking-[-0.4px] w-full">
                            <p className="relative shrink-0 text-[#a4a7ae] w-full md:w-[160px]">
                                Role
                            </p>
                            <p className="w-full md:flex-[1_1_0] min-h-px min-w-0 relative text-[#0f0f0f] break-words">
                                {project.role}
                            </p>
                        </div>

                        {/* Contributors */}
                        {project.contributors && project.contributors.length > 0 && (
                            <div className="flex flex-col md:flex-row gap-3 md:gap-[60px] items-start relative shrink-0 w-full">
                                <p className="font-medium leading-[1.2] relative shrink-0 text-[#a4a7ae] text-base md:text-lg lg:text-[20px] tracking-[-0.4px] w-full md:w-[160px]">
                                    Contributors
                                </p>
                                <div className="flex w-full md:flex-[1_1_0] flex-col gap-4 md:gap-5 items-start justify-center min-h-px min-w-0 relative">
                                    {project.contributors.map((contributor, index) => (
                                        <a
                                            key={index}
                                            href={contributor.link || '#'}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex gap-2 items-start relative shrink-0 w-full hover:opacity-80 transition-opacity cursor-pointer group"
                                        >
                                            <div className="h-[25.325px] relative shrink-0 w-[30px] text-[#0f0f0f] group-hover:text-[#e37125] transition-colors">
                                                <svg className="w-[30px] h-[25.325px]" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                                </svg>
                                            </div>
                                            <div className="flex flex-1 flex-col font-medium gap-1 items-start justify-center leading-[1.2] min-h-px min-w-0 relative text-base md:text-lg lg:text-[20px] tracking-[-0.4px]">
                                                <p className="relative text-[#0f0f0f] group-hover:text-[#e37125] transition-colors">
                                                    {contributor.name}
                                                </p>
                                                <p className="min-w-full relative shrink-0 text-[#a4a7ae]">
                                                    {contributor.role}
                                                </p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tech Stack (if exists) */}
                        {project.stack && project.stack.length > 0 && (
                            <div className="flex flex-col md:flex-row gap-3 md:gap-[60px] items-start relative shrink-0 w-full">
                                <p className="font-medium leading-[1.2] relative shrink-0 text-[#a4a7ae] text-base md:text-lg lg:text-[20px] tracking-[-0.4px] w-full md:w-[160px]">
                                    Tech Stack
                                </p>
                                <div className="content-center flex w-full md:flex-[1_1_0] flex-wrap gap-2 md:gap-3 items-center min-h-px min-w-0 relative">
                                    {project.stack.map((tech, index) => {
                                        const iconPath = getIconPath(tech);
                                        
                                        return (
                                            <div key={index} className="bg-[#f6f6f6] border border-[#d5d7da] flex gap-1.5 md:gap-2 items-center justify-center px-3 md:px-[14px] py-1.5 md:py-2 rounded-[64px] shrink-0">
                                                <div className="h-5 md:h-6 lg:h-[26.341px] relative shrink-0 w-5 md:w-6 lg:w-[24px] flex items-center justify-center bg-transparent">
                                                    <img
                                                        src={`/assets/icons/${iconPath}.svg`}
                                                        alt={tech}
                                                        className="w-full h-full object-contain block"
                                                        style={{ display: 'block', background: 'transparent' }}
                                                        loading="lazy"
                                                        onError={(e) => {
                                                            // Hide icon if it fails to load
                                                            (e.target as HTMLImageElement).style.display = 'none';
                                                        }}
                                                    />
                                                </div>
                                                <p className="font-medium leading-[1.2] relative shrink-0 text-[#717680] text-sm md:text-base lg:text-[18px] text-center tracking-[-0.36px]">
                                                    {tech}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 md:gap-3 items-start relative shrink-0 w-full">
                        {project.sourceClient && (
                            <a
                                href={project.sourceClient}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white border border-[#a4a7ae] flex gap-1.5 md:gap-2 items-center justify-center px-4 md:px-6 py-3 md:py-4 rounded-[14px] max-w-full hover:bg-neutral-50 transition-colors"
                            >
                                <svg className="h-5 md:h-6 relative shrink-0 w-5 md:w-6 text-[#0f0f0f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <p className="font-medium leading-[1.2] relative text-[#0f0f0f] text-sm md:text-base lg:text-[20px] text-center tracking-[-0.4px]">
                                    Client Source
                                </p>
                            </a>
                        )}
                        {project.sourceModel && (
                            <a
                                href={project.sourceModel}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white border border-[#a4a7ae] flex gap-1.5 md:gap-2 items-center justify-center px-4 md:px-6 py-3 md:py-4 rounded-[14px] max-w-full hover:bg-neutral-50 transition-colors"
                            >
                                <svg className="h-5 md:h-6 relative shrink-0 w-5 md:w-6 text-[#0f0f0f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <p className="font-medium leading-[1.2] relative text-[#0f0f0f] text-sm md:text-base lg:text-[20px] text-center tracking-[-0.4px]">
                                    Model Source
                                </p>
                            </a>
                        )}
                        {project.sourceColab && (
                            <a
                                href={project.sourceColab}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#e37125] flex gap-1.5 md:gap-2 items-center justify-center px-4 md:px-6 py-3 md:py-4 rounded-[14px] max-w-full hover:bg-[#d1651f] transition-colors"
                            >
                                <img
                                    src="/assets/icons/Colab.svg"
                                    alt="Colab"
                                    className="h-4 md:h-5 lg:h-[18.746px] relative shrink-0 w-6 md:w-7 lg:w-8"
                                    loading="lazy"
                                />
                                <p className="font-medium leading-[1.2] relative shrink-0 text-white text-sm md:text-base lg:text-[20px] text-center tracking-[-0.4px]">
                                    Open Colab
                                </p>
                            </a>
                        )}
                    </div>
                </div>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;
