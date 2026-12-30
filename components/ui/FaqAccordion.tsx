"use client";

import { useState } from "react";


type FaqItemProps = {
  id: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
};

function FaqItem({ id, question, answer, open, onToggle }: FaqItemProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce9f5] bg-white shadow-sm transition duration-300 hover:border-blue-200 hover:shadow-md data-[open=true]:border-[#91caff] data-[open=true]:bg-[#f4faff] data-[open=true]:shadow-[0_8px_28px_#0072ce12] motion-reduce:transition-none" data-open={open}>
      <button
        type="button"
        id={`${id}-button`}
        className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold leading-snug outline-offset-[-4px] sm:px-6 sm:text-lg"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
      >
        <span>{question}</span>
        <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full bg-[#edf6ff] text-[#0071c8] transition-colors duration-300 group-aria-expanded:bg-[#0071c8] group-aria-expanded:text-white">
          <span className="absolute h-0.5 w-3.5 rounded bg-current" />
          <span className="absolute h-0.5 w-3.5 rotate-90 rounded bg-current transition-transform duration-300 group-aria-expanded:rotate-0 motion-reduce:transition-none" />
        </span>
      </button>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        aria-hidden={!open}
        className="grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-300 ease-in-out aria-hidden:grid-rows-[0fr] aria-hidden:opacity-0 motion-reduce:transition-none"
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-5 pb-5 leading-relaxed text-[#405c77] sm:px-6 sm:pr-14">{answer}</p>
        </div>
      </div>
    </div>
  );
}

type FaqAccordionProps = {
  items: { id: string; question: string; answer: string }[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <FaqItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          open={openId === item.id}
          onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
        />
      ))}
    </div>
  );
}
