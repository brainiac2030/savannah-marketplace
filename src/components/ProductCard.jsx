// product display card
export default function ProductCard({ product, onEdit, onDelete, isAdmin }) {
  return (
    <div className="product-card p-4">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="font-bold text-lg text-darkBrown">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-1"> {product.origin}</p>
      <p className="text-gray-700 text-sm mb-3 line-clamp-2">{product.description}</p>
      
      <div className="flex justify-between items-center mt-2">
        <span className="font-bold text-green">KES {product.price}</span>
        {isAdmin && (
          <div className="space-x-2">
            <button onClick={() => onEdit(product)} className="text-sm text-brown hover:underline">
              Edit
            </button>
            <button onClick={() => onDelete(product.id)} className="text-sm text-red-600 hover:underline">
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}