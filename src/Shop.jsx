import React, { useState } from 'react';
import giftingVideo from './assets/giftingVideo.mp4';
import insulatedFlaskBottle from './assets/Insulated Flask Bottle.jpg';
import prestigeOnboard from './assets/Prestige Onboard Box.jpg';
import techBuddyKit from './assets/Tech Buddy Kit.jpg';
import refreshRechargeSet from './assets/The Refresh & Recharge Set.jpg';
import executiveBliss from './assets/The Executive Bliss.jpg';
import premiumWarmWelcome from './assets/Premium Warm Welcome.png';
import kurtaPajama from './assets/kurtapajama.jpg';
import watch from './assets/watch.jpg';
import deskEssentials from './assets/desk.jpg';
import adventureJoinerKit from './assets/Adventure Joiner Kit.jpg';
import ecoFirstKit from './assets/Eco First Kit.png';
import dryFruits from './assets/dryfruits.jpg';
import chocolates from './assets/chocolates.jpg';
import diyaAurBaatiSet from './assets/diya aur baati set.png';
import festiveGifting from './assets/Decorative Diyas.png';
import wfhKits from './assets/wfhKits.png';
import dailyEssentials from './assets/dailyEssentials.png';
import ecoFriendly from './assets/Eco First Kit.png';
import wellness from './assets/wellness.png';
import luxuryGifting from './assets/luxuryGifting.png';
import DiwaliGiftsPage from './DiwaliGiftsPage';
import NewYearGiftsPage from './NewYearGiftsPage';
import EmployeeWelcomeKitsPage from './EmployeeWelcomeKitsPage';
import EcoFriendlyGiftsPage from './EcoFriendlyGiftsPage';
import FestiveGiftingPage from './FestiveGiftingPage';
import WFHKitsPage from './WFHKitsPage';
import DailyEssentialsPage from './DailyEssentialsPage';
import WellnessPage from './WellnessPage';
import LuxuryGiftingPage from './LuxuryGiftingPage';

function Shop({ onBack }) {
  const [showDiwaliGifts, setShowDiwaliGifts] = useState(false);
  const [showNewYearGifts, setShowNewYearGifts] = useState(false);
  const [showEmployeeWelcomeKits, setShowEmployeeWelcomeKits] = useState(false);
  const [showEcoFriendlyGifts, setShowEcoFriendlyGifts] = useState(false);
  const [showFestiveGifting, setShowFestiveGifting] = useState(false);
  const [showWFHKits, setShowWFHKits] = useState(false);
  const [showDailyEssentials, setShowDailyEssentials] = useState(false);
  const [showWellness, setShowWellness] = useState(false);
  const [showLuxuryGifting, setShowLuxuryGifting] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [orderForm, setOrderForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    email: '',
    mobile: ''
  });
  
  // Debug logging
  console.log('Current states:', {
    showDiwaliGifts,
    showNewYearGifts,
    showEmployeeWelcomeKits,
    showEcoFriendlyGifts
  });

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
      // Create a hidden form element for FormSubmit
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://formsubmit.co/muditasaboo99@gmail.com';
      form.style.display = 'none';

      // Add form fields
      const fields = {
        'subject': 'New Order from Bhava Group',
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

      // Add form to page and submit
      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      // Close modal and reset form
      setShowCartModal(false);
      setCartItems([]);
      setOrderForm({ firstName: '', lastName: '', address: '', email: '', mobile: '' });
      
      // Show success message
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
  
  const categories = [
    { 
      name: 'Festive Gifting', 
      image: festiveGifting,
      description: 'Sweets, Diyas, Hampers'
    },
    { 
      name: 'WFH Kits', 
      image: wfhKits,
      description: 'Organizers, Mousepads, Backrest'
    },
    { 
      name: 'Daily Essentials', 
      image: dailyEssentials,
      description: 'Bottles, Mugs, Stationery'
    },
    { 
      name: 'Eco-Friendly', 
      image: ecoFriendly,
      description: 'Planters, Seed Paper, Bamboo Pen'
    },
    { 
      name: 'Wellness', 
      image: wellness,
      description: 'Aromatherapy, Teas, Organic Snacks'
    },
    { 
      name: 'Luxury Gifting', 
      image: luxuryGifting,
      description: 'Watches, Pens, Bags'
    }
  ];

  const products = [
    {
      id: 'insulated-flask',
      name: 'Insulated Flask Bottle',
      image: insulatedFlaskBottle,
      category: 'Eco Friendly Gifts'
    },
    {
      id: 'prestige-onboard',
      name: 'Prestige Onboard',
      image: prestigeOnboard,
      category: 'Employee Welcome Kits'
    },
    {
      id: 'tech-buddy-kit',
      name: 'Tech Buddy Kit',
      image: techBuddyKit,
      category: 'New Year Gifts'
    },
    {
      id: 'refresh-recharge-set',
      name: 'The Refresh & Recharge Set',
      image: refreshRechargeSet,
      category: 'Diwali Gifts'
    },
    {
      id: 'executive-bliss',
      name: 'The Executive Bliss',
      image: executiveBliss,
      category: 'Employee Welcome Kits'
    },
    {
      id: 'premium-warm-welcome',
      name: 'Premium Warm Welcome',
      image: premiumWarmWelcome,
      category: 'New Year Gifts'
    },
    {
      id: 'kurta-pajama',
      name: 'Kurta Pajama',
      image: kurtaPajama,
      category: 'Diwali Gifts'
    },
    {
      id: 'watch',
      name: 'Watch',
      image: watch,
      category: 'New Year Gifts'
    },
    {
      id: 'desk-essentials',
      name: 'Desk Essentials',
      image: deskEssentials,
      category: 'Employee Welcome Kits'
    },
    {
      id: 'adventure-joiner-kit',
      name: 'Adventure Joiner Kit',
      image: adventureJoinerKit,
      category: 'Eco Friendly Gifts'
    },
    {
      id: 'eco-first-kit',
      name: 'Eco First Kit',
      image: ecoFirstKit,
      category: 'Eco Friendly Gifts'
    },
    {
      id: 'dry-fruits',
      name: 'Dry Fruits',
      image: dryFruits,
      category: 'Diwali Gifts'
    }
  ];

  // Show Diwali Gifts page if selected
  if (showDiwaliGifts) {
    return <DiwaliGiftsPage onBack={() => setShowDiwaliGifts(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show New Year Gifts page if selected
  if (showNewYearGifts) {
    return <NewYearGiftsPage onBack={() => setShowNewYearGifts(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Employee Welcome Kits page if selected
  if (showEmployeeWelcomeKits) {
    return <EmployeeWelcomeKitsPage onBack={() => setShowEmployeeWelcomeKits(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Eco Friendly Gifts page if selected
  if (showEcoFriendlyGifts) {
    return <EcoFriendlyGiftsPage onBack={() => setShowEcoFriendlyGifts(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Festive Gifting page if selected
  if (showFestiveGifting) {
    return <FestiveGiftingPage onBack={() => setShowFestiveGifting(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show WFH Kits page if selected
  if (showWFHKits) {
    return <WFHKitsPage onBack={() => setShowWFHKits(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Daily Essentials page if selected
  if (showDailyEssentials) {
    return <DailyEssentialsPage onBack={() => setShowDailyEssentials(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Wellness page if selected
  if (showWellness) {
    return <WellnessPage onBack={() => setShowWellness(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

  // Show Luxury Gifting page if selected
  if (showLuxuryGifting) {
    return <LuxuryGiftingPage onBack={() => setShowLuxuryGifting(false)} cartItems={cartItems} setCartItems={setCartItems} />;
  }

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
              ← Back to Home
            </button>
          </div>
        </div>
      </header>

      {/* Shop All Section */}
      <section className="py-20 bg-slate-800">
        <div className="w-full px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl font-bold text-white mb-6">
                Let's Curate Something Meaningful, Together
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
                <source src={giftingVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Explore Categories
          </h2>
          <div className="max-w-6xl mx-auto">
            {/* First Row - 4 cards */}
            <div className="flex justify-center gap-6 mb-8">
              {categories.slice(0, 4).map((category, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl w-64"
                  onClick={() => {
                    console.log('Category clicked:', category.name);
                    if (category.name === 'Festive Gifting') {
                      setShowFestiveGifting(true);
                    } else if (category.name === 'WFH Kits') {
                      setShowWFHKits(true);
                    } else if (category.name === 'Daily Essentials') {
                      setShowDailyEssentials(true);
                    } else if (category.name === 'Eco-Friendly') {
                      setShowEcoFriendlyGifts(true);
                    }
                  }}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Second Row - 2 cards positioned below 2nd and 3rd cards of first row */}
            <div className="flex justify-center gap-6">
              <div className="w-64"></div> {/* Empty space to align with 2nd card */}
              {categories.slice(4, 6).map((category, index) => (
                <div 
                  key={index + 4}
                  className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-2xl w-64"
                  onClick={() => {
                    console.log('Category clicked:', category.name);
                    if (category.name === 'Wellness') {
                      setShowWellness(true);
                    } else if (category.name === 'Luxury Gifting') {
                      setShowLuxuryGifting(true);
                    }
                  }}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Our Products
            </h2>
            {/* Cart Icon */}
            <div className="relative">
              <button 
                onClick={() => setShowCartModal(true)}
                className="relative p-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors duration-300"
              >
                {/* Proper Shopping Cart Icon */}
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
                      <span className="text-sm text-gray-600">Diwali Gifts</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">New Year Gifts</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Employee Welcome Kits</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Eco Friendly Gifts</span>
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
                      <span className="text-sm text-gray-600">₹1,000 - ₹2,000</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">₹2,000 - ₹3,000</span>
                    </label>
                    <label className="flex items-center p-2 hover:bg-gray-100 rounded-md cursor-pointer">
                      <input type="checkbox" className="mr-3 text-gray-600" />
                      <span className="text-sm text-gray-600">Above ₹3,000</span>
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
                {products.map((product, index) => (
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

      {/* Newsletter Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Stay in the loop</h2>
          <p className="text-xl text-gray-300 mb-8">
            Sign up for our newsletter to get exclusive offers and updates.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-yellow-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-yellow-500 transition-colors duration-300">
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
              <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">All Products</a></li>
                <li><a href="#" className="hover:text-gray-900">Diwali Gifts</a></li>
                <li><a href="#" className="hover:text-gray-900">New Year Gifts</a></li>
                <li><a href="#" className="hover:text-gray-900">Welcome Kits</a></li>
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

export default Shop;
