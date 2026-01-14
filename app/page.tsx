import './globals.css';
import { getTimestamp } from '@/lib/demo-data';
import ProductGrid from '@/components/product-grid';              // 2 seconds
import Recommendations from '@/components/recommendations';       // 3 seconds
import Orders from '@/components/orders';                         // 2 seconds

// Force dynamic rendering - nothing is cached
export const dynamic = 'force-dynamic';

export default function TraditionalApp() {
  const timestamp = getTimestamp();

  return (
    <>
      <div className="container" style={{ padding: '2rem 1rem' }}>
        {/* Header Banner */}
        <div style={{ 
          marginBottom: '2rem', 
          padding: '1.5rem', 
          background: '#7f1d1d', 
          borderRadius: '12px', 
          border: '2px solid #dc2626' 
        }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            Ecommerce App
          </h1>
          <p style={{ fontSize: '1rem', color: '#fca5a5', marginBottom: '0.5rem' }}>
            This app loads ALL data before rendering anything. Watch the timer in the top-right!
          </p>
          <p style={{ fontSize: '0.875rem', color: '#999', fontFamily: 'monospace' }}>
            Rendered at: {timestamp}
          </p>
        </div>

        {/* Products Section */}
        <ProductGrid />

        {/* Recommendations Section */}
        <Recommendations userId="user-123" />

        {/* Recent Orders Section */}
        <Orders userId="user-123" />

        {/* Footer Message */}
        <div style={{ 
          padding: '2rem', 
          background: '#1a1a1a', 
          borderRadius: '12px', 
          border: '1px solid #2a2a2a', 
          textAlign: 'center' 
        }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#dc2626' }}>
            ⚠️ Problem: Poor User Experience
          </h3>
          <p style={{ color: '#888', maxWidth: '600px', margin: '0 auto' }}>
            The user saw a blank screen for several seconds. All sections loaded together, 
            even though the product catalog could have been cached and shown immediately.
          </p>
        </div>
      </div>
    </>
  );
}
