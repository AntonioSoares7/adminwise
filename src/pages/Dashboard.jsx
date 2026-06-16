import { useMemo } from 'react'
import { AlertCircle, Clock, CheckCircle2, Plus } from 'lucide-react'
import { getCategoryById, getDaysUntil, urgencyLevel } from '../store'
import UrgencyBadge from '../components/UrgencyBadge'

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
          <Icon size={16} className="text-white" />
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-900">{value}</div>
    </div>
  )
}

export default function Dashboard({ items, members, onAddItem, onEditItem }) {
  const active = items.filter(i => i.status !== 'done')

  const overdue = useMemo(() =>
    active.filter(i => urgencyLevel(getDaysUntil(i.dueDate)) === 'overdue')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)),
    [active]
  )

  const upcoming = useMemo(() =>
    active
      .filter(i => i.dueDate && urgencyLevel(getDaysUntil(i.dueDate)) !== 'overdue')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 8),
    [active]
  )

  const done = items.filter(i => i.status === 'done').length

  const memberMap = useMemo(() =>
    Object.fromEntries(members.map(m => [m.id, m])),
    [members]
  )

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your life admin at a glance</p>
        </div>
        <button
          onClick={onAddItem}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          <Plus size={16} />
          Add task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard icon={AlertCircle} label="Overdue" value={overdue.length} color="bg-red-500" />
        <StatCard icon={Clock} label="Upcoming (30d)" value={
          active.filter(i => {
            const d = getDaysUntil(i.dueDate)
            return d !== null && d >= 0 && d <= 30
          }).length
        } color="bg-amber-500" />
        <StatCard icon={CheckCircle2} label="Completed" value={done} color="bg-green-500" />
      </div>

      {/* Overdue */}
      {overdue.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-3">
            Overdue — action needed
          </h2>
          <div className="space-y-2">
            {overdue.map(item => (
              <ItemRow key={item.id} item={item} memberMap={memberMap} onEdit={onEditItem} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
            Upcoming deadlines
          </h2>
          <div className="space-y-2">
            {upcoming.map(item => (
              <ItemRow key={item.id} item={item} memberMap={memberMap} onEdit={onEditItem} />
            ))}
          </div>
        </section>
      )}

      {items.length === 0 && (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🗂️</div>
          <h3 className="font-semibold text-gray-900 mb-1">Nothing here yet</h3>
          <p className="text-sm text-gray-500 mb-4">Add your first life admin task to get started.</p>
          <button
            onClick={onAddItem}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
          >
            Add task
          </button>
        </div>
      )}
    </div>
  )
}

function ItemRow({ item, memberMap, onEdit }) {
  const cat = getCategoryById(item.category)
  const member = item.memberId ? memberMap[item.memberId] : null
  return (
    <button
      onClick={() => onEdit(item)}
      className="w-full flex items-center gap-4 bg-white border border-gray-100 rounded-xl px-4 py-3 hover:border-indigo-200 hover:shadow-sm transition-all text-left"
    >
      <span className="text-xl">{cat.emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 text-sm truncate">{item.title}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-400">{cat.label}</span>
          {member && (
            <>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-400">{member.name}</span>
            </>
          )}
        </div>
      </div>
      <UrgencyBadge dueDate={item.dueDate} />
    </button>
  )
}
