import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../../store/cartSlice";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaShoppingCart,
  FaChevronLeft,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import Loader from "../Loader";
import ProductNotFound from "./ProductNotFound";
import NotFound from "../notFound/NotFound";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const isInCart = cartItems.some((item) => item?.id === product?.id);

  const handleAddToCart = () => {
    dispatch(addItem({ ...product, quantity }));
  };

  const goToCart = () => navigate("/cart");

  const handleRemoveFromCart = () => {
    dispatch(removeItem(product.id));
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) return <Loader type={"Product"} />;
  if (error) return <NotFound />;
  if (!product) return <ProductNotFound />;

  const discountedPrice = (
    product.price *
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back button */}
        <Link
          to="/"
          className="flex items-center text-emerald-500 mb-6 hover:underline"
        >
          <FaChevronLeft className="mr-1" /> Back to Products
        </Link>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">
          {/* Image Section */}
          <div className="p-6 border-r">
            <div className="relative h-96 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
              <img
                src={product.images?.[currentImageIndex] || product.thumbnail}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
              {product.discountPercentage > 0 && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              )}
            </div>
            {/* Thumbnails */}
            <div className="flex mt-4 space-x-2 overflow-x-auto">
              {product.images?.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    currentImageIndex === index
                      ? "border-emerald-500"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title}-${index}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              <span className="text-sm uppercase text-gray-500 tracking-wider">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 mt-1">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center mt-2">
                <div className="flex mr-2">{renderRatingStars(product.rating)}</div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviews?.length || 0} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-6">
                {product.discountPercentage > 0 ? (
                  <div>
                    <span className="text-4xl font-extrabold text-gray-900">
                      ${discountedPrice}
                    </span>
                    <span className="ml-2 text-lg line-through text-gray-500">
                      ${product.price}
                    </span>
                    <span className="ml-2 text-sm text-red-600 font-medium">
                      Save {product.discountPercentage}%
                    </span>
                  </div>
                ) : (
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${product.price}
                  </span>
                )}
              </div>

              {/* Availability */}
              <div className="mt-4 flex items-center gap-2 text-sm">
                {product.stock > 0 ? (
                  <FaCheckCircle className="text-green-600" />
                ) : (
                  <FaTimesCircle className="text-red-600" />
                )}
                <span
                  className={`font-medium ${
                    product.stock > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Description */}
              <p className="mt-6 text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity + Cart */}
            <div className="mt-8">
              <div className="flex items-center mb-4">
                <span className="mr-4 font-medium">Quantity:</span>
                <div className="flex border rounded-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                  >
                    -
                  </button>
                  <span className="px-5 py-1">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>
              </div>

              {product.stock > 0 ? (
                isInCart ? (
                  <div className="flex gap-4">
                    <button
                      onClick={handleRemoveFromCart}
                      className="flex-1 py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      Remove from Cart
                    </button>
                    <button
                      onClick={goToCart}
                      className="flex-1 py-3 px-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                      Go to Cart
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="w-full flex items-center justify-center py-3 px-4 bg-emerald-400 text-white rounded-lg hover:bg-emerald-700 transition"
                  >
                    <FaShoppingCart className="mr-2" /> Add to Cart
                  </button>
                )
              ) : (
                <button
                  disabled
                  className="w-full py-3 px-4 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                >
                  Out of Stock
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          {product.reviews?.length > 0 ? (
            <div className="space-y-6">
              {product.reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center mb-2">
                    <div className="flex mr-2">
                      {renderRatingStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {review.rating}/5
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900">
                    {review.reviewerName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {formatDate(review.date)}
                  </p>
                  <p className="mt-2 text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
