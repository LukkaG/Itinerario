import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAllItems, saveItem, removeItem } from '../utils/storage.js'
import { v4 as uuidv4 } from 'uuid'

export function useHistory() {
  const queryClient = useQueryClient()

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['history'],
    queryFn: getAllItems,
  })

  const addMutation = useMutation({
    mutationFn: ({ title, text }) =>
      saveItem({ id: uuidv4(), title, text, createdAt: new Date().toISOString() }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['history'] }),
  })

  const removeMutation = useMutation({
    mutationFn: removeItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['history'] }),
  })

  return {
    items,
    isLoading,
    addItem: addMutation.mutateAsync,
    removeItemById: removeMutation.mutate,
    isAdding: addMutation.isPending,
  }
}
