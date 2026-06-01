import { Play, Pause, Square } from 'lucide-react'

export default function AudioPlayer({ title, text, onClose, speech }) {
  const { isPlaying, isPaused, speak, pause, resume, stop } = speech

  function handlePlayPause() {
    if (!isPlaying && !isPaused) {
      speak(text)
    } else if (isPlaying) {
      pause()
    } else if (isPaused) {
      resume()
    }
  }

  function handleStop() {
    stop()
    if (onClose) onClose()
  }

  const isActive = isPlaying || isPaused

  return (
    <div
      className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mt-6"
      role="region"
      aria-label="Player de áudio"
    >
      <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide mb-1">
        Ouvindo agora
      </p>
      <h2 className="text-xl font-bold text-gray-900 mb-5 truncate">{title}</h2>

      <div className="flex items-center gap-4">
        <button
          onClick={handlePlayPause}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl text-lg transition-colors"
          aria-label={isPlaying ? 'Pausar leitura' : isPaused ? 'Continuar leitura' : 'Iniciar leitura'}
        >
          {isPlaying ? (
            <>
              <Pause size={22} aria-hidden="true" />
              Pausar
            </>
          ) : isPaused ? (
            <>
              <Play size={22} aria-hidden="true" />
              Continuar
            </>
          ) : (
            <>
              <Play size={22} aria-hidden="true" />
              Ouvir PDF
            </>
          )}
        </button>

        {isActive && (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-800 font-semibold px-5 py-3 rounded-xl text-lg transition-colors"
            aria-label="Parar leitura"
          >
            <Square size={20} aria-hidden="true" />
            Parar
          </button>
        )}
      </div>

      {isPlaying && (
        <p className="mt-4 text-blue-600 font-medium animate-pulse" aria-live="polite">
          Lendo em voz alta...
        </p>
      )}
      {isPaused && (
        <p className="mt-4 text-gray-500 font-medium" aria-live="polite">
          Pausado
        </p>
      )}
    </div>
  )
}
