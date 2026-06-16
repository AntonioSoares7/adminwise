import { useRef, useState } from 'react'
import { Upload, FileText, Trash2, Download, Eye } from 'lucide-react'
import { CATEGORIES, getCategoryById, uid } from '../store'

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Documents({ docs, members, onAdd, onDelete }) {
  const inputRef = useRef()
  const [category, setCategory] = useState('identity')
  const [memberId, setMemberId] = useState('')
  const [preview, setPreview] = useState(null)

  function handleFiles(files) {
    Array.from(files).forEach(file => {
      const reader = new FileReader()
      reader.onload = e => {
        onAdd({
          name: file.name,
          type: file.type,
          size: file.size,
          category,
          memberId,
          data: e.target.result,
        })
      }
      reader.readAsDataURL(file)
    })
  }

  function handleDrop(e) {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  const memberMap = Object.fromEntries(members.map(m => [m.id, m]))

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catDocs = docs.filter(d => d.category === cat.id)
    if (catDocs.length) acc[cat.id] = { cat, docs: catDocs }
    return acc
  }, {})

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Documents</h1>

      {/* Upload zone */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <div className="flex gap-3 flex-wrap">
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
          </select>
          <select
            value={memberId}
            onChange={e => setMemberId(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Household</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => inputRef.current.click()}
          className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
        >
          <Upload size={28} className="mx-auto text-gray-300 mb-2" />
          <p className="text-sm font-medium text-gray-600">Drop files here or click to upload</p>
          <p className="text-xs text-gray-400 mt-1">PDFs, images, Word docs — anything you want to store</p>
          <input ref={inputRef} type="file" multiple className="hidden" onChange={e => handleFiles(e.target.files)} />
        </div>
      </div>

      {/* Grouped docs */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <FileText size={40} className="mx-auto mb-2 opacity-30" />
          <p className="text-sm">No documents yet. Upload your first one above.</p>
        </div>
      ) : (
        Object.values(grouped).map(({ cat, docs: catDocs }) => (
          <section key={cat.id}>
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3">
              {cat.emoji} {cat.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {catDocs.map(doc => {
                const member = doc.memberId ? memberMap[doc.memberId] : null
                const isImage = doc.type?.startsWith('image/')
                const isPdf = doc.type === 'application/pdf'
                return (
                  <div key={doc.id} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 group hover:border-indigo-200 hover:shadow-sm transition-all">
                    <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center text-lg flex-shrink-0">
                      {isImage ? '🖼️' : isPdf ? '📄' : '📎'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">{doc.name}</div>
                      <div className="text-xs text-gray-400">
                        {formatBytes(doc.size)}
                        {member && ` · ${member.name}`}
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                      {(isImage || isPdf) && (
                        <button
                          onClick={() => setPreview(doc)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700"
                          title="Preview"
                        >
                          <Eye size={14} />
                        </button>
                      )}
                      <a
                        href={doc.data}
                        download={doc.name}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 flex items-center"
                        title="Download"
                      >
                        <Download size={14} />
                      </a>
                      <button
                        onClick={() => onDelete(doc.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))
      )}

      {/* Preview modal */}
      {preview && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6"
          onClick={() => setPreview(null)}
        >
          <div className="max-w-4xl max-h-full" onClick={e => e.stopPropagation()}>
            {preview.type?.startsWith('image/') ? (
              <img src={preview.data} alt={preview.name} className="max-h-screen max-w-full rounded-xl" />
            ) : (
              <iframe src={preview.data} title={preview.name} className="w-full h-[80vh] rounded-xl bg-white" style={{ minWidth: '60vw' }} />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
