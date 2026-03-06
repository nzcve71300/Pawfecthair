import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  Eye, 
  LogOut,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Package,
  CheckCircle,
  Clock,
  Truck,
  MapPin,
  Phone,
  Mail,
  Settings,
  Image,
  TruckIcon,
  Save,
  RotateCcw
} from 'lucide-react';
import { formatPrice, type Order, getConfig, saveConfig, type ProductConfig, type Bundle, DEFAULT_CONFIG } from '../lib/supabase';

const ADMIN_EMAIL = 'zanderdewet8@gmail.com';

interface Stats {
  todayVisitors: number;
  totalVisitors: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function Admin() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats>({
    todayVisitors: 0,
    totalVisitors: 0,
    totalOrders: 0,
    totalRevenue: 0
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  
  // Product Config State
  const [config, setConfig] = useState<ProductConfig>(getConfig());
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    // Check if already logged in
    const auth = localStorage.getItem('adminAuth');
    if (auth === ADMIN_EMAIL) {
      setIsAuthenticated(true);
    }
    
    // Load orders
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders.reverse());
    
    // Load or initialize stats
    const savedStats = localStorage.getItem('adminStats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    } else {
      const initialStats = {
        todayVisitors: 1247,
        totalVisitors: 45231,
        totalOrders: savedOrders.length || 156,
        totalRevenue: savedOrders.reduce((sum: number, o: Order) => sum + o.total_amount, 0) || 87542
      };
      setStats(initialStats);
      localStorage.setItem('adminStats', JSON.stringify(initialStats));
    }
    
    // Listen for config updates
    const handleConfigUpdate = () => {
      setConfig(getConfig());
    };
    window.addEventListener('configUpdated', handleConfigUpdate);
    return () => window.removeEventListener('configUpdated', handleConfigUpdate);
  }, []);

  // Update stats periodically
  useEffect(() => {
    if (!isAuthenticated) return;
    
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        todayVisitors: prev.todayVisitors + Math.floor(Math.random() * 3),
        totalVisitors: prev.totalVisitors + Math.floor(Math.random() * 2)
      }));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL) {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', ADMIN_EMAIL);
      setError('');
    } else {
      setError('Unauthorized email address');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    navigate('/');
  };

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    const updatedOrders = orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updatedOrders);
    localStorage.setItem('orders', JSON.stringify(updatedOrders.reverse()));
  };

  // Config update handlers
  const updateBundle = (bundleId: string, field: keyof Bundle, value: string | number) => {
    const updatedConfig = {
      ...config,
      bundles: {
        ...config.bundles,
        [bundleId]: {
          ...config.bundles[bundleId],
          [field]: value
        }
      }
    };
    setConfig(updatedConfig);
  };

  const updateShipping = (field: keyof ProductConfig['shipping'], value: number) => {
    const updatedConfig = {
      ...config,
      shipping: {
        ...config.shipping,
        [field]: value
      }
    };
    setConfig(updatedConfig);
  };

  const updateProductInfo = (field: keyof ProductConfig, value: string) => {
    const updatedConfig = { ...config, [field]: value };
    setConfig(updatedConfig);
  };

  const updateImage = (field: keyof ProductConfig['images'], value: string) => {
    const updatedConfig = {
      ...config,
      images: {
        ...config.images,
        [field]: value
      }
    };
    setConfig(updatedConfig);
  };

  const handleSaveConfig = () => {
    saveConfig(config);
    setSaveMessage('Changes saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleResetConfig = () => {
    if (confirm('Are you sure you want to reset to defaults?')) {
      localStorage.removeItem('productConfig');
      setConfig(DEFAULT_CONFIG);
      setSaveMessage('Reset to defaults!');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.last_name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'processing': return <Package className="w-4 h-4 text-blue-600" />;
      case 'shipped': return <Truck className="w-4 h-4 text-purple-600" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'processing': return 'bg-blue-100 text-blue-700';
      case 'shipped': return 'bg-purple-100 text-purple-700';
      case 'delivered': return 'bg-green-100 text-green-700';
      default: return 'bg-yellow-100 text-yellow-700';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F6F3EE] flex items-center justify-center p-4">
        <div className="card max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-[#2B1E1A] flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[#2B1E1A]">Admin Login</h1>
            <p className="text-[#7A6B63] mt-2">PetGlove Pro Dashboard</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
                placeholder="admin@example.com"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-[#2B1E1A] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="••••••••"
                required
              />
            </div>
            
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            
            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>
          </form>
          
          <button
            onClick={() => navigate('/')}
            className="w-full text-center text-sm text-[#7A6B63] mt-4 hover:text-[#2B1E1A] transition-colors"
          >
            Back to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F3EE]">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-[#D95A45] flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white">PetGlove Pro</p>
              <p className="text-xs text-white/60">Admin Dashboard</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'dashboard' 
                  ? 'bg-[#D95A45] text-white' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'orders' 
                  ? 'bg-[#D95A45] text-white' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Orders</span>
              {orders.length > 0 && (
                <span className="ml-auto bg-white/20 px-2 py-0.5 rounded-full text-xs">
                  {orders.length}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'products' 
                  ? 'bg-[#D95A45] text-white' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Package className="w-5 h-5" />
              <span>Products</span>
            </button>
            
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === 'settings' 
                  ? 'bg-[#D95A45] text-white' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </nav>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <span className="font-bold text-white">Z</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Zander de Wet</p>
              <p className="text-xs text-white/60">{ADMIN_EMAIL}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main p-8">
        {activeTab === 'dashboard' && (
          <div>
            <h1 className="text-3xl font-bold text-[#2B1E1A] mb-8">Dashboard</h1>
            
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="stat-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+12% today</span>
                </div>
                <p className="text-sm text-[#7A6B63]">Today's Visitors</p>
                <p className="text-3xl font-bold text-[#2B1E1A]">{stats.todayVisitors.toLocaleString()}</p>
              </div>
              
              <div className="stat-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+5% this week</span>
                </div>
                <p className="text-sm text-[#7A6B63]">Total Visitors</p>
                <p className="text-3xl font-bold text-[#2B1E1A]">{stats.totalVisitors.toLocaleString()}</p>
              </div>
              
              <div className="stat-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+8% this month</span>
                </div>
                <p className="text-sm text-[#7A6B63]">Total Orders</p>
                <p className="text-3xl font-bold text-[#2B1E1A]">{stats.totalOrders.toLocaleString()}</p>
              </div>
              
              <div className="stat-card">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D95A45]/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-[#D95A45]" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+15% this month</span>
                </div>
                <p className="text-sm text-[#7A6B63]">Total Revenue</p>
                <p className="text-3xl font-bold text-[#2B1E1A]">{formatPrice(stats.totalRevenue)}</p>
              </div>
            </div>
            
            {/* Recent Orders */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#2B1E1A]">Recent Orders</h2>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-[#D95A45] font-medium hover:underline"
                >
                  View All
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E5E0D8]">
                      <th className="text-left py-3 text-sm font-medium text-[#7A6B63]">Order ID</th>
                      <th className="text-left py-3 text-sm font-medium text-[#7A6B63]">Customer</th>
                      <th className="text-left py-3 text-sm font-medium text-[#7A6B63]">Amount</th>
                      <th className="text-left py-3 text-sm font-medium text-[#7A6B63]">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id} className="border-b border-[#E5E0D8]/50">
                        <td className="py-3 text-sm font-medium">{order.id}</td>
                        <td className="py-3 text-sm">{order.first_name} {order.last_name}</td>
                        <td className="py-3 text-sm font-medium">{formatPrice(order.total_amount)}</td>
                        <td className="py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-[#7A6B63]">
                          No orders yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h1 className="text-3xl font-bold text-[#2B1E1A] mb-8">Orders</h1>
            
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A6B63]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search orders..."
                  className="form-input pl-10"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-[#7A6B63]" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="form-input py-2"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
            
            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div key={order.id} className="card overflow-hidden">
                  <button
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id || null)}
                    className="w-full p-6 flex items-center justify-between hover:bg-[#F9F7F4] transition-colors"
                  >
                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-sm text-[#7A6B63]">Order ID</p>
                        <p className="font-bold text-[#2B1E1A]">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[#7A6B63]">Customer</p>
                        <p className="font-medium text-[#2B1E1A]">{order.first_name} {order.last_name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[#7A6B63]">Amount</p>
                        <p className="font-bold text-[#2B1E1A]">{formatPrice(order.total_amount)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[#7A6B63]">Date</p>
                        <p className="font-medium text-[#2B1E1A]">
                          {order.created_at ? new Date(order.created_at).toLocaleDateString('en-ZA') : 'N/A'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      {expandedOrder === order.id ? (
                        <ChevronUp className="w-5 h-5 text-[#7A6B63]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#7A6B63]" />
                      )}
                    </div>
                  </button>
                  
                  {expandedOrder === order.id && (
                    <div className="px-6 pb-6 border-t border-[#E5E0D8]">
                      <div className="grid md:grid-cols-2 gap-6 pt-6">
                        {/* Customer Details */}
                        <div>
                          <h4 className="font-bold text-[#2B1E1A] mb-4">Customer Details</h4>
                          <div className="space-y-3">
                            <div className="flex items-center gap-3">
                              <Mail className="w-4 h-4 text-[#7A6B63]" />
                              <span className="text-sm">{order.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Phone className="w-4 h-4 text-[#7A6B63]" />
                              <span className="text-sm">{order.phone}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Shipping Address */}
                        <div>
                          <h4 className="font-bold text-[#2B1E1A] mb-4">Shipping Address</h4>
                          <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#7A6B63] mt-0.5" />
                            <div className="text-sm">
                              <p>{order.street}</p>
                              {order.apartment && <p>{order.apartment}</p>}
                              <p>{order.city}, {order.province}</p>
                              <p>{order.postal_code}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Order Items */}
                      <div className="mt-6">
                        <h4 className="font-bold text-[#2B1E1A] mb-4">Order Items</h4>
                        <div className="bg-[#F9F7F4] rounded-xl p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-[#2B1E1A]">
                                {order.bundle_type.charAt(0).toUpperCase() + order.bundle_type.slice(1)} Pack
                              </p>
                              <p className="text-sm text-[#7A6B63]">Qty: {order.quantity}</p>
                            </div>
                            <p className="font-bold text-[#2B1E1A]">
                              {formatPrice(order.total_amount - order.shipping_cost)}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E5E0D8]">
                            <span className="text-sm text-[#7A6B63]">Shipping</span>
                            <span className="text-sm">
                              {order.shipping_cost === 0 ? 'FREE' : formatPrice(order.shipping_cost)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#E5E0D8]">
                            <span className="font-bold text-[#2B1E1A]">Total</span>
                            <span className="font-bold text-[#2B1E1A]">{formatPrice(order.total_amount)}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Status Update */}
                      <div className="mt-6">
                        <h4 className="font-bold text-[#2B1E1A] mb-4">Update Status</h4>
                        <div className="flex flex-wrap gap-2">
                          {(['pending', 'processing', 'shipped', 'delivered'] as const).map((status) => (
                            <button
                              key={status}
                              onClick={() => updateOrderStatus(order.id || '', status)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                order.status === status
                                  ? getStatusColor(status)
                                  : 'bg-[#E5E0D8] text-[#7A6B63] hover:bg-[#D1C9C0]'
                              }`}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {filteredOrders.length === 0 && (
                <div className="card p-12 text-center">
                  <ShoppingBag className="w-16 h-16 text-[#E5E0D8] mx-auto mb-4" />
                  <p className="text-[#7A6B63]">No orders found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-[#2B1E1A]">Products & Bundles</h1>
              <div className="flex items-center gap-3">
                {saveMessage && (
                  <span className="text-green-600 font-medium">{saveMessage}</span>
                )}
                <button
                  onClick={handleSaveConfig}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
                <button
                  onClick={handleResetConfig}
                  className="btn-secondary"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            </div>
            
            {/* Product Info */}
            <div className="card p-6 mb-6">
              <h2 className="text-xl font-bold text-[#2B1E1A] mb-4 flex items-center gap-2">
                <Package className="w-5 h-5" />
                Product Information
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-2">Product Name</label>
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) => updateProductInfo('name', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-2">Tagline</label>
                  <input
                    type="text"
                    value={config.tagline}
                    onChange={(e) => updateProductInfo('tagline', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#7A6B63] mb-2">Description</label>
                  <textarea
                    value={config.description}
                    onChange={(e) => updateProductInfo('description', e.target.value)}
                    className="form-input"
                    rows={2}
                  />
                </div>
              </div>
            </div>
            
            {/* Bundles */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {Object.values(config.bundles).map((bundle) => (
                <div key={bundle.id} className="card p-6">
                  <h3 className="text-lg font-bold text-[#2B1E1A] mb-4 capitalize">{bundle.id} Bundle</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#7A6B63] mb-1">Name</label>
                      <input
                        type="text"
                        value={bundle.name}
                        onChange={(e) => updateBundle(bundle.id, 'name', e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#7A6B63] mb-1">Description</label>
                      <input
                        type="text"
                        value={bundle.description}
                        onChange={(e) => updateBundle(bundle.id, 'description', e.target.value)}
                        className="form-input"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-[#7A6B63] mb-1">Price (R)</label>
                        <input
                          type="number"
                          value={bundle.price}
                          onChange={(e) => updateBundle(bundle.id, 'price', parseInt(e.target.value) || 0)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#7A6B63] mb-1">Original (R)</label>
                        <input
                          type="number"
                          value={bundle.originalPrice}
                          onChange={(e) => updateBundle(bundle.id, 'originalPrice', parseInt(e.target.value) || 0)}
                          className="form-input"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-[#7A6B63] mb-1">Gloves</label>
                        <input
                          type="number"
                          value={bundle.gloves}
                          onChange={(e) => updateBundle(bundle.id, 'gloves', parseInt(e.target.value) || 0)}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#7A6B63] mb-1">Sheets</label>
                        <input
                          type="number"
                          value={bundle.sheets}
                          onChange={(e) => updateBundle(bundle.id, 'sheets', parseInt(e.target.value) || 0)}
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Shipping Settings */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-[#2B1E1A] mb-4 flex items-center gap-2">
                <TruckIcon className="w-5 h-5" />
                Shipping Settings
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">Standard Shipping (R)</label>
                  <input
                    type="number"
                    value={config.shipping.standard}
                    onChange={(e) => updateShipping('standard', parseInt(e.target.value) || 0)}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">Free Shipping Threshold (R)</label>
                  <input
                    type="number"
                    value={config.shipping.freeThreshold}
                    onChange={(e) => updateShipping('freeThreshold', parseInt(e.target.value) || 0)}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">Delivery Days</label>
                  <input
                    type="number"
                    value={config.shipping.deliveryDays}
                    onChange={(e) => updateShipping('deliveryDays', parseInt(e.target.value) || 0)}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold text-[#2B1E1A]">Settings</h1>
              <div className="flex items-center gap-3">
                {saveMessage && (
                  <span className="text-green-600 font-medium">{saveMessage}</span>
                )}
                <button
                  onClick={handleSaveConfig}
                  className="btn-primary"
                >
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </div>
            
            {/* Social Proof Settings */}
            <div className="card p-6 mb-6">
              <h2 className="text-xl font-bold text-[#2B1E1A] mb-4">Social Proof</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">TikTok Likes</label>
                  <input
                    type="text"
                    value={config.socialProof.tiktokLikes}
                    onChange={(e) => {
                      const updated = {
                        ...config,
                        socialProof: { ...config.socialProof, tiktokLikes: e.target.value }
                      };
                      setConfig(updated);
                    }}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">Trustpilot Rating</label>
                  <input
                    type="text"
                    value={config.socialProof.trustpilotRating}
                    onChange={(e) => {
                      const updated = {
                        ...config,
                        socialProof: { ...config.socialProof, trustpilotRating: e.target.value }
                      };
                      setConfig(updated);
                    }}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#7A6B63] mb-1">Review Count</label>
                  <input
                    type="text"
                    value={config.socialProof.reviewCount}
                    onChange={(e) => {
                      const updated = {
                        ...config,
                        socialProof: { ...config.socialProof, reviewCount: e.target.value }
                      };
                      setConfig(updated);
                    }}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
            
            {/* Image URLs */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-[#2B1E1A] mb-4 flex items-center gap-2">
                <Image className="w-5 h-5" />
                Image URLs
              </h2>
              <div className="space-y-4">
                {Object.entries(config.images).map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-[#7A6B63] mb-1 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <input
                      type="text"
                      value={value}
                      onChange={(e) => updateImage(key as keyof ProductConfig['images'], e.target.value)}
                      className="form-input"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}