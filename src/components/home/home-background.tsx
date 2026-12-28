import { cn } from "@/lib/utils";

export function HomeBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-background" />

      <div
        className="absolute inset-0 opacity-40 dark:opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in oklch, var(--border) 60%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 10%, transparent 80%)",
        }}
      />

      <div className="absolute -top-48 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px] dark:bg-indigo-500/15" />

      <div className="absolute top-1/3 -left-40 size-[450px] rounded-full bg-violet-500/10 blur-[120px] dark:bg-violet-500/10" />

      <div className="absolute right-0 bottom-0 size-[500px] translate-x-1/3 translate-y-1/3 rounded-full bg-blue-500/10 blur-[140px] dark:bg-blue-500/10" />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, color-mix(in oklch, var(--primary) 6%, transparent), transparent 75%)",
        }}
      />

      <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-background to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
