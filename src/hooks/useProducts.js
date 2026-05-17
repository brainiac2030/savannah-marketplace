import { useState, useEffect, useCallback } from 'react'

// Custom hook to manage products API calls
// I struggled with useEffect dependencies at first but figured it out
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch products on mount(first time calling/rendering this stuff)
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch('http://localhost:3001/products')
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setProducts(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts]) // Added fetchProducts to deps to fix React warning

  // Create product
  const addProduct = async (newProduct) => {
    const res = await fetch('http://localhost:3001/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct)
    })
    const created = await res.json()
    setProducts(prev => [...prev, created])
    return created
  }

  // Update product 
  const updateProduct = async (id, updates) => {
    const res = await fetch(`http://localhost:3001/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    })
    const updated = await res.json()
    setProducts(prev => prev.map(p => p.id === id ? updated : p))
    return updated
  }

  // Delete product
  const deleteProduct = async (id) => {
    await fetch(`http://localhost:3001/products/${id}`, { method: 'DELETE' })
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  return { products, loading, error, addProduct, updateProduct, deleteProduct, refetch: fetchProducts }
}