import { useRef, useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { UploadCloud, FileText, Loader2, AlertCircle } from 'lucide-react'

const schema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, 'O título precisa ter pelo menos 2 caracteres')
    .max(80, 'Título muito longo')
    .required('Digite um título para identificar este PDF'),
  file: Yup.mixed()
    .required('Selecione um arquivo PDF')
    .test('fileType', 'Apenas arquivos PDF são aceitos', (val) =>
      val ? val.type === 'application/pdf' : false
    )
    .test('fileSize', 'Arquivo muito grande (máximo 50 MB)', (val) =>
      val ? val.size <= 50 * 1024 * 1024 : false
    ),
})

export default function PDFUploadForm({ onSubmit, isProcessing, extractError }) {
  const fileInputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  return (
    <Formik
      initialValues={{ title: '', file: null }}
      validationSchema={schema}
      onSubmit={(values, actions) => {
        onSubmit(values, actions)
      }}
    >
      {({ setFieldValue, values, errors, touched }) => (
        <Form noValidate aria-label="Formulário de envio de PDF">
          {/* Campo título */}
          <div className="mb-5">
            <label htmlFor="title" className="block font-semibold text-gray-800 mb-2">
              Título do áudio
            </label>
            <Field
              id="title"
              name="title"
              type="text"
              placeholder="Ex: Artigo sobre saúde – maio 2026"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-lg focus:border-blue-500 focus:outline-none transition-colors"
              aria-describedby="title-error"
            />
            <ErrorMessage name="title">
              {(msg) => (
                <p id="title-error" className="mt-1 text-red-700 font-medium flex items-center gap-1" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  {msg}
                </p>
              )}
            </ErrorMessage>
          </div>

          {/* Área de upload drag-and-drop */}
          <div className="mb-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Arquivo PDF
            </label>
            <div
              role="button"
              tabIndex={0}
              aria-label="Arraste um PDF aqui ou clique para selecionar"
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragging(false)
                const dropped = e.dataTransfer.files[0]
                if (dropped) setFieldValue('file', dropped)
              }}
              className={`
                border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors
                ${dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50'}
                ${touched.file && errors.file ? 'border-red-400 bg-red-50' : ''}
              `}
            >
              {values.file ? (
                <div className="flex flex-col items-center gap-2">
                  <FileText size={40} className="text-blue-600" aria-hidden="true" />
                  <p className="font-semibold text-gray-800">{values.file.name}</p>
                  <p className="text-sm text-gray-500">
                    {(values.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <p className="text-sm text-blue-600 underline">Clique para trocar o arquivo</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-500">
                  <UploadCloud size={40} aria-hidden="true" />
                  <p className="text-lg font-semibold text-gray-700">
                    Arraste o PDF aqui
                  </p>
                  <p className="text-sm">ou clique para escolher o arquivo</p>
                  <p className="text-sm text-gray-400">Máximo: 50 MB</p>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="sr-only"
              aria-hidden="true"
              onChange={(e) => setFieldValue('file', e.target.files[0] || null)}
            />

            <ErrorMessage name="file">
              {(msg) => (
                <p className="mt-1 text-red-700 font-medium flex items-center gap-1" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  {msg}
                </p>
              )}
            </ErrorMessage>
          </div>

          {/* Erro de extração */}
          {extractError && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-start gap-2" role="alert">
              <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
              <p>{extractError}</p>
            </div>
          )}

          {/* Botão enviar */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold text-xl py-4 rounded-2xl transition-colors"
            aria-label="Converter PDF em áudio"
          >
            {isProcessing ? (
              <>
                <Loader2 size={24} className="animate-spin" aria-hidden="true" />
                Processando PDF...
              </>
            ) : (
              <>
                <UploadCloud size={24} aria-hidden="true" />
                Converter em Áudio
              </>
            )}
          </button>
        </Form>
      )}
    </Formik>
  )
}
