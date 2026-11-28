
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import { useCart } from "../context/CartContext";

const ProductDetailsPage = () => {

  // 1. Product ID
  const { id } = useParams();

  // 2. State management
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { addToCart, cartItems } = useCart();

  // 3. Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setQuantity(1);

        const { data } = await API.get(`/api/products/${id}`);

        setProduct(data);
      } catch {
        setError("Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // 4. Loading and error handling
  if (loading) return <p>Loading product...</p>;

  if (error) return <p>{error}</p>;

  if (!product) return <p>Product not found</p>;

  // 5. Available stock
  const cartQuantity =
    cartItems.find(item => item._id === product._id)?.quantity || 0;

  const availableStock = Math.max(0, product.stock - cartQuantity);

  // 6. Quantity functions
  const increaseQuantity = () => {
    if (quantity < availableStock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (quantity > availableStock) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setQuantity(1);
  };

  // 7. Website design
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <Link to="/products" className="text-indigo-600 font-semibold">
        ← Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mt-8">

        <div className="bg-slate-100 rounded-3xl p-8">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-contain"
          />
        </div>

        <div>
          <p className="text-indigo-600 uppercase tracking-widest">
            {product.category}
          </p>

          <h1 className="text-4xl font-bold mt-4">
            {product.name}
          </h1>

          <p className="text-slate-500 mt-5 text-lg">
            {product.description}
          </p>

          <h2 className="text-3xl font-bold mt-6">
            ${product.price.toFixed(2)}
          </h2>

          <p className="text-green-600 mt-4">
            {availableStock} available to add
          </p>

          <div className="flex items-center gap-5 mt-8">

            <button
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="border rounded-lg px-5 py-3"
            >
              −
            </button>

            <span className="text-xl font-bold">
              {quantity}
            </span>

            <button
              onClick={increaseQuantity}
              disabled={quantity >= availableStock}
              className="border rounded-lg px-5 py-3"
            >
              +
            </button>

          </div>

          <button
            onClick={handleAddToCart}
            disabled={availableStock === 0 || quantity > availableStock}
            className="w-full mt-8 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50"
          >
            {availableStock === 0
              ? "No more stock available"
              : `Add to Bag — $${(product.price * quantity).toFixed(2)}`}
          </button>

        </div>
      </div>
    </main>
  );
};

// 8. Export component
export default ProductDetailsPage;
