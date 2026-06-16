import { useState, useMemo } from 'react'
import { Plus, Pencil, Trash2, CheckCircle2, Circle } from 'lucide-react'
import { getCategoryById, CATEGORIES, getDaysUntil, urgencyLevel } from '../store'
import UrgencyBadge from '../components/UrgencyBadge'

const STATUS_CYCLE = { pending: 'in_progress', in_progress: 'done', done: 'pending' }
const STATUS_LABEL = { pending: 'Pending', in_progress: 'In progress', done: 'Done' }

export default function Tasks({ items, members, onAdd, onEdit, onDelete, onUpdate }) {
  const [filterCat, setFilterCat] = useState('all')
  const [filterStatus, setFilterStatus] = useState('active')
  const [filterMember, setFilterMember] = useState('all')
  const [search, setSearch] = useState('')

  const memberMap = useMemo(() => Object.fromEntries(members.map(m => [m.id, m])), [members])

  const filtered = useMemo(() => {
    return items
      .filter(i => filterCat === 'all' || i.category === filterCat)
      .filter(i => {
        if (filterStatus === 'active') return i.status !== 'done'
        if (filterStatus === 'done') return i.status === 'done'
        return true
      })
      .filter(i => filterMember === 'all' || i.memberId === filterMember)
      .filter(i => !search || i.title.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        const da = getDaysUntil(a.dueDate)
        const db = getDaysUntil(b.dueDate)
        if (da === null && db === null) return 0
        if (da === null) return 1
        if (db === null) return -1
        return da - db
      })
  }, [items, filterCat, filterStatus, filterMember, search])

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Tasks</h1>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          Add task
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tasks…"
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-48"
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="done">Done</option>
        </select>
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
        </select>
        <select
          value={filterMember}
          onChange={e => setFilterMember(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="all">All members</option>
          {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-2">✅</div>
          <p className="text-sm">No tasks match your filters.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(item => {
            const cat = getCategoryById(item.category)
            const member = item.memberId ? memberMap[item.memberId] : null
            const isDone = item.status === 'done'
            return (
              <div
                key={item.id}
                className={`flex items-center gap-4 bg-white border rounded-xl px-4 py-3 group transition-all ${isDone ? 'border-gray-100 opacity-60' : 'border-gray-100 hover:border-indigo-200 hover:shadow-sm'}`}
              >
                <button
                  onClick={() => onUpdate(item.id, { status: STATUS_CYCLE[item.status] })}
                  className="text-gray-300 hover:text-indigo-500 transition-colors flex-shrink-0"
                  title={`Mark as ${STATUS_CYCLE[item.status]}`}
                >
                  {isDone ? <CheckCircle2 size={20} className="text-green-500" /> : <Circle size={20} />}
                </button>
                <span className="text-xl flex-shrink-0">{cat.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-sm ${isDone ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                    {item.title}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-xs text-gray-400">{cat.label}</span>
                    {member && <><span className="text-gray-200">·</span><span className="text-xs text-gray-400">{member.name}</span></>}
                    {item.notes && <><span className="text-gray-200">·</span><span className="text-xs text-gray-400 truncate max-w-48">{item.notes}</span></>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {item.dueDate && <UrgencyBadge dueDate={item.dueDate} />}
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
