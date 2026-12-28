"use client";

import { useRef } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  icon: string;
  tags: string[];
  link: string;
}

export default function ProjectCard({ title, description, icon, tags, link }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="glass-card specular-card p-8 rounded-xl group hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="relative z-10 flex justify-between items-start mb-4">
        <div className="p-3 rounded-lg bg-surface-container-highest border border-outline-variant group-hover:border-primary/50 group-hover:bg-primary/10 transition-colors duration-200">
          <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform duration-200">
            {icon}
          </span>
        </div>
        <a
          className="text-secondary hover:text-primary btn-tactile transition-colors duration-150"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code for ${title}`}
        >
          <span className="material-symbols-outlined hover:rotate-12 transition-transform duration-200">terminal</span>
        </a>
      </div>
      <h3 className="relative z-10 text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-150">
        {title}
      </h3>
      <p className="relative z-10 text-on-surface-variant mb-6 text-sm leading-relaxed">{description}</p>
      <div className="relative z-10 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs bg-surface-container rounded border border-outline-variant text-tertiary font-mono group-hover:border-tertiary/40 transition-colors duration-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
