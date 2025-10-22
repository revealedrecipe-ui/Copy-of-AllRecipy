
import React from 'react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <div className="relative">
        <img className="w-full h-40 object-contain p-4 bg-gray-50" src={product.image} alt={product.title} />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-brand-text text-base leading-tight text-center">{product.title}</h3>
      </div>
    </div>
  );
};

export default ProductCard;
