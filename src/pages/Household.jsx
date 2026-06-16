import { useState } from 'react'
import { Plus, Trash2, User } from 'lucide-react'
import { uid } from '../store'

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6']

export default function Household({ members, items, onAdd, onDelete }) {
  const [name, setName] = useState('')
  const [color, setColor] = useState(COLORS[0])

  function handleAdd(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd({ name: name.trim(), color })
    setName('')
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Household members</h1>

      {/* Add form */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Add a member</h2>
        <form onSubmit={handleAdd} className="flex gap-3 flex-wrap items-end">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Sarah"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
            <div className="flex gap-2">
              {COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-7 h-7 rounded-full transition-transform ${color === c ? 'scale-125 ring-2 ring-offset-1 ring-gray-400' : ''}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
          >
            <Plus size={15} />
            Add
          </button>
        </form>
      </div>

      {/* Members grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map(member => {
          const memberItems = items.filter(i => i.memberId === member.id && i.status !== 'done')
          const doneCount = items.filter(i => i.memberId === member.id && i.status === 'done').length
          return (
            <div key={member.id} className="bg-white border border-gray-100 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{ background: member.color }}
                  >
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{member.name}</div>
                    <div className="text-xs text-gray-400">
                      {memberItems.length} active · {doneCount} done
                    </div>
                  </div>
                </div>
                {member.id !== 'household' && (
                  <button
                    onClick={() => onDelete(member.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
              {memberItems.length > 0 ? (
                <ul className="space-y-1.5">
                  {memberItems.slice(0, 4).map(item => (
                    <li key={item.id} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: member.color }} />
                      <span className="truncate">{item.title}</span>
                    </li>
                  ))}
                  {memberItems.length > 4 && (
                    <li className="text-xs text-gray-400 pl-3">+{memberItems.length - 4} more</li>
                  )}
                </ul>
              ) : (
                <p className="text-xs text-gray-400">No active tasks</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
