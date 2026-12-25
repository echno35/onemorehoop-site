import type { ComponentType } from 'react'
import { createBrowserRouter } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { game } from './content'

// Inner pages load on demand so the first visit stays light.
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    HydrateFallback: () => null,
    children: [
      { index: true, Component: Home },
      { path: 'oyunlar', lazy: page(() => import('./pages/Games')) },
      { path: `oyunlar/${game.slug}`, lazy: page(() => import('./pages/GameDetail')) },
      { path: 'hakkimizda', lazy: page(() => import('./pages/About')) },
      { path: 'kucuk-dunyamiz', lazy: page(() => import('./pages/World')) },
      { path: 'iletisim', lazy: page(() => import('./pages/Contact')) },
      { path: 'basin', lazy: page(() => import('./pages/Press')) },
      { path: '*', Component: NotFound },
    ],
  },
])
