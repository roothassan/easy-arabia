export const sectionWidth = 'mx-auto max-w-page px-4 sm:px-6'

export function SectionHeading({ id, title, description }: { id: string; title: string; description?: string }) {
  return (
    <div className="mb-7 sm:mb-9">
      <h2 id={id} className="text-2xl font-semibold leading-tight text-brand sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 max-w-[56ch]">{description}</p>}
    </div>
  )
}
