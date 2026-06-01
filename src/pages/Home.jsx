import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import PDFUploadForm from '../components/PDFUploadForm.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import HistoryList from '../components/HistoryList.jsx'
import { usePDFExtract } from '../hooks/usePDFExtract.js'
import { useSpeech } from '../hooks/useSpeech.js'
import { useHistory } from '../hooks/useHistory.js'

export default function Home() {
  const { extractText, isExtracting, error: extractError } = usePDFExtract()
  const speech = useSpeech()
  const { items, isLoading, addItem, removeItemById } = useHistory()

  const [activeItem, setActiveItem] = useState(null)

  async function handleSubmit(values, { resetForm }) {
    try {
      const text = await extractText(values.file)
      const item = { title: values.title.trim(), text }
      await addItem(item)
      setActiveItem({ title: item.title, text: item.text, id: null })
      speech.speak(item.text)
      resetForm()
    } catch {
      // erro já tratado pelo hook
    }
  }

  function handlePlay(item) {
    setActiveItem(item)
    speech.speak(item.text)
  }

  function handlePlayerClose() {
    setActiveItem(null)
    speech.stop()
  }

  return (
    <div>
      {/* Seção de upload */}
      <section aria-labelledby="upload-heading">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={24} className="text-blue-600" aria-hidden="true" />
          <h2 id="upload-heading" className="text-2xl font-bold text-gray-900">
            Enviar novo PDF
          </h2>
        </div>
        <p className="text-gray-600 mb-6">
          Escolha um arquivo PDF, dê um nome e pressione <strong>Converter em Áudio</strong>. Seu computador fará a leitura em voz alta.
        </p>

        <PDFUploadForm
          onSubmit={handleSubmit}
          isProcessing={isExtracting}
          extractError={extractError}
        />
      </section>

      {/* Player ativo */}
      {activeItem && (
        <AudioPlayer
          title={activeItem.title}
          text={activeItem.text}
          onClose={handlePlayerClose}
          speech={speech}
        />
      )}

      {/* Histórico */}
      <section aria-labelledby="history-heading" className="mt-10">
        <h2 id="history-heading" className="text-2xl font-bold text-gray-900 mb-4">
          Meus áudios salvos
        </h2>
        {isLoading ? (
          <p className="text-gray-400 text-center py-8">Carregando...</p>
        ) : (
          <HistoryList
            items={items}
            onPlay={handlePlay}
            onDelete={removeItemById}
            playingId={activeItem?.id}
          />
        )}
      </section>
    </div>
  )
}
