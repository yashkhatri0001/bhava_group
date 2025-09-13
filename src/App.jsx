import { useState } from 'react'
import { CiSquareCheck } from "react-icons/ci";
import { CiDeliveryTruck } from "react-icons/ci";
import prestigeBox from './assets/Prestige Onboard Box.jpg';
import forhimImage from './assets/forhim.jpg';
import seedPaperNotebooks from './assets/Seed Paper Notebooks.png';
import corkDeskOrganizer from './assets/Cork Desk Organizer.png';
import reusableJuteBag from './assets/Reusable Jute Tote Bag.png';
import bhavaCatalogue from './assets/BhavaCatalogue.pdf';
import giftingVideo from './assets/giftingVideo.mp4';
import Shop from './Shop';
import './App.css'

const heroBg = new URL('./assets/landingpagehero.png', import.meta.url).href;
const headerBackground = new URL('./assets/headerbackground.png', import.meta.url).href;

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCatalogOpen, setIsCatalogOpen] = useState(false)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [showShop, setShowShop] = useState(false)

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    // Handle email submission logic here
    console.log('Email submitted:', email)
    setEmail('')
  }

  const handleCatalogDownload = () => {
    // Create a link element to trigger download
    const link = document.createElement('a')
    link.href = bhavaCatalogue
    link.download = 'BhavaCatalogue.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleGetStarted = () => {
    setShowShop(true)
  }

  // If shop page is active, show it instead of main page
  if (showShop) {
    return <Shop onBack={() => setShowShop(false)} />
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Top Bar */}
      <div className="bg-gray-200 text-gray-700 text-xs py-2 overflow-hidden">
        <div className="scrolling-text">
          <div className="flex items-center justify-center space-x-8 px-4">
            <div className="flex items-center space-x-2">
              <CiSquareCheck className="text-green-600 text-sm" />
              <span>6-Month Warranty</span>
            </div>
            <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <CiDeliveryTruck className="text-blue-600 text-sm" />
              <span>Same Day Delivery Available (for NCR)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Header Navigation */}
      <header style={{ backgroundColor: 'rgb(242, 110, 110)' }}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="text-2xl font-extrabold text-white" style={{ fontFamily: 'Besley, serif' }}>Bhava Partners</div>
            </div>
          </div>
        </div>
      </header>

      {/* Landing Hero (new) */}
      <section 
        style={{
          position: 'relative',
          backgroundColor: 'rgb(242, 110, 110)',
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden'
        }}
      >
        {/* Content */}
        <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 16px' }}>
            <div style={{ maxWidth: '760px' }}>
              <h1 style={{
                color: '#ffffff',
                fontWeight: 700,
                lineHeight: 1.15,
                marginBottom: '24px',
                fontSize: '56px'
              }}>
                
                Corporate Gifting
                <br />
                That Builds Stronger Bonds
              </h1>
              <p style={{ color: '#ffffff', fontSize: '22px', maxWidth: '680px' }}>
                Discover the culture and importance of gifting in the corporate world. Curated, premium, and memorable gifts that strengthen every relationship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen text-center">
        <div className="bg-gray-800 flex items-center justify-center p-12">
          <div className="max-w-lg">
            <h1 className="text-5xl font-bold text-white mb-8 leading-tight">
              Modern Emotive Design Wrapped in Tradition
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              This limited-edition Diwali capsule is our unique expression of the festival of lights. 
              We take our deep-rooted belief in creative progress and blend it with the meaning of 
              Diwali to produce an offering not for abundance, but for transformation.
            </p>
            <button 
              onClick={handleGetStarted}
              className="bg-yellow-600 text-gray-900 px-8 py-4 text-lg font-semibold rounded-full hover:bg-yellow-500 transition-colors duration-300 transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
        <div className="bg-gradient-to-br from-red-900 to-red-800 flex items-center justify-center p-3">
          <div className="text-center">
            <div className="w-96 h-96 rounded-lg shadow-2xl flex items-center justify-center mb-6 overflow-hidden">
              <img 
                src={prestigeBox} 
                alt="Prestige Onboard Box - Luxury Corporate Gift" 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-yellow-200 text-sm">Luxury Corporate Gifting</p>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="bg-amber-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-gray-800 mb-4">
            Seasonal Gifting For
          </h2>
          <h3 className="text-3xl font-bold text-gray-900 mb-6 tracking-wider">
            CREATIVE GANGSTERS, MOVERS, DOERS & MODERN ARTISTS.
          </h3>
          <p className="text-gray-600 text-lg">
            86% of our users are CXOs, Entrepreneurs or Designers
          </p>
        </div>
      </section>

      {/* Gifting Catalog Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        <div className="bg-gray-900 flex items-center justify-center p-3">
          <div className="text-center">
            <div className="w-96 h-96 rounded-lg shadow-2xl flex items-center justify-center mb-6 overflow-hidden">
              <img 
                src={forhimImage} 
                alt="For Him - Premium Corporate Gift Collection" 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-yellow-200 text-sm">Premium Corporate Gifts</p>
          </div>
        </div>
        <div className="bg-amber-50 flex items-center justify-center p-12">
          <div className="max-w-lg text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Download our Gifting Catalog
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Experience immaculately designed festive bundles for your high-value stakeholders. 
              Sharing good taste is memorable.
            </p>
            <button 
              onClick={handleCatalogDownload}
              className="bg-gray-900 text-white px-8 py-4 text-lg font-semibold rounded-full hover:bg-gray-800 transition-colors duration-300 transform hover:scale-105"
            >
              GET OUR CATALOG
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Bhava Partners Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'rgb(17, 24, 39' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 700, color: '#ffffff', marginBottom: '16px', textTransform: 'uppercase' }}>
              WHY CHOOSE BHAVA PARTNERS?
            </h2>
            <div style={{ width: '80px', height: '4px', backgroundColor: '#fbbf24', margin: '0 auto 24px' }}></div>
            <p style={{ fontSize: '20px', color: '#ffffff', marginBottom: '0' }}>
              Trusted for thoughtful gestures that build lasting relationships
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '48px' }}>
            {/* Column 1: Thoughtful Curation */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: '#ffffff', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 24px',
                border: '2px solid #fbbf24'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="#1e3a8a"/>
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>
                Thoughtful Curation
              </h3>
              <p style={{ fontSize: '16px', color: '#ffffff', lineHeight: 1.6 }}>
                At Bhava Partners, we specialize in crafting in gifts that make your teams feel seen, valued, and celebrated—all within your budget.
              </p>
            </div>

            {/* Column 2: Tailored for Every Occasion */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: '#ffffff', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 24px',
                border: '2px solid #fbbf24'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#1e3a8a" strokeWidth="2"/>
                  <line x1="16" y1="2" x2="16" y2="6" stroke="#1e3a8a" strokeWidth="2"/>
                  <line x1="8" y1="2" x2="8" y2="6" stroke="#1e3a8a" strokeWidth="2"/>
                  <line x1="3" y1="10" x2="21" y2="10" stroke="#1e3a8a" strokeWidth="2"/>
                  <circle cx="9" cy="15" r="1" fill="#1e3a8a"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>
                Tailored for Every Occasion
              </h3>
              <p style={{ fontSize: '16px', color: '#ffffff', lineHeight: 1.6 }}>
                Whether it's festive cheer, daily appreciation, or milestone moments, our gifts designed to leave lasting impressions.
              </p>
            </div>

            {/* Column 3: Seamless Partnership */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                backgroundColor: '#ffffff', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 24px',
                border: '2px solid #fbbf24'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4" stroke="#1e3a8a" strokeWidth="2"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '16px' }}>
                Seamless Partnership
              </h3>
              <p style={{ fontSize: '16px', color: '#ffffff', lineHeight: 1.6 }}>
                We handle the complexities, you enjoy the impact. Your success is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Newsletter Signup */}
      <section className="bg-gray-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,25 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            Get Your Customized
            <br />
            Corporate Gifting Solution
            <br />
            <span style={{ fontSize: '20px', fontWeight: 600 }}>Fill Out The Form Below!</span>
          </h2>
          <form onSubmit={(e) => { e.preventDefault(); setIsInquiryOpen(true); }} className="max-w-md mx-auto">
            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-gray-900 text-white px-8 py-4 font-semibold border-2 border-white hover:bg-white hover:text-gray-900 transition-colors duration-300"
              >
                SUBMIT
              </button>
            </div>
          </form>
          
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold mb-4">B</div>
              <p className="text-gray-300 mb-2">Bhava Group India Pvt. Ltd.</p>
              <p className="text-gray-400 text-sm mb-2">Corporate Gifting Solutions</p>
              <p className="text-gray-400 text-sm mb-2">New Delhi, India</p>
              <p className="text-gray-400 text-sm mb-2">+91 98765 43210</p>
              <p className="text-gray-400 text-sm mb-4">info@bhavagroup.co</p>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-white">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Home</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
                <li><a href="#" className="hover:text-white">Corporate Gifting</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Return Order</a></li>
                <li><a href="#" className="hover:text-white">Track Order</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Refund Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Shop All</a></li>
                <li><a href="#" className="hover:text-white">Corporate Gifts</a></li>
                <li><a href="#" className="hover:text-white">Festival Bundles</a></li>
                <li><a href="#" className="hover:text-white">Custom Gifts</a></li>
                <li><a href="#" className="hover:text-white">Luxury Sets</a></li>
                <li><a href="#" className="hover:text-white">Seasonal Collection</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Region</h4>
              <select className="bg-gray-700 text-white px-4 py-2 w-full border border-gray-600 focus:outline-none focus:border-yellow-400">
                <option>INDIA</option>
                <option>USA</option>
                <option>UK</option>
                <option>UAE</option>
              </select>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <div className="fixed bottom-6 right-6 space-y-4 z-50">
        <button 
          onClick={() => window.open('https://wa.me/917838852239', '_blank')}
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </button>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-gray-700 text-white p-3 rounded-full shadow-lg hover:bg-gray-600 transition-colors duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>

      {/* Catalog Modal */}
      {isCatalogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-amber-50 p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Access our Gifting Catalog</h3>
            <p className="text-gray-600 mb-6">Share some details to get started</p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="text"
                placeholder="Company Name"
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="w-full bg-gray-900 text-white py-3 font-semibold hover:bg-gray-800 transition-colors duration-300">
                Start
              </button>
              <p className="text-gray-500 text-sm text-center">Takes 30 sec</p>
            </div>
            <button
              onClick={() => setIsCatalogOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Inquiry Modal - styled like catalog/cart modal */}
      {isInquiryOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-amber-50 p-8 max-w-md w-full relative">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Get Your Customized Corporate Gifting Solution</h3>
            <p className="text-gray-600 mb-6 text-center">Fill Out The Form Below!</p>
            <form action="https://formsubmit.co/muditasaboo99@gmail.com" method="POST" target="_blank" className="space-y-4">
              <input type="hidden" name="_subject" value="New Corporate Gifting Inquiry" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="name" placeholder="Name" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" required />
              <input type="email" name="email" placeholder="Official Email" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" required />
              <input type="tel" name="phone" placeholder="Phone No" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
              <input type="text" name="occasion" placeholder="Occasion" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
              <input type="number" name="quantity" placeholder="No. of Hampers/Gifts" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
              <input type="text" name="budget" placeholder="Any Budget" className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
              <textarea name="message" placeholder="Additional Information..." className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400" rows="4"></textarea>
              <button type="submit" className="w-full bg-gray-900 text-white py-3 font-semibold hover:bg-gray-800 transition-colors duration-300">Submit</button>
            </form>
            <button onClick={() => setIsInquiryOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
