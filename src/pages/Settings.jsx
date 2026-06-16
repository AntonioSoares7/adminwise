import { useState } from 'react'
import { Download, Trash2, AlertTriangle } from 'lucide-react'

export default function Settings({ items, docs, members }) {
  const [confirm, setConfirm] = useState(false)

  function exportData() {
    const data = { items, docs: docs.map(d => ({ ...d, data: undefined })), members, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `adminwise-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function clearAll() {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <div className="p-8 space-y-8 max-w-xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="bg-white border border-gray-100 rounded-xl divide-y divide-gray-50">
        <div className="p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-1">Storage</h2>
          <p className="text-xs text-gray-500 mb-4">
            All your data is stored locally in this browser. Nothing leaves your device.
          </p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Tasks', value: items.length },
              { label: 'Documents', value: docs.length },
              { label: 'Members', value: members.length },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-lg p-3">
                <div className="text-xl font-bold text-gray-900">{value}</div>
                <div className="text-xs text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-1">Export data</h2>
          <p className="text-xs text-gray-500 mb-3">
            Download a JSON backup of your tasks and members. Documents are excluded to keep the file small.
          </p>
          <button
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download size={15} />
            Export JSON
          </button>
        </div>

        <div className="p-5">
          <h2 className="font-semibold text-gray-900 text-sm mb-1 text-red-600">Danger zone</h2>
          <p className="text-xs text-gray-500 mb-3">
            This will permanently delete all tasks, documents, and members stored in this browser.
          </p>
          {!confirm ? (
            <button
              onClick={() => setConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 border border-red-200 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <Trash2 size={15} />
              Clear all data
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <AlertTriangle size={16} className="text-red-500" />
              <span className="text-sm text-red-600">Are you sure?</span>
              <button onClick={clearAll} className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Yes, delete all</button>
              <button onClick={() => setConfirm(false)} className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900">Cancel</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
