import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Blog from './pages/Blog';
import { Truck, Mail, Send, Package, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import { motion } from 'motion/react';

// Simplified Order Tracker Page
function OrderTracker() {
  const [orderId, setOrderId] = useState('');
  const [tracking, setTracking] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setTracking({
        id: orderId || 'AZ82910',
        status: 'In Transit',
        location: 'Mumbai Hub',
        estDelivery: 'June 14, 2024',
        steps: [
          { status: 'Order Placed', date: 'June 10', done: true },
          { status: 'Processing', date: 'June 11', done: true },
          { status: 'Shipped', date: 'June 12', done: true },
          { status: 'In Transit', date: 'June 13', done: false },
        ]
      });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="pt-32 pb-24 container mx-auto px-4 max-w-2xl">
      <Helmet>
        <title>Track Order | Azhagar Prints</title>
      </Helmet>
      <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest text-center">Track Your Journey</h1>
      <form onSubmit={handleTrack} className="mb-12">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Order ID</label>
        <div className="flex gap-4">
          <input 
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            placeholder="e.g. AZ82910"
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold uppercase"
          />
          <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl">
            {loading ? 'Locating...' : 'Track'}
          </button>
        </div>
      </form>

      {tracking && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-xl shadow-slate-100"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
              <h2 className="text-2xl font-bold text-blue-600">{tracking.status}</h2>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Est. Delivery</p>
              <p className="font-bold">{tracking.estDelivery}</p>
            </div>
          </div>

          <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
            {tracking.steps.map((step: any, idx: number) => (
              <div key={idx} className="flex gap-6 items-start relative z-10">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${step.done ? 'bg-blue-600 text-white' : 'bg-white border-2 border-slate-200 text-slate-200'}`}>
                  {step.done ? <CheckCircle2 size={14} /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                </div>
                <div>
                  <p className={`text-sm font-bold ${step.done ? 'text-slate-900' : 'text-slate-300'}`}>{step.status}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Simplified Custom Page
function CustomDesign() {
  return (
    <div className="pt-48 pb-32 container mx-auto px-4 text-center">
      <Helmet>
        <title>Custom Design | Azhagar Prints</title>
        <meta name="description" content="Collaborate with our design team for your unique custom t-shirt printing needs." />
      </Helmet>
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
            <h2 className="text-xl font-bold mb-8 tracking-tighter text-slate-900">AZHAGAR <span className="text-blue-600">PRINTS</span></h2>
            <p className="text-slate-500 text-sm max-w-sm mb-10 leading-relaxed">
              Premium custom apparel for visionaries and creators. We combine geometric precision with high-density printing to elevate your brand.
            </p>
            <div className="flex gap-4">
              <input type="email" placeholder="JOIN NEWSLETTER" className="bg-slate-50 border border-slate-200 px-6 py-4 rounded-xl flex-1 text-[10px] font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-blue-500 uppercase" />
              <button className="bg-slate-900 text-white p-4 rounded-xl hover:bg-blue-600 transition-all">
                <Send size={20} />
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-slate-400">Quick Links</h3>
            <ul className="space-y-4 text-xs font-bold text-slate-600">
              <li><Link to="/track" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Track Order</Link></li>
              <li><Link to="/shop" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Shop All</Link></li>
              <li><Link to="/custom" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Custom Design</Link></li>
              <li><Link to="/blog" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Design Journal</Link></li>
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
    <HelmetProvider>
      <ShopProvider>
        <Router>
          <div className="min-h-screen bg-white">
            <Helmet>
              <title>Azhagar Prints | Premium Custom T-Shirts & Apparel</title>
              <meta name="description" content="Shop the best custom t-shirts and apparel at Azhagar Prints. High-quality prints, precision designs, and fast delivery." />
            </Helmet>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/custom" element={<CustomDesign />} />
              <Route path="/track" element={<OrderTracker />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </ShopProvider>
    </HelmetProvider>
  );
}
