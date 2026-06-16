import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import Sidebar from './components/Sidebar'
import ItemModal from './components/ItemModal'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Documents from './pages/Documents'
import Household from './pages/Household'
import Settings from './pages/Settings'
import { useStore } from './hooks/useStore'

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [modal, setModal] = useState(null)
  const [bannerDismissed, setBannerDismissed] = useState(() =>
    localStorage.getItem('adminwise_banner_dismissed') === '1'
  )

  const {
    items, members, docs,
    addItem, updateItem, deleteItem,
    addMember, deleteMember,
    addDoc, deleteDoc,
  } = useStore()

  function openAdd() { setModal({}) }
  function openEdit(item) { setModal({ item }) }
  function closeModal() { setModal(null) }

  function handleSave(form) {
    if (modal?.item) {
      updateItem(modal.item.id, form)
    } else {
      addItem(form)
    }
  }

  function dismissBanner() {
    localStorage.setItem('adminwise_banner_dismissed', '1')
    setBannerDismissed(true)
  }

  return (
    <div className="flex flex-col min-h-screen">
      {!bannerDismissed && (
        <div className="flex items-center justify-between gap-4 bg-amber-50 border-b border-amber-200 px-5 py-2.5">
          <div className="flex items-center gap-2 text-sm text-amber-800">
            <AlertTriangle size={15} className="flex-shrink-0" />
            <span>Your data is saved in <strong>this browser only</strong> — it won't sync to other devices. Use <button onClick={() => setPage('settings')} className="underline font-medium">Settings → Export</button> to back it up.</span>
          </div>
          <button onClick={dismissBanner} className="text-amber-500 hover:text-amber-700 flex-shrink-0">
            <X size={15} />
          </button>
        </div>
      )}
    <div className="flex flex-1">
      <Sidebar active={page} onNav={setPage} />
      <main className="flex-1 min-w-0 bg-gray-50">
        {page === 'dashboard' && (
          <Dashboard items={items} members={members} onAddItem={openAdd} onEditItem={openEdit} />
        )}
        {page === 'tasks' && (
          <Tasks items={items} members={members} onAdd={openAdd} onEdit={openEdit} onDelete={deleteItem} onUpdate={updateItem} />
        )}
        {page === 'documents' && (
          <Documents docs={docs} members={members} onAdd={addDoc} onDelete={deleteDoc} />
        )}
        {page === 'household' && (
          <Household members={members} items={items} onAdd={addMember} onDelete={deleteMember} />
        )}
        {page === 'settings' && (
          <Settings items={items} docs={docs} members={members} />
        )}
      </main>

      {modal !== null && (
        <ItemModal item={modal.item} members={members} onSave={handleSave} onClose={closeModal} />
      )}
    </div>
    </div>
  )
}
