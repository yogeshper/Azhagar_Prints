import { motion } from 'motion/react';
import { ArrowRight, Star, ShoppingBag, Package, Truck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useShop } from '../context/ShopContext';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  const { addToCart } = useShop();

  return (
    <div className="pt-16 bg-slate-50 min-h-screen">
      <Helmet>
        <title>Home | Azhagar Prints - High-Density Custom T-Shirts</title>
        <meta name="description" content="Azhagar Prints offers premium custom t-shirts and apparel with geometric precision. Summer '24 drop available now." />
      </Helmet>
      {/* Hero Section */}
      <section className="p-6">
        <div className="relative rounded-2xl bg-slate-900 overflow-hidden min-h-[500px] flex items-center justify-between p-8 md:p-12 text-white">
          <div className="z-10 max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="uppercase text-[10px] tracking-[0.2em] font-bold text-blue-400 mb-4 block">New Drop: Summer '24</span>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
                Premium Custom Graphics
              </h1>
              <p className="text-slate-400 text-sm md:text-base mb-8 max-w-sm leading-relaxed">
                Ethically sourced, high-density cotton shirts designed for longevity, comfort, and bold expression.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/shop"
                  className="bg-white text-slate-900 px-8 py-3 rounded-lg font-bold text-sm shadow-xl hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"
                >
                  Shop Featured
                </Link>
                <Link
                  to="/custom"
                  className="border border-slate-700 text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-white/10 transition-all"
                >
                  Create Custom
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="absolute right-[-5%] bottom-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
          
          <div className="hidden lg:flex z-10 bg-slate-800 w-64 h-80 rounded-2xl border border-slate-700 shadow-2xl items-center justify-center relative rotate-3 overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600" 
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent flex items-end p-6">
              <div className="text-center w-full">
                <div className="w-12 h-12 bg-white rounded-full mx-auto mb-3 flex items-center justify-center">
                  <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                    <Star size={14} fill="currentColor" />
                  </div>
                </div>
                <div className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Premium Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold tracking-tight">FEATURED DROPS</h2>
            <Link to="/shop" className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline uppercase tracking-wider">
              Explore All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {PRODUCTS.slice(0, 6).map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-4 border border-slate-100 flex flex-col shadow-sm group hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/5] bg-slate-100 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                   <img 
                      src={product.image} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                   />
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm font-bold text-slate-900">{product.name}</h3>
                  </div>
                  <p className="text-[10px] text-slate-500 mb-4 uppercase tracking-widest">{product.category}</p>
                  <div className="mt-auto flex justify-between items-center">
                    <span className="font-bold text-sm">₹{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="p-2.5 bg-slate-50 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <ShoppingBag size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          {/* Notifications */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex-shrink-0">
            <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-md flex items-center justify-center text-blue-600">
                <Star size={12} fill="currentColor" />
              </div>
              Stay Updated
            </h3>
            <p className="text-[11px] text-slate-500 mb-6 leading-relaxed">
              Enable push notifications for exclusive early access to drops and members-only discounts.
            </p>
            <button className="w-full bg-blue-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.1em] hover:bg-blue-700 transition-colors">
              Enable Notifications
            </button>
          </div>

          {/* Tracking */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-sm mb-6 uppercase tracking-wider text-slate-400">Order Tracking</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded bg-slate-100 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-slate-600 uppercase">
                  AP
                </div>
                <div className="flex-grow">
                  <p className="text-xs font-bold">Order #82910</p>
                  <p className="text-[10px] text-slate-400">Departed Facility - Hub Mumbai</p>
                </div>
              </div>
              <div className="relative pl-5 border-l border-blue-500 ml-5 py-1">
                <div className="absolute -left-[3px] top-0 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                <p className="text-[11px] font-semibold text-slate-700">Expected Delivery: Friday, 14 June</p>
              </div>
              <Link to="/track" className="block text-center text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-widest mt-2">
                Track Detailed Order
              </Link>
            </div>
          </div>

          {/* Social Proof */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex-grow">
            <h3 className="font-bold text-sm mb-6 uppercase tracking-wider text-slate-400">Customer Testimonial</h3>
            <div className="bg-slate-50 p-5 rounded-2xl">
              <div className="flex text-yellow-500 gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
              </div>
              <p className="text-[12px] italic text-slate-600 mb-4 leading-relaxed tracking-tight">
                "Print quality is insane. Even after several washes, the colors are vivid. Best custom shop I've found."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                <p className="text-[10px] font-bold text-slate-900">— Arjun M.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Reviews Section */}
      <section className="px-6 py-12">
        <div className="text-center mb-12">
          <span className="uppercase text-[10px] tracking-[0.4em] font-bold text-blue-600 mb-2 block">Voices of Visionaries</span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">Geometric Feedback</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Arjun R.', role: 'Creative Director', content: 'The print density is unlike anything I—ve seen in India. Pure precision.' },
            { name: 'Sita M.', role: 'Apparel Enthusiast', content: 'The architectural balance of their designs makes every piece feel like a wearable statement.' },
            { name: 'Vikram S.', role: 'Founder, TechStudio', content: 'Azhagar Prints delivers on their promise of quality. The fabric holds its shape perfectly.' }
          ].map((review, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm"
            >
              <div className="flex gap-1 mb-6 text-blue-600">
                {[...Array(5)].map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 mb-8 italic text-sm leading-relaxed tracking-tight">"{review.content}"</p>
              <div>
                <p className="font-bold text-slate-900 text-sm">{review.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="px-6 pb-12">
        <div className="bg-white rounded-2xl p-8 border border-slate-100 flex flex-wrap justify-between items-center gap-8 shadow-sm">
          <div className="flex items-center gap-3">
            <Package size={20} className="text-blue-600" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest">Premium Packing</p>
              <p className="text-[10px] text-slate-400">Eco-conscious materials</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-l pl-8 border-slate-100">
            <Truck size={20} className="text-blue-600" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest">Global Express</p>
              <p className="text-[10px] text-slate-400">Tracked shipping</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-l pl-8 border-slate-100">
            <ShieldCheck size={20} className="text-blue-600" />
            <div>
              <p className="text-xs font-bold uppercase tracking-widest">Secure Checkout</p>
              <p className="text-[10px] text-slate-400">AES-256 Encryption</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
