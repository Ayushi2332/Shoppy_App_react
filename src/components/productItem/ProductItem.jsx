import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../../store/cartSlice";

const ProductItem = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = cartItems.some((item) => item.id === product.id);

  const handleAddToCart = () => dispatch(addItem(product));
  const handleRemoveFromCart = () => dispatch(removeItem(product.id));

  const discountedPrice = (
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<span key={i} className="text-yellow-400">★</span>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<span key={i} className="text-yellow-400">☆</span>);
      } else {
        stars.push(<span key={i} className="text-gray-300">★</span>);
      }
    }
    return stars;
  };

  return (
    <div className="group w-[280px] h-[500px] m-5 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-100">
      
      {/* Image section */}
      <Link to={`/product/${product.id}`} className="relative h-[200px] overflow-hidden rounded-t-2xl">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
        {product.discountPercentage > 0 && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            {Math.round(product.discountPercentage)}% OFF
          </div>
        )}
      </Link>

      {/* Details */}
      <div className="p-4 flex-grow flex flex-col">
        {/* Category + Title */}
        <span className="text-[11px] font-medium text-emerald-600 uppercase tracking-widest">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 mt-1 line-clamp-1 group-hover:text-emerald-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center mt-3">
          <div className="flex">{renderStars()}</div>
          <span className="ml-2 text-xs text-gray-500">{product.rating.toFixed(1)}</span>
        </div>

        {/* Price */}
        <div className="mt-3">
          {product.discountPercentage > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-emerald-700">${discountedPrice}</span>
              <span className="text-sm text-gray-400 line-through">${product.price}</span>
            </div>
          ) : (
            <span className="text-xl font-bold text-emerald-700">${product.price}</span>
          )}
        </div>

        {/* Stock Badge */}
        <div className="mt-2">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-lg ${
              product.stock > 0
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-auto pt-4 flex flex-col gap-2">
          {!isInCart ? (
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-2 px-4 rounded-xl font-medium transition ${
                product.stock > 0
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Add to Cart
            </button>
          ) : (
            <>
              <button
                onClick={handleRemoveFromCart}
                className="w-full py-2 px-4 rounded-xl font-medium bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white transition"
              >
                Remove from Cart
              </button>
              <Link
                to="/cart"
                className="w-full block text-center py-2 px-4 rounded-xl font-medium bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white transition"
              >
                Go to Cart
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductItem;