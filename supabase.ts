// Editable Product Configuration
// Changes here will update throughout the entire website

export interface Bundle {
  id: 'starter' | 'duo' | 'family';
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  sheets: number;
  gloves: number;
}

export interface ProductConfig {
  name: string;
  tagline: string;
  description: string;
  images: {
    hero: string;
    product3Pack: string;
    productCoverage: string;
    productBeforeAfter: string;
    productDualBristles: string;
    productElectrostatic: string;
    productUses: string;
  };
  bundles: Record<string, Bundle>;
  shipping: {
    standard: number;
    freeThreshold: number;
    deliveryDays: number;
  };
  socialProof: {
    tiktokLikes: string;
    trustpilotRating: string;
    reviewCount: string;
  };
}

// DEFAULT CONFIGURATION - Edit these values to update the entire website
export const DEFAULT_CONFIG: ProductConfig = {
  name: 'PetGlove Pro',
  tagline: 'Groom. Collect. Dispose.',
  description: 'The gentle grooming glove that turns shedding into a quick, calm routine. Perfect for cats and dogs.',
  
  images: {
    hero: '/images/product-3pack.jpg',
    product3Pack: '/images/product-3pack.jpg',
    productCoverage: '/images/product-coverage.jpg',
    productBeforeAfter: '/images/product-before-after.jpg',
    productDualBristles: '/images/product-dual-bristles.jpg',
    productElectrostatic: '/images/product-electrostatic.jpg',
    productUses: '/images/product-uses.jpg',
  },
  
  bundles: {
    starter: {
      id: 'starter',
      name: 'Starter Pack',
      description: '1 glove + 20 sheets',
      price: 299,
      originalPrice: 399,
      sheets: 20,
      gloves: 1
    },
    duo: {
      id: 'duo',
      name: 'Duo Pack',
      description: '2 gloves + 50 sheets',
      price: 499,
      originalPrice: 699,
      sheets: 50,
      gloves: 2
    },
    family: {
      id: 'family',
      name: 'Family Pack',
      description: '3 gloves + 90 sheets',
      price: 699,
      originalPrice: 999,
      sheets: 90,
      gloves: 3
    }
  },
  
  shipping: {
    standard: 59,
    freeThreshold: 450,
    deliveryDays: 10
  },
  
  socialProof: {
    tiktokLikes: '10,000+',
    trustpilotRating: '4.8',
    reviewCount: '2,000+'
  }
};

// Get config from localStorage or use default
export function getConfig(): ProductConfig {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('productConfig');
    if (saved) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    }
  }
  return DEFAULT_CONFIG;
}

// Save config to localStorage
export function saveConfig(config: Partial<ProductConfig>): void {
  if (typeof window !== 'undefined') {
    const current = getConfig();
    const updated = { ...current, ...config };
    localStorage.setItem('productConfig', JSON.stringify(updated));
    // Dispatch event to notify all components
    window.dispatchEvent(new Event('configUpdated'));
  }
}

// Export current config
export const CONFIG = getConfig();

// South African provinces
export const SA_PROVINCES = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'Northern Cape',
  'North West',
  'Western Cape'
] as const;

// Bundle pricing (legacy - use CONFIG.bundles instead)
export const BUNDLES = CONFIG.bundles;

// Shipping calculation
export function calculateShipping(cartTotal: number): number {
  const config = getConfig();
  return cartTotal >= config.shipping.freeThreshold ? 0 : config.shipping.standard;
}

// Price formatter
export function formatPrice(price: number): string {
  return `R${price.toLocaleString('en-ZA')}`;
}

// Calculate delivery date
export function calculateDeliveryDate(): string {
  const config = getConfig();
  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + config.shipping.deliveryDays);
  
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  };
  return deliveryDate.toLocaleDateString('en-ZA', options);
}

// Types
export interface Order {
  id?: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  street: string;
  apartment?: string;
  city: string;
  province: string;
  postal_code: string;
  bundle_type: 'starter' | 'duo' | 'family';
  quantity: number;
  total_amount: number;
  shipping_cost: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  created_at?: string;
}

export interface SiteStats {
  id?: string;
  today_visitors: number;
  total_visitors: number;
  total_orders: number;
  total_revenue: number;
  updated_at?: string;
}