"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProjects } from "@/features/projects/hooks/projects";
import { getProjectThumbnailUrl } from "../lib";
import { cn } from "@/lib/utils";

function ProjectCardSkeleton() {
  return (
    <Card className="gap-0 overflow-hidden rounded-2xl border-border/50 bg-card/60 p-0 shadow-sm backdrop-blur-xl">
      <Skeleton className="aspect-video w-full rounded-none" />

      <CardHeader className="px-4 py-4">
        <Skeleton className="h-4 w-2/3 rounded-md" />
      </CardHeader>
    </Card>
  );
}

function formatProjectName(name: string) {
  return name.replace(/-/g, " ");
}

export function ProjectGrid() {
  const { data: projects, isLoading, isError } = useGetProjects();

  if (isError) {
    return null;
  }

  if (!isLoading && (!projects || projects.length === 0)) {
    return null;
  }

  return (
    <section className="w-full">
      <h2 className="mb-6 text-lg font-semibold tracking-tight text-foreground">
        Your projects
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <ProjectCardSkeleton key={index} />
            ))
          : projects?.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Card
                  className={cn(
                    "gap-0 overflow-hidden rounded-2xl border-border/50 bg-card/60 p-0 shadow-sm backdrop-blur-xl",
                    "transition-all duration-300 ease-out",
                    "hover:-translate-y-1 hover:border-indigo-500/40 hover:bg-card/90",
                    "hover:shadow-lg hover:shadow-indigo-500/10",
                  )}
                >
                  <img
                    src={getProjectThumbnailUrl(project.id)}
                    alt=""
                    className="aspect-video w-full border-b border-border/40 object-cover object-top transition-opacity duration-300 group-hover:opacity-90"
                  />

                  <CardHeader className="px-4 py-4">
                    <CardTitle className="truncate text-sm font-semibold capitalize tracking-tight transition-colors duration-200 group-hover:text-indigo-500">
                      {formatProjectName(project.name)}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
      </div>
    </section>
  );
}
