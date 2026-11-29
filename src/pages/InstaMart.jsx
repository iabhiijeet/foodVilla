import { Link } from "react-router-dom";
import { useCart } from "../utils/useCart";
import { formatPrice } from "../utils/swiggy";

const products = [
  { id: "im-1", name: "Milk", price: 4500, image: "🥛" },
  { id: "im-2", name: "Bread", price: 3000, image: "🍞" },
  { id: "im-5", name: "Cheese", price: 15000, image: "🧀" },
  { id: "im-3", name: "Eggs", price: 6000, image: "🥚" },
  { id: "im-4", name: "Butter", price: 12000, image: "🧈" },
];

const InstaMart = () => {
  const { addToCart, items, updateQuantity, totalItems, totalPrice } = useCart();

  const getCount = (id) => items.find((item) => item.id === id)?.quantity || 0;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-gray-800">InstaMart</h1>
        <p className="text-gray-500 mt-3 text-lg">Everyday essentials, delivered in minutes.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products.map((product) => {
          const count = getCount(product.id);
          return (
            <div key={product.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 text-center hover:shadow-lg transition-shadow">
              <div className="text-6xl mb-4" aria-hidden="true">{product.image}</div>
              <h3 className="font-bold text-gray-800 text-lg">{product.name}</h3>
              <p className="text-gray-500 font-medium mt-1">₹{formatPrice(product.price)}</p>
              {count > 0 ? (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={() => updateQuantity(product.id, 'decrement')}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="w-9 h-9 rounded-full border border-gray-200 text-gray-600 font-bold hover:bg-gray-100 cursor-pointer"
                  >−</button>
                  <span className="text-orange-600 font-black" aria-live="polite">{count}</span>
                  <button
                    onClick={() => addToCart({ ...product, name: product.name, imageId: null })}
                    aria-label={`Add ${product.name} to cart`}
                    className="w-9 h-9 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 cursor-pointer"
                  >+</button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart({ ...product, imageId: null })}
                  className="mt-4 w-full bg-orange-50 text-orange-600 font-bold py-2 rounded-xl hover:bg-orange-100 transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 bg-gray-50 rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 font-medium">
          Cart: <span className="font-black text-gray-800">{totalItems} {totalItems === 1 ? "item" : "items"}</span>
          {" · "}₹{totalPrice.toFixed(2)}
        </p>
        <Link to="/cart" className="text-orange-500 font-bold hover:underline">
          View cart →
        </Link>
      </div>
    </div>
  );
};

export default InstaMart;
