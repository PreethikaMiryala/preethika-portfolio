"use client";
import { Plus } from "lucide-react";
import type { Task } from "@/data/types";
import { accentSoft } from "./accent";

type Props = { task: Task; onOpen: (t: Task, el: HTMLElement) => void };

const pad = (n: number) => String(n).padStart(2, "0");

export function TaskEntry({ task, onOpen }: Props) {
  const open = (e: React.MouseEvent<HTMLButtonElement>) => onOpen(task, e.currentTarget);

  if (task.featured) {
    return (
      <button
        type="button"
        data-testid="task-entry"
        onClick={open}
        className="group grid w-full gap-6 border-t border-ink py-10 text-left md:grid-cols-12"
      >
        <span className="font-display text-[22vw] leading-[0.8] outline-text transition-colors group-hover:text-ink md:col-span-4 md:text-[11vw]" aria-hidden>
          {pad(task.n)}
        </span>
        <span className="flex flex-col justify-between gap-6 md:col-span-4">
          <span>
            <span className="block font-display text-4xl uppercase leading-[0.95] md:text-5xl">{task.title}</span>
            <span className="mt-4 block text-base leading-relaxed text-ink/80">{task.summary}</span>
          </span>
          <Tags tools={task.tools} />
        </span>
        <span className={`relative flex aspect-[4/3] items-end p-3 md:col-span-4 ${accentSoft[task.category]}`}>
          {task.media ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={task.media} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          ) : (
            <span className="label text-ink/60">Screenshot placeholder</span>
          )}
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-ink text-ivory transition-transform group-hover:rotate-90">
            <Plus size={16} aria-hidden />
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      data-testid="task-entry"
      onClick={open}
      className="group grid w-full grid-cols-[3.2rem_1fr_auto] items-start gap-x-4 gap-y-2 border-t border-ink/25 px-1 py-5 text-left transition-colors hover:bg-beige/40 md:grid-cols-[5rem_1fr_16rem_auto] md:items-center"
    >
      <span className="font-display text-3xl leading-none md:text-4xl" aria-hidden>{pad(task.n)}</span>
      <span>
        <span className="block text-lg font-semibold leading-tight md:text-xl">{task.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-ink/70">{task.summary}</span>
      </span>
      <span className="col-start-2 md:col-start-auto"><Tags tools={task.tools} /></span>
      <span className="row-start-1 col-start-3 md:col-start-auto flex h-8 w-8 items-center justify-center border border-ink transition-colors group-hover:bg-ink group-hover:text-ivory md:row-start-auto" aria-hidden>
        <Plus size={14} />
      </span>
    </button>
  );
}

function Tags({ tools }: { tools: string[] }) {
  if (!tools.length) return null;
  return (
    <span className="flex flex-wrap gap-1.5">
      {tools.map((t) => (
        <span key={t} className="label border border-ink/40 px-2 py-1 text-[0.62rem]">{t}</span>
      ))}
    </span>
  );
}
