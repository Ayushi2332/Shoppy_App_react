import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import { FaBars, FaTimes, FaShoppingCart, FaUser } from "react-icons/fa";

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        {/* Desktop Header */}
        <div className="hidden md:flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              Shoppy
            </div>
           
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-emerald-400 transition-colors duration-300 font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-300 hover:text-emerald-400 transition-colors duration-300 font-medium"
            >
              About Us
            </Link>
            <Link
              to="/cart"
              className="relative text-gray-300 hover:text-emerald-400 transition-colors duration-300 font-medium flex items-center"
            >
              <FaShoppingCart className="mr-1" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-emerald-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Avatar */}
            <div className="ml-4">
              <img
                src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
                alt="User profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-emerald-400 shadow-md"
              />
            </div>
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="flex md:hidden justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-xl font-extrabold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              ShoppyGlobe
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative text-gray-300 hover:text-emerald-400 transition-colors duration-300 font-medium flex items-center"
            >
              <FaShoppingCart className="text-xl mx-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 right-2 bg-emerald-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 focus:outline-none"
            >
              {isMenuOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 py-4 px-2 shadow-lg rounded-lg mt-2">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-200 hover:text-emerald-400 transition-colors duration-300 font-medium py-2 px-4 rounded hover:bg-gray-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-200 hover:text-emerald-400 transition-colors duration-300 font-medium py-2 px-4 rounded hover:bg-gray-700"
                onClick={() => setIsMenuOpen(false)}
              >
                About-Us
              </Link>
              <div className="flex items-center space-x-3 py-2 px-4 text-gray-200">
                <FaUser className="text-emerald-400" />
                <span className="font-medium">My Account</span>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
