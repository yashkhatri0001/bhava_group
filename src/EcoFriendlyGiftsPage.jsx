import React, { useState } from 'react';
import ecoFriendlyVideo from './assets/ecofriendly.mp4';
import bambooCoffeeMug from './assets/Bamboo Coffee Mug.png';
import seedPaperNotebooks from './assets/Seed Paper Notebooks.png';
import reusableJuteToteBag from './assets/Reusable Jute Tote Bag.png';
import corkDeskOrganizer from './assets/Cork Desk Organizer.png';
import plantablePenSet from './assets/Plantable Pen Set.png';
import terracottaWaterBottle from './assets/Terracotta Water Bottle.png';

function EcoFriendlyGiftsPage({ onBack, cartItems, setCartItems }) {
  const [showCartModal, setShowCartModal] = useState(false);
  const [orderForm, setOrderForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    email: '',
    mobile: ''
  });
  const ecoFriendlyProducts = [
    {
      id: 'bamboo-coffee-mug',
      name: 'Bamboo Coffee Mug',
      image: bambooCoffeeMug,
      category: 'Sustainable Drinkware'
    },
    {
      id: 'seed-paper-notebooks',
      name: 'Seed Paper Notebooks',
      image: seedPaperNotebooks,
      category: 'Plantable Stationery'
    },
    {
      id: 'reusable-jute-tote-bag',
      name: 'Reusable Jute Tote Bag',
      image: reusableJuteToteBag,
      category: 'Eco Bags'
    },
    {
      id: 'cork-desk-organizer',
      name: 'Cork Desk Organizer',
      image: corkDeskOrganizer,
      category: 'Natural Office'
    },
    {
      id: 'plantable-pen-set',
      name: 'Plantable Pen Set',
      image: plantablePenSet,
      category: 'Plantable Stationery'
    },
    {
      id: 'terracotta-water-bottle',
      name: 'Terracotta Water Bottle',
      image: terracottaWaterBottle,
      category: 'Sustainable Drinkware'
    }
  ];

  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  const getTotalCost = () => {
    return cartItems.reduce((total, item) => total + parseFloat(item.price?.replace('₹', '').replace(',', '') || 0), 0);
  };

  const handleSendOrder = async () => {
    try {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://formsubmit.co/muditasaboo99@gmail.com';
      form.style.display = 'none';

      const fields = {
        'subject': 'New Eco Friendly Gifts Order from Bhava Group',
        'firstName': orderForm.firstName,
        'lastName': orderForm.lastName,
        'address': orderForm.address,
        'email': orderForm.email,
        'mobile': orderForm.mobile,
        'orderDetails': cartItems.map(item => `• ${item.name}`).join('\n')
      };

      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      setShowCartModal(false);
      setCartItems([]);
      setOrderForm({ firstName: '', lastName: '', address: '', email: '', mobile: '' });
      
      alert('Order sent successfully! You will receive a confirmation email.');
    } catch (error) {
      console.error('Error sending order:', error);
      alert('Error sending order. Please try again.');
    }
  };

  const closeModal = () => {
    setShowCartModal(false);
    setOrderForm({ firstName: '', lastName: '', address: '', email: '', mobile: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">BHAVA GROUP</div>
            <button 
              onClick={onBack}
              className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors duration-300"
            >
              ← Back to Shop
            </button>
          </div>
        </div>
      </header>

      {/* Eco Friendly Gifts Hero Section */}
      <section className="py-20 bg-slate-800">
        <div className="w-full px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl font-bold text-white mb-6">
                Welcome New Beginnings with Thoughtful Corporate Gifting
              </h1>
              <p className="text-xl text-slate-200 leading-relaxed max-w-2xl">
                Your Brand. Your Budget. Your Bhava. Every item in this catalogue is just a starting point — everything can be customized to match your brand, budget, and occasion. At Bhava Group, we believe that the right gift can strengthen bonds, spark joy, and speak volumes — and we're here to make that happen, beautifully.
              </p>
            </div>
            <div className="relative">
              <video 
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
                autoPlay 
                muted 
                loop
                controls
              >
                <source src={ecoFriendlyVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Eco Friendly Gifts Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Eco Friendly Corporate Gifts Collection
            </h2>
            {/* Cart Icon */}
            <div className="relative">
              <button 
                onClick={() => setShowCartModal(true)}
                className="relative p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors duration-300"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-semibold">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          <div className="flex gap-8">
            {/* Filter Sidebar - 25% width */}
            <div className="w-1/4">
              <div className="bg-gray-50 p-6 rounded-lg sticky top-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Products</h3>
                
                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-3">Categories</h4>
                  <div className="space-y-2">
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Sustainable Drinkware</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Plantable Stationery</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Eco Bags</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Natural Office</span>
                    </label>
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Under ₹1,000</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">₹1,000 - ₹1,500</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">₹1,500 - ₹2,000</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Above ₹2,000</span>
                    </label>
                  </div>
                </div>

                {/* Sort Options */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 mb-3">Sort By</h4>
                  <select className="w-full p-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400">
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Name: A to Z</option>
                    <option>Name: Z to A</option>
                  </select>
                </div>

                {/* Clear Filters Button */}
                <button className="w-full bg-gray-900 text-white py-3 px-4 rounded-md text-sm hover:bg-gray-800 transition-colors duration-300">
                  Clear All Filters
                </button>
              </div>
            </div>

            {/* Products Grid - 75% width */}
            <div className="w-3/4">
              <div className="grid grid-cols-3 gap-6">
                {ecoFriendlyProducts.map((product, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-500 mb-3">{product.category}</p>
                      <button 
                          onClick={() => {
                            if (isInCart(product.id)) {
                              removeFromCart(product.id);
                            } else {
                              addToCart(product);
                            }
                          }}
                          className={`w-full px-4 py-3 rounded-full text-sm transition-colors duration-300 ${
                            isInCart(product.id)
                              ? 'bg-green-500 text-white hover:bg-green-600'
                              : 'bg-gray-900 text-white hover:bg-gray-800'
                          }`}
                        >
                          {isInCart(product.id) ? 'Added' : 'Interested'}
                        </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eco Friendly Gifts Special Features */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Bhava Group for Eco Friendly Gifting?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sustainable Choices</h3>
              <p className="text-gray-600">Make a positive environmental impact with gifts that are both thoughtful and eco-conscious for your corporate relationships.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Eco Customization</h3>
              <p className="text-gray-600">Personalize every eco-friendly gift with your company branding while maintaining environmental responsibility.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality & Ethics</h3>
              <p className="text-gray-600">Handpicked sustainable items that reflect your company's commitment to both quality and environmental stewardship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Go Green with Corporate Gifting</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get exclusive Eco Friendly gift offers and sustainability updates delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
            <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-emerald-500 transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-gray-900 mb-4">B</div>
              <p className="text-gray-600">Bhava Group India Pvt. Ltd.</p>
              <p className="text-gray-500 text-sm mt-2">Corporate Gifting Solutions</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Eco Friendly Collection</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Sustainable Drinkware</a></li>
                <li><a href="#" className="hover:text-gray-900">Plantable Stationery</a></li>
                <li><a href="#" className="hover:text-gray-900">Eco Bags</a></li>
                <li><a href="#" className="hover:text-gray-900">Natural Office</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">About</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Our Story</a></li>
                <li><a href="#" className="hover:text-gray-900">Corporate Gifting</a></li>
                <li><a href="#" className="hover:text-gray-900">Sustainability</a></li>
                <li><a href="#" className="hover:text-gray-900">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900">Shipping Info</a></li>
                <li><a href="#" className="hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="hover:text-gray-900">Size Guide</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-12 pt-8 text-center">
            <p className="text-gray-500">© 2024 Bhava Group. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Modal */}
      {showCartModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-100 rounded-lg p-8 max-w-md w-full mx-4 relative">
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-black text-xl hover:text-gray-600 font-bold"
            >
              ×
            </button>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Order Details</h2>
            
            {/* Form Fields */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="First Name"
                value={orderForm.firstName}
                onChange={(e) => setOrderForm({...orderForm, firstName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              
              <input
                type="text"
                placeholder="Last Name"
                value={orderForm.lastName}
                onChange={(e) => setOrderForm({...orderForm, lastName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              
              <input
                type="text"
                placeholder="Address"
                value={orderForm.address}
                onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />

              <input
                type="email"
                placeholder="Email"
                value={orderForm.email}
                onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                value={orderForm.mobile}
                onChange={(e) => setOrderForm({...orderForm, mobile: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              />

              {/* Total Cost Display Field */}
              <div className="w-full p-3 bg-gray-200 border border-gray-300 rounded-md">
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Cost</label>
                <div className="text-xl font-bold text-gray-900">
                  ₹{getTotalCost().toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} selected
                </div>
              </div>
            </div>
            
            {/* Send Button */}
            <button 
              onClick={handleSendOrder}
              className="w-full mt-6 py-3 px-6 bg-gradient-to-r from-teal-600 to-green-500 text-white font-bold rounded-md hover:from-teal-700 hover:to-green-600 transition-all duration-300"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default EcoFriendlyGiftsPage;
