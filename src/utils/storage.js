import localforage from 'localforage'

const store = localforage.createInstance({
  name: 'leitorvoz',
  storeName: 'pdfs',
})

const MAX_ITEMS = 20

export async function getAllItems() {
  const items = []
  await store.iterate((value) => {
    items.push(value)
  })
  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export async function saveItem(item) {
  const items = await getAllItems()
  if (items.length >= MAX_ITEMS) {
    const oldest = items[items.length - 1]
    await store.removeItem(oldest.id)
  }
  await store.setItem(item.id, item)
}

export async function removeItem(id) {
  await store.removeItem(id)
}

export async function getItem(id) {
  return store.getItem(id)
}
