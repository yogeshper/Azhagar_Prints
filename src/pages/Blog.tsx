import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Send, X, Calendar, User, ArrowRight, LogIn, LogOut } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { auth, db, signInWithGoogle, logout, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, onSnapshot, addDoc, query, orderBy, serverTimestamp, Timestamp } from 'firebase/firestore';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  authorId: string;
  date: string;
  image: string;
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });

    const q = query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc'));
    const unsubscribePosts = onSnapshot(q, (snapshot) => {
      const fetchedPosts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as BlogPost[];
      setPosts(fetchedPosts);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'blogPosts');
    });

    return () => {
      unsubscribeAuth();
      unsubscribePosts();
    };
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const postData = {
        title: newPost.title,
        content: newPost.content,
        excerpt: newPost.content.substring(0, 120) + '...',
        author: user.displayName || 'Anonymous',
        authorId: user.uid,
        date: new Date().toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' }),
        createdAt: serverTimestamp(),
        image: `https://images.unsplash.com/photo-${['1523381210434-271e8be1f52b', '1558191053-8edcb01e1da3', '1493421419110-74f4e85ba127'][Math.floor(Math.random() * 3)]}?auto=format&fit=crop&q=80&w=800`
      };

      await addDoc(collection(db, 'blogPosts'), postData);
      setNewPost({ title: '', content: '' });
      setIsAdding(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'blogPosts');
    }
  };

  const handleAuth = async () => {
    if (user) {
      await logout();
    } else {
      await signInWithGoogle();
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <Helmet>
        <title>Design Journal | Azhagar Prints Insights</title>
        <meta name="description" content="Explore insights, trends, and processes behind premium custom apparel printing with Azhagar Prints." />
      </Helmet>
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="uppercase text-[10px] tracking-[0.4em] font-bold text-blue-600 mb-2 block">Insights & Process</span>
            <div className="flex items-center gap-4">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 uppercase">Design Journal</h1>
              {user && (
                <button 
                  onClick={handleAuth}
                  className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest flex items-center gap-1"
                >
                  <LogOut size={12} /> Sign Out
                </button>
              )}
            </div>
          </div>
          <div className="flex gap-4">
            {!user ? (
               <button 
               onClick={handleAuth}
               className="bg-white border border-slate-200 text-slate-900 px-8 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm"
             >
               <LogIn size={16} /> Author Login
             </button>
            ) : (
              <button 
                onClick={() => setIsAdding(true)}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-blue-600 transition-all shadow-xl shadow-slate-200"
              >
                <Plus size={16} /> Create Post
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Loading Journal...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.length === 0 && (
              <div className="col-span-2 text-center py-24 bg-white rounded-[40px] border border-slate-100">
                <p className="text-slate-400 font-medium">No journal entries yet. Be the first to share a story.</p>
              </div>
            )}
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer bg-white rounded-[32px] p-4 border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-[16/10] bg-slate-100 rounded-[24px] overflow-hidden mb-8 border border-slate-50">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000" />
                </div>
                <div className="px-4 pb-4">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <div className="flex items-center gap-1.5 border-r pr-4 border-slate-100">
                      <Calendar size={12} className="text-blue-600" /> {post.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User size={12} className="text-blue-600" /> By {post.author}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b-2 border-slate-900 w-fit pb-1 group-hover:border-blue-600 group-hover:text-blue-600 transition-all">
                    Read Journal Entry <ArrowRight size={12} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <AnimatePresence>
          {isAdding && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl p-10 relative"
              >
                <button 
                  onClick={() => setIsAdding(false)}
                  className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 p-2"
                >
                  <X size={24} />
                </button>
                <h2 className="text-2xl font-bold mb-8 uppercase tracking-widest">Publish New Entry</h2>
                
                <form onSubmit={handlePublish} className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Journal Title</label>
                    <input 
                      required
                      value={newPost.title}
                      onChange={e => setNewPost({...newPost, title: e.target.value})}
                      placeholder="e.g. The Future of Sustainable Fabrics"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Author Name</label>
                    <input 
                      required
                      value={newPost.author}
                      onChange={e => setNewPost({...newPost, author: e.target.value})}
                      placeholder="Your Name"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Journal Content</label>
                    <textarea 
                      required
                      value={newPost.content}
                      onChange={e => setNewPost({...newPost, content: e.target.value})}
                      rows={6}
                      placeholder="Tell your story..."
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all flex items-center justify-center gap-3 shadow-xl"
                  >
                    Publish to Journal <Send size={16} />
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
