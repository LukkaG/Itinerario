import { useState, useCallback } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString()

// Substitui ligaduras tipográficas por letras normais
const LIGATURES = {
  'ﬀ': 'ff', 'ﬁ': 'fi', 'ﬂ': 'fl',
  'ﬃ': 'ffi', 'ﬄ': 'ffl', 'ﬅ': 'st', 'ﬆ': 'st',
}

function cleanText(raw) {
  let text = raw

  // Troca ligaduras
  for (const [lig, rep] of Object.entries(LIGATURES)) {
    text = text.replaceAll(lig, rep)
  }

  // Remove hifens de quebra de linha: "pa-\nlavra" → "palavra"
  text = text.replace(/-\s*\n\s*/g, '')

  // Colapsa espaços múltiplos em um único
  text = text.replace(/ {2,}/g, ' ')

  // Remove espaços antes de pontuação
  text = text.replace(/ ([.,;:!?])/g, '$1')

  // Troca mais de 2 quebras de linha seguidas por uma pausa (ponto)
  text = text.replace(/\n{3,}/g, '. ')

  // Troca quebra de linha simples por espaço (eram quebras de parágrafo visuais)
  text = text.replace(/\n/g, ' ')

  // Colapsa espaços novamente após as substituições acima
  text = text.replace(/ {2,}/g, ' ')

  return text.trim()
}

export function usePDFExtract() {
  const [isExtracting, setIsExtracting] = useState(false)
  const [error, setError] = useState(null)

  const extractText = useCallback(async (file) => {
    setIsExtracting(true)
    setError(null)
    try {
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      let fullText = ''
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        // hasEOL indica fim de linha real no PDF — usa para preservar parágrafos
        let pageText = ''
        for (const item of content.items) {
          pageText += item.str
          if (item.hasEOL) pageText += '\n'
          else pageText += ' '
        }
        fullText += pageText + '\n\n'
      }
      return cleanText(fullText)
    } catch (err) {
      setError('Não foi possível ler o PDF. Verifique se o arquivo não está protegido por senha.')
      throw err
    } finally {
      setIsExtracting(false)
    }
  }, [])

  return { extractText, isExtracting, error }
}
