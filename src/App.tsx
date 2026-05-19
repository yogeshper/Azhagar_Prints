import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import { Truck, Mail, Send } from 'lucide-react';
import { useState } from 'react';

// Simplified Blog Page
function Blog() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <span className="uppercase text-[10px] tracking-[0.3em] font-bold text-blue-600 mb-2 block text-center md:text-left">Insights & Trends</span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 uppercase">Design Journal</h1>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="group cursor-pointer">
          <div className="aspect-[16/9] bg-slate-100 rounded-3xl overflow-hidden mb-8 border border-slate-200">
            <img src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f" alt="Blog 1" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-700" />
          </div>
          <div className="px-2">
            <p className="text-blue-600 font-bold text-[10px] tracking-[0.2em] uppercase mb-4">Design Trends</p>
            <h2 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">Top 5 Custom Print Trends in 2024</h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">Discover how minimalism and bold geometric typography are taking over the custom apparel scene...</p>
            <button className="text-xs font-bold uppercase tracking-widest border-b-2 border-slate-900 pb-1">Read Article</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Simplified Custom Page
function CustomDesign() {
  return (
    <div className="pt-48 pb-32 container mx-auto px-4 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-8 flex items-center justify-center text-blue-600">
          <Mail size={28} />
        </div>
        <h1 className="text-5xl font-bold mb-8 text-slate-900 tracking-tight">Unleash Your <span className="text-blue-600">Creativity</span></h1>
        <p className="text-slate-500 mb-12 text-base leading-relaxed max-w-sm mx-auto">
          Our real-time custom builder is launching soon. In the meantime, collaborate with our world-class design team for your bulk or high-end projects.
        </p>
        <button className="bg-slate-900 text-white px-10 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl hover:-translate-y-1">
          Start Design Consultation
        </button>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-white text-slate-900 pt-32 pb-12 border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-xl font-bold mb-8 tracking-tighter">AZHAGAR <span className="text-blue-600">PRINTS</span></h2>
            <p className="text-slate-500 text-sm max-w-sm mb-10 leading-relaxed">
              Premium custom apparel for visionaries and creators. We combine geometric precision with high-density printing to elevate your brand.
            </p>
            <div className="flex gap-4">
              <input type="email" placeholder="JOIN NEWSLETTER" className="bg-slate-50 border border-slate-200 px-6 py-4 rounded-xl flex-1 text-[10px] font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-blue-500" />
              <button className="bg-slate-900 text-white p-4 rounded-xl hover:bg-blue-600 transition-all">
                <Send size={20} />
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-slate-400">Quick Links</h3>
            <ul className="space-y-4 text-xs font-bold text-slate-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Track Order</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Size Guide</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Bulk Orders</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-slate-400">Support</h3>
            <ul className="space-y-4 text-xs font-bold text-slate-600">
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.1em] text-slate-400">
          <p>© 2024 AZHAGAR PRINTS. BUILT FOR PRECISION.</p>
          <div className="flex gap-8 uppercase">
             <span className="hover:text-blue-600 cursor-pointer">Instagram</span>
             <span className="hover:text-blue-600 cursor-pointer">Twitter</span>
             <span className="hover:text-blue-600 cursor-pointer">Facebook</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/custom" element={<CustomDesign />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ShopProvider>
  );
}
