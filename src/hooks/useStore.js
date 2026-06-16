import { useState, useCallback } from 'react'
import {
  getItems, saveItems,
  getMembers, saveMembers,
  getDocs, saveDocs,
  uid,
} from '../store'

export function useStore() {
  const [items, setItemsState] = useState(() => getItems())
  const [members, setMembersState] = useState(() => getMembers())
  const [docs, setDocsState] = useState(() => getDocs())

  const setItems = useCallback(fn => {
    setItemsState(prev => {
      const next = typeof fn === 'function' ? fn(prev) : fn
      saveItems(next)
      return next
    })
  }, [])

  const setMembers = useCallback(fn => {
    setMembersState(prev => {
      const next = typeof fn === 'function' ? fn(prev) : fn
      saveMembers(next)
      return next
    })
  }, [])

  const setDocs = useCallback(fn => {
    setDocsState(prev => {
      const next = typeof fn === 'function' ? fn(prev) : fn
      saveDocs(next)
      return next
    })
  }, [])

  // Items
  const addItem = useCallback(data => {
    setItems(prev => [...prev, { id: uid(), createdAt: new Date().toISOString(), status: 'pending', ...data }])
  }, [setItems])

  const updateItem = useCallback((id, data) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...data } : i))
  }, [setItems])

  const deleteItem = useCallback(id => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [setItems])

  // Members
  const addMember = useCallback(data => {
    setMembers(prev => [...prev, { id: uid(), ...data }])
  }, [setMembers])

  const deleteMember = useCallback(id => {
    setMembers(prev => prev.filter(m => m.id !== id))
  }, [setMembers])

  // Docs
  const addDoc = useCallback(data => {
    setDocs(prev => [...prev, { id: uid(), uploadedAt: new Date().toISOString(), ...data }])
  }, [setDocs])

  const deleteDoc = useCallback(id => {
    setDocs(prev => prev.filter(d => d.id !== id))
  }, [setDocs])

  return {
    items, members, docs,
    addItem, updateItem, deleteItem,
    addMember, deleteMember,
    addDoc, deleteDoc,
  }
}
