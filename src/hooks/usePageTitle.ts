import { useEffect } from 'react'

export function usePageTitle(title?: string) {
  useEffect(() => {
    const base = 'EduNex — Smart Community Learning'
    document.title = title ? `${title} · EduNex` : base
    return () => {
      document.title = base
    }
  }, [title])
}
