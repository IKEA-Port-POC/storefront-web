import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products';

export function HomePage() {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <div className="text-center py-8">Loading products...</div>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product) => (
          <a
            key={product.id}
            href={`/products/${product.id}`}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <div className="aspect-square bg-gray-200 rounded mb-3" />
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-600">{product.category}</p>
            <p className="text-xl font-bold mt-2">{product.price} {product.currency}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
