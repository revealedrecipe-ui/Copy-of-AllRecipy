
import React, { useState } from 'react';
import ProductCard from '../components/common/ProductCard';
import { Product } from '../types';
import { searchProducts } from '../services/spoonacularService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { SearchIcon, CubeIcon } from '../components/Icons';

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    const data = await searchProducts(query);
    setProducts(data);
    setLoading(false);
  };

  return (
    <div className="animate-fadeIn space-y-6">
      <div>
        <h2 className="text-xl font-bold text-brand-text mb-4">Search Products</h2>
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <CubeIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="e.g. organic milk, gluten free pasta"
              className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
            />
          </div>
          <button type="submit" className="bg-brand-green text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-brand-green/90 transition-colors">
            <SearchIcon className="h-5 w-5" />
          </button>
        </form>
      </div>

      <div>
        {loading ? (
          <LoadingSpinner />
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-brand-text-light mt-8">Find packaged food products by name.</p>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
