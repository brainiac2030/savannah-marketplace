import { useState, useEffect } from 'react'

// Form for adding/editing products
export default function ProductForm({ product, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: '',
    category: 'Coffee',
    origin: '',
    description: '',
    price: '',
    image: ''
  })
  const [errors, setErrors] = useState({})

  // Pre-fill 
  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        category: product.category || 'Coffee',
        origin: product.origin || '',
        description: product.description || '',
        price: product.price || '',
        image: product.image || ''
      })
    }
  }, [product])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    // Clear error when typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // validation
    const newErrors = {}
    if (!form.name) newErrors.name = 'Name is required'
    if (!form.origin) newErrors.origin = 'Origin is required'
    if (!form.description) newErrors.description = 'Description is required'
    if (!form.price || form.price <= 0) newErrors.price = 'Price must be > 0'
    if (!form.image) newErrors.image = 'Image URL is required'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    onSubmit({ ...form, price: Number(form.price) })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded border space-y-4 max-w-lg mx-auto">
      <h2 className="text-xl font-bold">{product ? 'Edit Product' : 'Add New Product'}</h2>
      
      <div>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" className="w-full p-2 border rounded" />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <select name="category" value={form.category} onChange={handleChange} className="p-2 border rounded">
          <option value="Coffee">Coffee</option>
          <option value="Tea">Tea</option>
        </select>
        <input name="origin" value={form.origin} onChange={handleChange} placeholder="Origin" className="p-2 border rounded" />
        {errors.origin && <p className="text-red-500 text-xs col-span-2">{errors.origin}</p>}
      </div>

      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" rows="3" className="w-full p-2 border rounded" />
      {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}

      <div className="grid grid-cols-2 gap-4">
        <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Price (KES)" className="p-2 border rounded" />
        {errors.price && <p className="text-red-500 text-xs">{errors.price}</p>}
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="p-2 border rounded" />
        {errors.image && <p className="text-red-500 text-xs">{errors.image}</p>}
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <button type="button" onClick={onCancel} className="btn bg-gray-200 text-gray-700">Cancel</button>
        <button type="submit" className="btn btn-primary">Save Product</button>
      </div>
    </form>
  )
}