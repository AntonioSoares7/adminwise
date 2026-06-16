// LocalStorage keys
const KEYS = {
  items: 'adminwise_items',
  members: 'adminwise_members',
  docs: 'adminwise_docs',
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// ── Items ──────────────────────────────────────────────
export function getItems() {
  return load(KEYS.items, [])
}

export function saveItems(items) {
  save(KEYS.items, items)
}

// ── Members ────────────────────────────────────────────
export function getMembers() {
  return load(KEYS.members, [
    { id: 'household', name: 'Household', color: '#6366f1' },
  ])
}

export function saveMembers(members) {
  save(KEYS.members, members)
}

// ── Documents ──────────────────────────────────────────
export function getDocs() {
  return load(KEYS.docs, [])
}

export function saveDocs(docs) {
  save(KEYS.docs, docs)
}

// ── Utils ──────────────────────────────────────────────
export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export const CATEGORIES = [
  { id: 'identity', label: 'Identity', emoji: '🪪', color: '#6366f1' },
  { id: 'finance', label: 'Finance', emoji: '💰', color: '#f59e0b' },
  { id: 'insurance', label: 'Insurance', emoji: '🛡️', color: '#10b981' },
  { id: 'vehicle', label: 'Vehicle', emoji: '🚗', color: '#3b82f6' },
  { id: 'health', label: 'Health', emoji: '❤️', color: '#ef4444' },
  { id: 'home', label: 'Home', emoji: '🏠', color: '#8b5cf6' },
  { id: 'subscriptions', label: 'Subscriptions', emoji: '📦', color: '#ec4899' },
  { id: 'education', label: 'Education', emoji: '🎓', color: '#14b8a6' },
  { id: 'other', label: 'Other', emoji: '📋', color: '#6b7280' },
]

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1]
}

export function getDaysUntil(dateStr) {
  if (!dateStr) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateStr)
  due.setHours(0, 0, 0, 0)
  return Math.round((due - today) / 86400000)
}

export function urgencyLevel(days) {
  if (days === null) return 'none'
  if (days < 0) return 'overdue'
  if (days <= 7) return 'critical'
  if (days <= 30) return 'warning'
  return 'ok'
}
