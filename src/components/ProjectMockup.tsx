"use client";

import { ProjectItem } from "@/data/portfolio";

interface ProjectMockupProps {
  type: ProjectItem["mockupType"];
  imageUrl?: string;
  imageFit?: ProjectItem["imageFit"];
  title?: string;
}

export default function ProjectMockup({
  imageUrl,
  imageFit = "cover-top",
  title = "Project preview",
}: ProjectMockupProps) {
  const fitClass =
    imageFit === "contain"
      ? "object-contain bg-white p-1.5"
      : imageFit === "cover-center"
        ? "object-cover object-center"
        : "object-cover object-top";

  return (
    <div className="relative h-full w-full overflow-hidden bg-neutral-100 select-none dark:bg-[#0F131C]">
      {imageUrl ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={imageUrl}
          alt={title}
          draggable={false}
          className={`h-full w-full ${fitClass}`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs font-medium text-neutral-400">
          {title}
        </div>
      )}
    </div>
  );
}
