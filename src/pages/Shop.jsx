import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const { products, loading, error } = useProducts()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  // Basic client-side search 
  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.origin.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'All' || p.category === filter
    return matchesSearch && matchesFilter
  })

  if (loading) return <p className="text-center py-12">Loading products...</p>
  if (error) return <p className="text-center py-12 text-red-500">Error: {error}. Is json-server running?</p>

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-6 text-darkBrown">Our Products</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-center">
        <input 
          type="text" 
          placeholder="Search by name or origin..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded w-full md:w-80"
        />
        <div className="flex gap-2">
          {['All', 'Coffee', 'Tea'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded border ${filter === cat ? 'bg-brown text-white' : 'bg-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} isAdmin={false} />
          ))}
        </div>
      )}
    </div>
  )
}