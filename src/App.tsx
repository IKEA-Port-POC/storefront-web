import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-ikea-blue text-white p-4">
        <nav className="container mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-ikea-yellow">IKEA</h1>
          <ul className="flex gap-6">
            <li><a href="/" className="hover:text-ikea-yellow">Home</a></li>
            <li><a href="/cart" className="hover:text-ikea-yellow">Cart</a></li>
          </ul>
        </nav>
      </header>
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
