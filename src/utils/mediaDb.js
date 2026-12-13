const DB_NAME = 'saim-amin-media-db'
const STORE_NAME = 'files'

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function saveMediaFile(id, file) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).put(file, id)
    tx.oncomplete = () => resolve(`idb://${id}`)
    tx.onerror = () => reject(tx.error)
  })
}

export async function getMediaUrl(src) {
  if (!src || !src.startsWith('idb://')) return src
  const id = src.slice(6)
  try {
    const db = await openDb()
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly')
      const req = tx.objectStore(STORE_NAME).get(id)
      req.onsuccess = () => {
        if (req.result) {
          resolve(URL.createObjectURL(req.result))
        } else {
          resolve('')
        }
      }
      req.onerror = () => resolve('')
    })
  } catch {
    return ''
  }
}

export async function deleteMediaFile(src) {
  if (!src || !src.startsWith('idb://')) return
  const id = src.slice(6)
  try {
    const db = await openDb()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(id)
  } catch {
    // ignore
  }
}
