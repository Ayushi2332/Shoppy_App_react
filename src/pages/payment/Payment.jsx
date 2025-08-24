import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Payment = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('card');
  
  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 4.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle payment processing here
    alert('Payment processed successfully!');
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    return parts.length ? parts.join(' ') : value;
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-2 text-gray-800">Payment</h2>
      <p className="text-gray-600 mb-8">Complete your purchase with secure payment</p>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column - Payment Form */}
        <div className="md:w-2/3">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-6 text-gray-800 border-b pb-3">Payment Method</h3>
            
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setSelectedMethod('card')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 text-center transition-all ${
                  selectedMethod === 'card'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-medium'
                    : 'border-gray-200 text-gray-600 hover:border-emerald-300'
                }`}
              >
                Credit Card
              </button>
              <button
                onClick={() => setSelectedMethod('paypal')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 text-center transition-all ${
                  selectedMethod === 'paypal'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-medium'
                    : 'border-gray-200 text-gray-600 hover:border-emerald-300'
                }`}
              >
                PayPal
              </button>
            </div>
            
            {selectedMethod === 'card' ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="123"
                      maxLength={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
                      required
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-medium rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg mt-4"
                >
                  Pay ${finalTotal.toFixed(2)}
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="bg-blue-50 rounded-xl p-6 inline-block mb-4">
                  <svg className="w-12 h-12 text-blue-500 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.5 14.5c-.5 1.5-1 3-1.5 4.5h5c0-1.5-.5-3-1-4.5l-1-3c-.5-1.5-1-3-1.5-4.5h-1c-.5 1.5-1 3-1.5 4.5l-1 3z"/>
                    <path d="M17.5 14.5c-.5 1.5-1 3-1.5 4.5h5c0-1.5-.5-3-1-4.5l-1-3c-.5-1.5-1-3-1.5-4.5h-1c-.5 1.5-1 3-1.5 4.5l-1 3z"/>
                  </svg>
                </div>
                <p className="text-gray-600 mb-6">You will be redirected to PayPal to complete your payment</p>
                <button className="px-8 py-3 bg-yellow-400 text-gray-900 font-medium rounded-xl hover:bg-yellow-500 transition">
                  Continue with PayPal
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Billing Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
              <input
                type="text"
                placeholder="Street Address"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition md:col-span-2"
              />
              <input
                type="text"
                placeholder="City"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
              <input
                type="text"
                placeholder="ZIP Code"
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              />
            </div>
          </div>
        </div>
        
        {/* Right Column - Order Summary */}
        <div className="md:w-1/3">
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
            <h3 className="text-xl font-semibold mb-6 text-gray-800 border-b pb-3">Order Summary</h3>
            
            <div className="space-y-4 mb-6">
              {cartItems.slice(0, 3).map((item) => (
                <div key={item.id} className="flex justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg mr-3 overflow-hidden">
                      <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              {cartItems.length > 3 && (
                <p className="text-sm text-emerald-600 text-center">+{cartItems.length - 3} more items</p>
              )}
            </div>
            
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-800">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-800">${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-800">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span className="text-gray-800">Total</span>
                <span className="text-emerald-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Link
              to="/cart"
              className="block text-center mt-6 text-emerald-600 hover:text-emerald-700 font-medium transition"
            >
              ← Back to cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;