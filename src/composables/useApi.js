import { ref } from 'vue'

export function useApi(baseUrl) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  const getAll = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(baseUrl)
      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }
      data.value = await response.json()
      return data.value
    } catch (err) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  const getOne = async (id) => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${baseUrl}/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch item')
      }
      data.value = await response.json()
      return data.value
    } catch (err) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  const update = async (id, updatedObject) => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(`${baseUrl}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedObject),
      })

      if (!response.ok) {
        throw new Error('Failed to update item')
      }

      data.value = await response.json()
      return data.value
    } catch (err) {
      error.value = err.message
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    error,
    loading,
    getAll,
    getOne,
    update,
  }
}
