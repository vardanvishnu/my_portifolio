interface SectionHeadingProps {
  index: string
  title: string
  description?: string
}

export function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary">
        {index} / {title}
      </p>
      {description && (
        <p className="max-w-xl text-base leading-7 text-slate-400">{description}</p>
      )}
    </div>
  )
}
