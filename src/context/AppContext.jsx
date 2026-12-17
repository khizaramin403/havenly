import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AppCtx = createContext(null)

const load = (k, fallback) => {
  try {
    const v = localStorage.getItem(k)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState(() => load('havenly:favs', []))
  const [user, setUser] = useState(() => load('havenly:user', null))
  const [authOpen, setAuthOpen] = useState(false)
  const [toasts, setToasts] = useState([])

  useEffect(() => localStorage.setItem('havenly:favs', JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem('havenly:user', JSON.stringify(user)), [user])

  const toast = useCallback((message, tone = 'default') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, message, tone }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const toggleFavorite = useCallback(
    (id) => {
      setFavorites((f) => {
        const has = f.includes(id)
        toast(has ? 'Removed from saved homes' : 'Saved to your homes', has ? 'default' : 'success')
        return has ? f.filter((x) => x !== id) : [...f, id]
      })
    },
    [toast],
  )

  const value = useMemo(
    () => ({ favorites, toggleFavorite, user, setUser, authOpen, setAuthOpen, toasts, toast }),
    [favorites, toggleFavorite, user, authOpen, toasts, toast],
  )
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export const useApp = () => useContext(AppCtx)
