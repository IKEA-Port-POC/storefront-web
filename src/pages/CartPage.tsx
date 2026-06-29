import { useCartStore } from '../store/cart';

export function CartPage() {
  const items = useCartStore((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="text-center py-8">
        <h2 className="text-3xl font-bold mb-4">Your Cart</h2>
        <p className="text-gray-600">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.productId} className="bg-white p-4 rounded-lg shadow flex justify-between">
            <span>{item.name} x{item.quantity}</span>
            <span className="font-bold">{item.price * item.quantity} SEK</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
