import { fetchProducts } from '@/lib/demo-data';

export default async function ProductGrid() {
  const products = await fetchProducts();

  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        Products
      </h2>
      <div className="grid grid-4">
        {products.map(product => (
          <div key={product.id} className="card fade-in">
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{product.image}</div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              {product.name}
            </h3>
            <p style={{ color: '#888', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              {product.category}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
                ${product.price}
              </span>
              <span style={{ fontSize: '0.875rem', color: '#888' }}>
                Stock: {product.stock}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
