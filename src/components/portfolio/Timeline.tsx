type Job = { company: string; place: string; role: string; period: string; type: string; points: string[] };

export function Timeline({ jobs }: { jobs: Job[] }) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent via-cream/15 to-transparent" />
      {jobs.map((job, i) => (
        <li key={job.company + job.role} className={`relative pb-10 pl-8 last:pb-0`}>
          <span aria-hidden className="absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full border-2 border-accent bg-ink" />
          <p className="text-sm text-cream/50">
            {job.period} · <span className="text-accent">{job.type}</span>
          </p>
          <h4 className="mt-1.5 text-xl font-medium tracking-tight text-cream sm:text-2xl">{job.role}</h4>
          <p className="mt-0.5 text-sm text-cream/50">
            {job.company} · {job.place}
          </p>
          <ul className="mt-4 space-y-2">
            {job.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed text-cream/60">
                <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-cream/30" />
                {p}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
