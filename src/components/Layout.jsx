import { Outlet } from 'react-router-dom'
import { Volume2 } from 'lucide-react'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white px-6 py-4 shadow-md">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <Volume2 size={32} aria-hidden="true" />
          <div>
            <h1 className="text-2xl font-bold leading-tight">LeitorVoz</h1>
            <p className="text-blue-100 text-sm">Transforme PDFs em áudio</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="text-center text-gray-500 text-sm py-4 border-t border-gray-200">
        Feito para pessoas com deficiência visual e dificuldade de leitura
      </footer>
    </div>
  )
}
