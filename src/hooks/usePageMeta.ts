import { useEffect } from 'react'

interface PageMeta {
  title: string
  description?: string
}

const SITE_TITLE = 'VOID. — Independent Designer & Creative Developer'

export function usePageMeta({ title, description }: PageMeta): void {
  useEffect(() => {
    document.title = title || SITE_TITLE

    if (!description) return
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])
}
