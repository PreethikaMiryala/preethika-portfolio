"use client";
import type { Page } from "@/data/shelf";
import { isPlaceholder } from "@/data/projects";
import type { Task } from "@/data/types";

const INK = "text-[#2a2119]";
const label = "font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#2a2119]/55";
const pad = (n: number) => String(n).padStart(2, "0");

function TaskRow({ t }: { t: Task }) {
  const extra = [
    t.objective && ["Objective", t.objective],
    t.problem && ["Problem", t.problem],
    t.contribution && ["My contribution", t.contribution],
    t.outcome && ["Outcome", t.outcome],
  ].filter(Boolean) as [string, string][];
  return (
    <li className="grid grid-cols-[2rem_1fr] gap-x-3 border-t border-[#2a2119]/20 py-2.5">
      <span className="font-display text-lg leading-none text-[#8c4a2f]">{pad(t.n)}</span>
      <div>
        <h4 className="text-[13px] font-semibold leading-tight">{t.title}</h4>
        <p className="mt-0.5 text-[12px] leading-snug text-[#2a2119]/75">{t.summary}</p>
        {t.tools.length > 0 && (
          <ul className="mt-1.5 flex flex-wrap gap-1">
            {t.tools.map((x) => <li key={x} className={`${label} border border-[#2a2119]/30 px-1.5 py-0.5 text-[8.5px]`}>{x}</li>)}
          </ul>
        )}
        {extra.length > 0 && (
          <details className="mt-1.5 text-[12px]">
            <summary className={`${label} cursor-pointer`}>More detail</summary>
            {extra.map(([k, v]) => <p key={k} className="mt-1"><span className="font-semibold">{k}: </span>{v}</p>)}
          </details>
        )}
      </div>
    </li>
  );
}

export function PageView({ page, number }: { page: Page; number: number }) {
  return (
    <article className={`flex h-full flex-col overflow-hidden px-7 pb-5 pt-7 ${INK}`}>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1" data-lenis-prevent>
        {page.type === "intro" && (
          <>
            <p className={label}>{page.eyebrow}</p>
            <h2 className="mt-3 font-display text-[28px] uppercase leading-[1.02]">{page.title}</h2>
            <div className="mt-4 space-y-2.5 text-[13px] leading-relaxed">
              {page.body.map((p, i) => <p key={i} className={i === 0 && page.body.length === 2 ? "font-mono text-[11px] uppercase tracking-wider text-[#8c4a2f]" : ""}>{p}</p>)}
            </div>
          </>
        )}

        {page.type === "tasks" && (
          <>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center bg-[#2a2119] font-display text-sm text-[#f4ecda]">{page.letter}</span>
              <h3 className={`${label} text-[#2a2119]`}>{page.label}{page.continued ? " · continued" : ""}</h3>
            </div>
            {page.note && <p className="mb-1 border border-[#2a2119]/30 bg-[#d9cdba]/50 p-2 font-mono text-[9.5px] uppercase tracking-wider">{page.note}</p>}
            <ul>{page.tasks.map((t) => <TaskRow key={t.id} t={t} />)}</ul>
          </>
        )}

        {page.type === "facts" && (
          <>
            <h2 className="font-display text-[24px] uppercase leading-[1.05]">{page.title}</h2>
            <dl className="mt-4">
              {page.items.map((i) => (
                <div key={i.label} className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-[#2a2119]/20 py-2">
                  <dt className={label}>{i.label}</dt><dd className="text-[13px] font-medium">{i.value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {page.type === "groups" && (
          <>
            <h2 className="font-display text-[24px] uppercase leading-[1.05]">{page.title}</h2>
            <div className="mt-3 space-y-3.5">
              {page.groups.map((g) => (
                <section key={g.label} className="border-t border-[#2a2119]/25 pt-2">
                  <h3 className={label}>{g.label}</h3>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {g.items.map((s) => <li key={s} className="border border-[#2a2119]/40 px-2 py-0.5 text-[12px]">{s}</li>)}
                  </ul>
                </section>
              ))}
            </div>
          </>
        )}

        {page.type === "placeholder" && (
          <div className="flex h-full flex-col justify-center border border-dashed border-[#2a2119]/40 p-6 text-center">
            <h2 className="font-display text-[26px] uppercase">{page.title}</h2>
            <p className="mx-auto mt-2 max-w-[18rem] text-[12.5px] leading-relaxed text-[#2a2119]/70">{page.text}</p>
          </div>
        )}

        {page.type === "project" && (
          <>
            <h2 className="font-display text-[26px] uppercase leading-[1.02]">{isPlaceholder(page.project) ? "Project" : page.project.title}</h2>
            {page.part === "story" ? (
              <div className="mt-3 space-y-3 text-[13px] leading-relaxed">
                {page.project.overview && <section><h3 className={label}>Overview</h3><p>{page.project.overview}</p></section>}
                {page.project.problem && <section><h3 className={label}>Problem being solved</h3><p>{page.project.problem}</p></section>}
                {page.project.contribution && <section><h3 className={label}>My contribution</h3><p>{page.project.contribution}</p></section>}
              </div>
            ) : (
              <div className="mt-3 space-y-3 text-[13px] leading-relaxed">
                {page.project.features?.length ? <section><h3 className={label}>Key features</h3><ul className="list-disc pl-4">{page.project.features.map((f) => <li key={f}>{f}</li>)}</ul></section> : null}
                {page.project.stack?.length ? <section><h3 className={label}>Technology stack</h3><ul className="mt-1 flex flex-wrap gap-1.5">{page.project.stack.map((s) => <li key={s} className="border border-[#2a2119]/40 px-2 py-0.5 text-[12px]">{s}</li>)}</ul></section> : null}
                {(page.project.liveUrl || page.project.githubUrl) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {page.project.liveUrl && <a href={page.project.liveUrl} target="_blank" rel="noopener noreferrer" className="bg-[#2a2119] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[#f4ecda]">Live demo</a>}
                    {page.project.githubUrl && <a href={page.project.githubUrl} target="_blank" rel="noopener noreferrer" className="border border-[#2a2119] px-3 py-2 font-mono text-[10px] uppercase tracking-wider">GitHub repository</a>}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {page.type === "links" && (
          <>
            <h2 className="font-display text-[26px] uppercase leading-[1.05]">{page.title}</h2>
            <ul className="mt-4">
              {page.items.map((i) => {
                const ext = i.href.startsWith("http");
                return (
                  <li key={i.label} className="border-t border-[#2a2119]/20">
                    <a href={i.href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center justify-between py-2.5 text-[13.5px] font-medium hover:text-[#8c4a2f]">
                      {i.label}<span aria-hidden>{ext ? "↗" : "→"}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
      <footer className={`${label} mt-2 text-center`}>{number}</footer>
    </article>
  );
}
