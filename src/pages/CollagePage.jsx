import { Link } from 'react-router-dom';
import { products } from '../data/products.js';

export default function CollagePage() {
  return (
    <main className="collage-page">
      <header className="collage-header">
        <p className="eyebrow">Muny Furniture Decor</p>
        <h1>Merchandise Collage</h1>
        <p>All merchandise in one collage view.</p>
        <Link to="/" className="cta">
          Back to Store
        </Link>
      </header>

      <section className="collage-grid" aria-label="Merchandise collage">
        {products.map((product) => (
          <article key={product.id} className="collage-item">
            <img src={product.image} alt={product.name} className="collage-image" />
            <div className="collage-caption">
              <h2>{product.name}</h2>
              <p>{product.price}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
