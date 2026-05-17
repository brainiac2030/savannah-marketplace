import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-darkBrown mb-4">
        Best Kenyan Coffee & Tea Around
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        From the heart of the savannah to your cup. Experience the rich, bold flavors 
        of Kenya's finest coffee and tea, sourced directly from local farmers.
      </p>
      
      <div className="flex justify-center gap-4">
        <Link to="/shop" className="btn btn-primary">
          Shop Now
        </Link>
        <Link to="/admin" className="btn bg-green text-white">
          Admin Portal
        </Link>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6 text-left">
        <div className="bg-white p-6 rounded border">
          <h3 className="font-bold text-lg mb-2">☕ Premium Quality</h3>
          <p className="text-gray-600">Hand-picked, carefully processed coffee and tea from Kenya's best growing regions.</p>
        </div>
        <div className="bg-white p-6 rounded border">
          <h3 className="font-bold text-lg mb-2">Farm to Cup</h3>
          <p className="text-gray-600">Direct trade with local farmers ensuring fair prices and sustainable practices.</p>
        </div>
        <div className="bg-white p-6 rounded border">
          <h3 className="font-bold text-lg mb-2">Authentic Taste</h3>
          <p className="text-gray-600">Experience the unique flavor profiles that make Kenyan coffee and tea world-renowned.</p>
        </div>
      </div>
    </div>
  )
}