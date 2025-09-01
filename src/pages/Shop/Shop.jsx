import React, { useEffect, useState } from 'react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then(json => {
        setProducts(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-lg py-10">Loading products...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 text-lg py-10">{error}</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Product List</h1>
      <div className="flex flex-wrap -m-4">
        {products.map(product => (
          <div key={product.id} className="lg:w-1/4 md:w-1/2 p-4 w-full">
            <div className="block relative h-48 rounded overflow-hidden hover:scale-105 transition-transform duration-300 shadow-md">
              <img
                alt={product.title || 'Product Image'}
                className="object-cover object-center w-full h-full block"
                src={product.image}
              />
            </div>
            <div className="mt-4">
              <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">
                {product.category.toUpperCase()}
              </h3>
              <h2 className="text-gray-900 title-font text-lg font-medium truncate">
                {product.title}
              </h2>
              <p className="mt-1 font-semibold">${product.price.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
