import { RouterProvider } from 'react-router'
import GiftIntro from './components/GiftIntro'
import { LangProvider } from './i18n'
import { router } from './routes'

export default function App() {
  return <LangProvider><GiftIntro /><RouterProvider router={router} /></LangProvider>
}
