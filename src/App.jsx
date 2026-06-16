import { useState } from 'react'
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

  return (
    <div className="flex min-h-screen">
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
  )
}
