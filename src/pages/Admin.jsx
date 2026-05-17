import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import ProductForm from '../components/ProductForm'

export default function Admin() {
  const { products, loading, error, addProduct, updateProduct, deleteProduct } = useProducts()
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const handleAdd = async (data) => {
    await addProduct(data)
    setShowForm(false)
    alert('Product added!')
  }

  const handleEdit = async (data) => {
    await updateProduct(editing.id, data)
    setEditing(null)
    setShowForm(false)
    alert('Product updated!')
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this?')) {
      await deleteProduct(id)
    }
  }

  if (loading) return <p className="text-center py-12">Loading admin panel...</p>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-darkBrown">Admin Portal</h1>
        {!showForm && !editing && (
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            + Add Product
          </button>
        )}
      </div>

      {(showForm || editing) && (
        <div className="mb-8">
          <ProductForm 
            product={editing} 
            onSubmit={editing ? handleEdit : handleAdd} 
            onCancel={() => { setEditing(null); setShowForm(false) }} 
          />
        </div>
      )}

      <h2 className="text-xl font-semibold mb-4">All Products ({products.length})</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            isAdmin={true}
            onEdit={(p) => { setEditing(p); setShowForm(true) }}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  )
}