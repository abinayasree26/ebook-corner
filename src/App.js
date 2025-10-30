import React, { useState, useMemo } from 'react';
import { Menu, Phone, Mail, Clock, Truck, RotateCcw, Package } from 'lucide-react';

const SAMPLE_BOOKS = [
  { 
    id: 'hp1', 
    title: "Harry Potter and the Sorcerer's Stone", 
    author: 'J.K. Rowling', 
    category: 'fantasy', 
    year: 1997, 
    description: 'A young wizard discovers his magical heritage at Hogwarts.', 
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=320&h=450&fit=crop',
    price_paise: 99900
  },
  { 
    id: 'lotr1', 
    title: 'The Fellowship of the Ring', 
    author: 'J.R.R. Tolkien', 
    category: 'fantasy', 
    year: 1954, 
    description: 'A hobbit embarks on an epic quest to destroy the One Ring.', 
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=450&fit=crop',
    price_paise: 119900
  },
  { 
    id: 'guide1', 
    title: 'Coding Guide', 
    author: 'A. Dev', 
    category: 'guide', 
    year: 2023, 
    description: 'Master programming fundamentals with practical examples.', 
    cover: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=320&h=450&fit=crop',
    price_paise: 199900
  },
  { 
    id: 'bio1', 
    title: "A Scientist's Journey", 
    author: 'Dr. R. Kumar', 
    category: 'biography', 
    year: 2020, 
    description: 'Memoir of a life dedicated to scientific discovery.', 
    cover: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=320&h=450&fit=crop',
    price_paise: 129900
  },
  { 
    id: 'scifi1', 
    title: 'Space Voyage', 
    author: 'L. Stanton', 
    category: 'science-fi', 
    year: 2024, 
    description: 'A mission to a distant exoplanet reveals unexpected discoveries.', 
    cover: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=320&h=450&fit=crop',
    price_paise: 169900
  },
  { 
    id: 'rom1', 
    title: 'Letters in the Rain', 
    author: 'M. Harlow', 
    category: 'romance', 
    year: 2022, 
    description: 'Two strangers find love through letters in a coffee shop.', 
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=320&h=450&fit=crop',
    price_paise: 99900
  }
];

const BOOK_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'fantasy', label: 'Fantasy' },
  { key: 'guide', label: 'Guide' },
  { key: 'biography', label: 'Biography' },
  { key: 'science-fi', label: 'Science-Fiction' },
  { key: 'romance', label: 'Romance' }
];

export default function App() {
  const [books] = useState(SAMPLE_BOOKS);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [activeTab, setActiveTab] = useState('browse');
  const [activeNavSection, setActiveNavSection] = useState(null);
  const [user, setUser] = useState(null);
  const [mockUsers, setMockUsers] = useState({});
  const [liked, setLiked] = useState({});
  const [cart, setCart] = useState([]);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [formEmail, setFormEmail] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formName, setFormName] = useState('');

  const contactEmail = 'abinayasree2005@gmail.com';
  const contactPhone = '+91 9384389288';

  const signUp = async (email, password, displayName) => {
    if (mockUsers[email]) throw new Error('User already exists');
    const uid = 'mock-' + Date.now();
    const newUsers = { ...mockUsers, [email]: { uid, email, displayName: displayName || '', password }};
    setMockUsers(newUsers);
    const userObj = { uid, email, displayName: displayName || '' };
    setUser(userObj);
    return userObj;
  };

  const signIn = async (email, password) => {
    if (!mockUsers[email] || mockUsers[email].password !== password) {
      throw new Error('Invalid credentials');
    }
    const u = mockUsers[email];
    const userObj = { uid: u.uid, email: u.email, displayName: u.displayName || '' };
    setUser(userObj);
    return userObj;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setLiked({});
  };

  const addToCart = (book, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === book.id);
      if (found) {
        return prev.map((p) => (p.id === book.id ? { ...p, qty: p.qty + qty } : p));
      }
      return [...prev, { id: book.id, title: book.title, price_paise: book.price_paise, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const likedBooks = useMemo(() => {
    return books.filter(book => liked[book.id]);
  }, [books, liked]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = books.filter((b) => (category === 'all' ? true : b.category === category));
    if (q) {
      arr = arr.filter((b) => (b.title + ' ' + b.author + ' ' + b.description).toLowerCase().includes(q));
    }
    if (sortBy === 'year-desc') arr = arr.slice().sort((a, b) => b.year - a.year);
    if (sortBy === 'year-asc') arr = arr.slice().sort((a, b) => a.year - b.year);
    if (sortBy === 'price-low') arr = arr.slice().sort((a, b) => a.price_paise - b.price_paise);
    if (sortBy === 'price-high') arr = arr.slice().sort((a, b) => b.price_paise - a.price_paise);
    return arr;
  }, [books, query, category, sortBy]);

  const formatPrice = (paise) => `₹${(paise / 100).toFixed(2)}`;
  const currentBooks = activeTab === 'browse' ? filtered : likedBooks;
  const subtotal = cart.reduce((s, i) => s + i.price_paise * i.qty, 0);
  const tax = Math.round(subtotal * 0.18);
  const shipping = subtotal > 50000 ? 0 : 4900;
  const total = subtotal + tax + shipping;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    try {
      if (authMode === 'signup') {
        await signUp(formEmail, formPassword, formName);
      } else {
        await signIn(formEmail, formPassword);
      }
      setShowAuth(false);
      setFormEmail('');
      setFormPassword('');
      setFormName('');
    } catch (error) {
      alert(error.message);
    }
  };

  const getNavContent = (section) => {
    switch(section) {
      case 'help':
        return (
          <div className="p-6 max-w-md">
            <h3 className="text-lg font-bold mb-3">Help & Support</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold mb-2">Contact Support</h4>
                <div className="text-sm space-y-1">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>{contactEmail}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{contactPhone}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">FAQ</h4>
                <ul className="text-sm space-y-1">
                  <li>• How to download e-books?</li>
                  <li>• Payment issues</li>
                  <li>• Account help</li>
                </ul>
              </div>
            </div>
          </div>
        );
      case 'shipping':
        return (
          <div className="p-6 max-w-md">
            <h3 className="text-lg font-bold mb-3">Free Shipping Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-green-600">
                <Truck className="w-5 h-5" />
                <span className="font-semibold">Digital Delivery</span>
              </div>
              <p className="text-sm">All e-books are delivered instantly via email after payment. No physical shipping required!</p>
              <ul className="text-sm space-y-1">
                <li>• Instant access after payment</li>
                <li>• Multiple formats available</li>
                <li>• Lifetime access guaranteed</li>
              </ul>
            </div>
          </div>
        );
      case 'returns':
        return (
          <div className="p-6 max-w-md">
            <h3 className="text-lg font-bold mb-3">Easy Returns</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-600">
                <RotateCcw className="w-5 h-5" />
                <span className="font-semibold">7-Day Return Policy</span>
              </div>
              <p className="text-sm">Not satisfied? Get full refund within 7 days.</p>
              <div className="text-sm">
                <div>Contact: {contactEmail}</div>
                <div>Phone: {contactPhone}</div>
              </div>
            </div>
          </div>
        );
      case 'track':
        return (
          <div className="p-6 max-w-md">
            <h3 className="text-lg font-bold mb-3">Track Orders</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-purple-600">
                <Package className="w-5 h-5" />
                <span className="font-semibold">Instant Delivery</span>
              </div>
              <p className="text-sm">Digital products are delivered immediately!</p>
              <div className="text-sm">
                <div>Need help? {contactEmail}</div>
                <div>Call: {contactPhone}</div>
              </div>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="p-6 max-w-md">
            <h3 className="text-lg font-bold mb-3">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-gray-600">{contactEmail}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-sm text-gray-600">{contactPhone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-orange-600" />
                <div>
                  <div className="font-medium">Hours</div>
                  <div className="text-sm text-gray-600">24/7 Support</div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800">
      {/* Top Navigation Bar */}
      <div className="bg-gray-800 text-white py-2 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveNavSection(activeNavSection === 'help' ? null : 'help')}
              className="hover:text-yellow-400 transition-colors relative"
            >
              Help & Support
              {activeNavSection === 'help' && (
                <div className="absolute top-full left-0 mt-2 bg-white text-black rounded-lg shadow-xl z-50">
                  {getNavContent('help')}
                </div>
              )}
            </button>
            <button 
              onClick={() => setActiveNavSection(activeNavSection === 'shipping' ? null : 'shipping')}
              className="hover:text-yellow-400 transition-colors relative"
            >
              Free Shipping Info
              {activeNavSection === 'shipping' && (
                <div className="absolute top-full left-0 mt-2 bg-white text-black rounded-lg shadow-xl z-50">
                  {getNavContent('shipping')}
                </div>
              )}
            </button>
            <button 
              onClick={() => setActiveNavSection(activeNavSection === 'returns' ? null : 'returns')}
              className="hover:text-yellow-400 transition-colors relative"
            >
              Easy Returns
              {activeNavSection === 'returns' && (
                <div className="absolute top-full left-0 mt-2 bg-white text-black rounded-lg shadow-xl z-50">
                  {getNavContent('returns')}
                </div>
              )}
            </button>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveNavSection(activeNavSection === 'track' ? null : 'track')}
              className="hover:text-yellow-400 transition-colors relative"
            >
              Track Your Order
              {activeNavSection === 'track' && (
                <div className="absolute top-full right-0 mt-2 bg-white text-black rounded-lg shadow-xl z-50">
                  {getNavContent('track')}
                </div>
              )}
            </button>
            <button 
              onClick={() => setActiveNavSection(activeNavSection === 'contact' ? null : 'contact')}
              className="hover:text-yellow-400 transition-colors relative"
            >
              Contact Us
              {activeNavSection === 'contact' && (
                <div className="absolute top-full right-0 mt-2 bg-white text-black rounded-lg shadow-xl z-50">
                  {getNavContent('contact')}
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-lg">
                <div className="text-white text-2xl font-bold">📚</div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  BookHaven
                </h1>
                <p className="text-sm text-gray-600">Your Ultimate E-Book Destination</p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for books, authors, ISBN, publishers..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-1 rounded hover:bg-orange-600">
                  🔍
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                <div className="text-red-600 font-semibold">{Object.values(liked).filter(Boolean).length}</div>
                <div>Wishlist</div>
              </div>
              {!user ? (
                <>
                  <button 
                    onClick={() => { setShowAuth(true); setAuthMode('signin'); }}
                    className="text-sm hover:text-purple-600"
                  >
                    🔐 Login
                  </button>
                  <button 
                    onClick={() => { setShowAuth(true); setAuthMode('signup'); }}
                    className="text-sm hover:text-purple-600"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-sm">{user.displayName || user.email}</span>
                  <button onClick={logout} className="text-sm text-red-600 hover:text-red-800">Logout</button>
                </div>
              )}
              <div className="text-sm text-gray-600">
                <div className="text-red-600 font-semibold">{cart.reduce((s, i) => s + i.qty, 0)}</div>
                <div>Cart</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu */}
      <nav className="bg-gray-100 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-8 py-3">
            <button className="flex items-center gap-2 text-sm font-medium hover:text-purple-600">
              <Menu className="w-4 h-4" />
              All Books
            </button>
            <button className="text-sm hover:text-purple-600">Bestsellers</button>
            <button className="text-sm hover:text-purple-600">New Releases</button>
            <button className="text-sm hover:text-purple-600">Fiction</button>
            <button className="text-sm hover:text-purple-600">Non-Fiction</button>
            <button className="text-sm hover:text-purple-600">Textbooks</button>
            <button className="text-sm hover:text-purple-600">Children's Books</button>
            <button className="text-sm hover:text-purple-600 text-red-600 font-semibold">Today's Deals</button>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-blue-800 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4">Mega Book Sale</h2>
          <p className="text-xl mb-8">Up to 70% off on bestsellers and new releases</p>
          <button className="bg-white text-purple-700 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </div>

      <main className="max-w-6xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6 -mt-8 relative z-10">
        <section className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
          {/* Tab Navigation */}
          <div className="flex gap-4 mb-6 border-b">
            <button 
              onClick={() => setActiveTab('browse')}
              className={`px-4 py-2 font-medium transition-colors ${activeTab === 'browse' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Browse Books
            </button>
            <button 
              onClick={() => setActiveTab('liked')}
              className={`px-4 py-2 font-medium transition-colors ${activeTab === 'liked' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Liked Books ({Object.values(liked).filter(Boolean).length})
            </button>
          </div>

          {/* Search and filters */}
          {activeTab === 'browse' && (
            <div className="flex flex-col md:flex-row md:items-center md:gap-4 mb-4">
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)} 
                className="p-2 border rounded-md focus:border-purple-500"
              >
                {BOOK_CATEGORIES.map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="p-2 border rounded-md focus:border-purple-500"
              >
                <option value="relevance">Relevance</option>
                <option value="year-desc">Newest First</option>
                <option value="year-asc">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          )}

          {/* Books Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {currentBooks.length === 0 ? (
              <div className="col-span-full text-center py-8 text-gray-500">
                {activeTab === 'liked' ? 'No liked books yet. Start exploring!' : 'No books found.'}
              </div>
            ) : (
              currentBooks.map((b) => (
                <article key={b.id} className="bg-white rounded-lg shadow-md overflow-hidden border hover:shadow-lg transition-shadow">
                  <img src={b.cover} alt={b.title} className="w-full h-48 object-cover" />
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1">{b.title}</h3>
                    <p className="text-xs text-gray-500 mb-2">{b.author} • {b.year}</p>
                    <p className="text-xs text-gray-600 mb-3">{b.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-green-600">{formatPrice(b.price_paise)}</div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => setLiked((prev) => ({ ...prev, [b.id]: !prev[b.id] }))} 
                          className={`px-2 py-1 text-xs border rounded transition-colors ${liked[b.id] ? 'text-red-500 border-red-500 bg-red-50' : 'text-gray-500 hover:text-red-400'}`}
                        >
                          {liked[b.id] ? '❤️' : '🤍'}
                        </button>
                        <button 
                          onClick={() => addToCart(b)} 
                          className="px-2 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <aside className="bg-white rounded-lg shadow-lg p-4">
          <h3 className="font-semibold mb-3 text-lg">Shopping Cart</h3>
          {cart.length === 0 ? (
            <div className="text-sm text-gray-500 text-center py-4">Your cart is empty</div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="border-b pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="text-sm font-medium">{item.title}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                        Qty: 
                        <input 
                          type="number" 
                          min={1} 
                          value={item.qty} 
                          onChange={(e) => updateQty(item.id, Math.max(1, Number(e.target.value)))} 
                          className="w-12 p-1 border rounded-md text-xs" 
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-600">{formatPrice(item.price_paise * item.qty)}</div>
                      <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-500 hover:text-red-700">Remove</button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>GST (18%):</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping:</span>
                  <span>{subtotal > 50000 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total:</span>
                  <span className="text-green-600">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button 
                  onClick={() => {
                    if (!user) {
                      alert('Please sign in to checkout');
                      return;
                    }
                    alert('Proceeding to checkout...');
                  }}
                  className="flex-1 px-4 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium"
                >
                  Checkout
                </button>
                <button 
                  onClick={() => setCart([])} 
                  className="px-3 py-3 border rounded-md hover:bg-gray-50"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
        </aside>
      </main>

      {/* Authentication Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">
              {authMode === 'signup' ? 'Create Account' : 'Sign In'}
            </h3>
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full p-3 border rounded-md"
                  required
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                className="w-full p-3 border rounded-md"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={formPassword}
                onChange={(e) => setFormPassword(e.target.value)}
                className="w-full p-3 border rounded-md"
                required
              />
              <button
                type="submit"
                className="w-full py-3 bg-purple-600 text-white rounded-md hover:bg-purple-700 font-medium"
              >
                {authMode === 'signup' ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div className="mt-4 text-center text-sm">
              {authMode === 'signup' ? (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => setAuthMode('signin')}
                    className="text-purple-600 hover:underline"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{' '}
                  <button
                    onClick={() => setAuthMode('signup')}
                    className="text-purple-600 hover:underline"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>

            <button
              onClick={() => setShowAuth(false)}
              className="mt-4 w-full py-2 text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Click outside to close nav sections */}
      {activeNavSection && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setActiveNavSection(null)}
        />
      )}
    </div>
  );
}