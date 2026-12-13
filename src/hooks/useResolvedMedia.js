import { useState, useEffect } from 'react'
import { getMediaUrl } from '../utils/mediaDb'

export function useResolvedMedia(src) {
  const isIdb = Boolean(src && src.startsWith('idb://'))
  const [idbState, setIdbState] = useState({ key: '', url: '' })

  useEffect(() => {
    if (!isIdb) return
    let active = true
    let objectUrl = ''

    getMediaUrl(src).then((url) => {
      if (!active) {
        if (url && url.startsWith('blob:')) URL.revokeObjectURL(url)
        return
      }
      objectUrl = url
      setIdbState({ key: src, url })
    })

    return () => {
      active = false
      if (objectUrl && objectUrl.startsWith('blob:')) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [src, isIdb])

  if (!src) return ''
  if (!isIdb) return src
  return idbState.key === src ? idbState.url : ''
}
