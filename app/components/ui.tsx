"use client";

import type { ReactNode } from "react";

export function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      {label && <span className="eyebrow">{label}</span>}
      {children}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`field ${props.className ?? ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`field resize-y min-h-[72px] ${props.className ?? ""}`} />;
}

export function SectionCard({
  index,
  title,
  subtitle,
  children,
  action,
}: {
  index?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="card p-6 sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-3 border-b rule pb-4">
        <div className="flex items-baseline gap-3">
          {index && (
            <span className="tnum flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-700 text-primary">
              {index}
            </span>
          )}
          <div>
            <h2 className="text-base font-700 leading-tight tracking-tight text-foreground">
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
