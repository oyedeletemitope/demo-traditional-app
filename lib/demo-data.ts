// Simulated product data with delays
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'shipped' | 'delivered';
  items: number;
}

export interface Recommendation {
  id: number;
  name: string;
  reason: string;
  price: number;
}

// Simulate network delay
export async function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Fetch products with simulated delay (~2 seconds)
export async function fetchProducts(): Promise<Product[]> {
  await delay(2000);
  
  return [
    { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'Electronics', image: '🎧', stock: 45 },
    { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: '⌚', stock: 23 },
    { id: 3, name: 'Laptop Stand', price: 49.99, category: 'Accessories', image: '💻', stock: 67 },
    { id: 4, name: 'Mechanical Keyboard', price: 129.99, category: 'Electronics', image: '⌨️', stock: 34 },
    { id: 5, name: 'USB-C Hub', price: 39.99, category: 'Accessories', image: '🔌', stock: 89 },
    { id: 6, name: 'Desk Lamp', price: 34.99, category: 'Office', image: '💡', stock: 56 },
    { id: 7, name: 'Ergonomic Mouse', price: 59.99, category: 'Electronics', image: '🖱️', stock: 41 },
    { id: 8, name: 'Monitor Riser', price: 44.99, category: 'Office', image: '📺', stock: 28 },
  ];
}

// Fetch user-specific recommendations with simulated delay (~3 seconds)
export async function fetchRecommendations(userId?: string): Promise<Recommendation[]> {
  await delay(3000);
  
  const baseRecommendations = [
    { id: 101, name: 'Premium Cable Set', reason: 'Based on your recent purchases', price: 24.99 },
    { id: 102, name: 'Webcam HD Pro', reason: 'Customers like you also bought', price: 89.99 },
    { id: 103, name: 'Noise Cancelling Earbuds', reason: 'Trending in Electronics', price: 149.99 },
  ];
  
  return userId ? baseRecommendations : baseRecommendations.slice(0, 2);
}

// Fetch user-specific orders with simulated delay (~2 seconds)
export async function fetchRecentOrders(userId?: string): Promise<Order[]> {
  await delay(2000);
  
  if (!userId) {
    return [];
  }
  
  return [
    { id: 'ORD-1001', date: '2025-12-28', total: 249.97, status: 'delivered', items: 3 },
    { id: 'ORD-1002', date: '2025-12-25', total: 129.99, status: 'delivered', items: 1 },
    { id: 'ORD-1003', date: '2025-12-20', total: 84.98, status: 'shipped', items: 2 },
  ];
}

// Get current timestamp
export function getTimestamp(): string {
  return new Date().toISOString();
}
