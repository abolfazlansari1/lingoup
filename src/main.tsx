import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/app/App'
import '@/styles/index.css'
import { registerSW } from 'virtual:pwa-register'
import { useApp } from '@/store/useApp'

// Offline support: the service worker caches the whole app (code, fonts, audio).
registerSW({
  immediate: true,
  onOfflineReady: () => useApp.getState().toast('برنامه آماده کار بدون اینترنت است', 'success'),
})

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
