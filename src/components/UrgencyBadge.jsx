import { getDaysUntil, urgencyLevel } from '../store'

const CONFIG = {
  overdue: { bg: 'bg-red-100', text: 'text-red-700', label: d => `${Math.abs(d)}d overdue` },
  critical: { bg: 'bg-orange-100', text: 'text-orange-700', label: d => `${d}d left` },
  warning: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: d => `${d}d left` },
  ok: { bg: 'bg-green-100', text: 'text-green-700', label: d => `${d}d left` },
  none: { bg: 'bg-gray-100', text: 'text-gray-500', label: () => 'No date' },
}

export default function UrgencyBadge({ dueDate }) {
  const days = getDaysUntil(dueDate)
  const level = urgencyLevel(days)
  const { bg, text, label } = CONFIG[level]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      {label(days)}
    </span>
  )
}
