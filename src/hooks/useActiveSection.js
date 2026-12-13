import { useState, useEffect } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home')

  useEffect(() => {
    const observers = []
    const visibleMap = new Map()

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleMap.set(id, entry.intersectionRatio)
          })

          let bestId = null
          let bestRatio = 0
          visibleMap.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestId = key
            }
          })

          if (bestRatio > 0 && bestId) {
            setActiveId(bestId)
          }
        },
        {
          rootMargin: '-25% 0px -45% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => {
      observers.forEach((obs) => obs.disconnect())
    }
  }, [sectionIds])

  return activeId
}
