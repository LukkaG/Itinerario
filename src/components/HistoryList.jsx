import { Volume2, Trash2, Clock } from 'lucide-react'

function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function HistoryList({ items, onPlay, onDelete, playingId }) {
  if (!items.length) {
    return (
      <p className="text-gray-400 text-center py-8" aria-live="polite">
        Nenhum PDF convertido ainda. Envie um arquivo acima para começar.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-3" aria-label="Histórico de PDFs convertidos">
      {items.map((item) => {
        const isActive = playingId === item.id
        return (
          <li
            key={item.id}
            className={`
              flex items-center gap-4 p-4 rounded-2xl border-2 transition-colors
              ${isActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-blue-300'}
            `}
          >
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">{item.title}</p>
              <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                <Clock size={13} aria-hidden="true" />
                {formatDate(item.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onPlay(item)}
                className={`
                  flex items-center gap-2 font-semibold px-4 py-2 rounded-xl transition-colors
                  ${isActive
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}
                `}
                aria-label={`Ouvir: ${item.title}`}
              >
                <Volume2 size={18} aria-hidden="true" />
                {isActive ? 'Ouvindo' : 'Ouvir'}
              </button>

              <button
                onClick={() => onDelete(item.id)}
                className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                aria-label={`Excluir: ${item.title}`}
              >
                <Trash2 size={20} aria-hidden="true" />
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
