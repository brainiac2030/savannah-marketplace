import {Link, useLocation} from 'react-router-dom';

export default function Navbar() {
  const location = useLocation()
  

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-darkBrown text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          ☕ Savannah Marketplace
        </Link>
        <div className="space-x-6">
          <Link 
            to="/" 
            className={`px-3 py-2 rounded ${isActive('/') ? 'bg-brown' : 'hover:bg-brown/50'}`}
          >
            Home
          </Link>
          <Link 
            to="/shop" 
            className={`px-3 py-2 rounded ${isActive('/shop') ? 'bg-brown' : 'hover:bg-brown/50'}`}
          >
            Shop
          </Link>
          <Link 
            to="/admin" 
            className={`px-3 py-2 rounded ${isActive('/admin') ? 'bg-brown' : 'hover:bg-brown/50'}`}
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  )
}