import { fetchRecommendations } from '@/lib/demo-data';

export default async function Recommendations({ userId }: { userId: string }) {
  const recommendations = await fetchRecommendations(userId);

  return (
    <section style={{ marginBottom: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        Recommended for You
      </h2>
      <div className="grid grid-2">
        {recommendations.map(rec => (
          <div key={rec.id} className="card fade-in">
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              {rec.name}
            </h3>
            <p style={{ color: '#888', fontSize: '0.875rem', marginBottom: '1rem' }}>
              {rec.reason}
            </p>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#10b981' }}>
              ${rec.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
