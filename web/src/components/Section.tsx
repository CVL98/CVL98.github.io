import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  children: ReactNode
}

/** Shared wrapper so every section gets the same heading style and anchor. */
export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section-title">
        <span className="prompt" aria-hidden="true">
          #
        </span>{' '}
        {title}
      </h2>
      {children}
    </section>
  )
}
