import { fetchRecentOrders } from '@/lib/demo-data';

export default async function Orders({ userId }: { userId: string }) {
  const orders = await fetchRecentOrders(userId);

  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        Recent Orders
      </h2>
      <div className="grid grid-2">
        {orders.map(order => (
          <div key={order.id} className="card fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: '600' }}>{order.id}</span>
              <span style={{
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                background: order.status === 'delivered' ? '#065f46' : '#7c2d12',
                color: order.status === 'delivered' ? '#86efac' : '#fed7aa'
              }}>
                {order.status}
              </span>
            </div>
            <p style={{ color: '#888', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              {order.date} • {order.items} items
            </p>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
              ${order.total.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
