import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './components/ProductCard.jsx';
import { products } from './data/products.js';

export default function App() {
  const productStripRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const productStrip = productStripRef.current;

    if (!productStrip) {
      return;
    }

    const updateScrollState = () => {
      const maxScrollLeft = productStrip.scrollWidth - productStrip.clientWidth;
      setCanScrollLeft(productStrip.scrollLeft > 1);
      setCanScrollRight(productStrip.scrollLeft < maxScrollLeft - 1);
    };

    updateScrollState();
    productStrip.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);

    return () => {
      productStrip.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  const scrollProducts = (direction) => {
    if (!productStripRef.current) {
      return;
    }

    const card = productStripRef.current.querySelector('.card');
    const cardWidth = card ? card.getBoundingClientRect().width : 300;
    const gap = 20;

    productStripRef.current.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth',
    });
  };

  return (
    <>
      <header className="hero">
        <p className="eyebrow">Custom Furniture Studio</p>
        <h1>Build Fun Furniture That Fits Your Style</h1>
        <p>
          Explore playful designs and customize colors and materials to match your space.
          This is a static storefront concept built with React.
        </p>
        <a href="#contact" className="cta">
          Contact Us
        </a>
        <div className="hero-link-wrap">
          <Link to="/collage" className="hero-link">
            View Merchandise Collage
          </Link>
        </div>
      </header>

      <main className="container" id="products">
        <section aria-label="Furniture products carousel">
          <div className="carousel-frame">
            <button
              type="button"
              className="arrow-btn arrow-left"
              onClick={() => scrollProducts(-1)}
              aria-label="Previous products"
              disabled={!canScrollLeft}
            >
              ←
            </button>

            <div className="grid" ref={productStripRef}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <button
              type="button"
              className="arrow-btn arrow-right"
              onClick={() => scrollProducts(1)}
              aria-label="Next products"
              disabled={!canScrollRight}
            >
              →
            </button>
          </div>
        </section>

        <section className="contact" id="contact" aria-label="Contact page">
          <h2>Contact Page</h2>
          <p>Reach us on social media:</p>

          <div className="social-links">
            <a href="https://t.me/munyfurnituredecor" target="_blank" rel="noreferrer">
              <svg
                className="social-icon"
                viewBox="0 0 24 24"
                role="img"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M21.5 2.5L2.8 9.7c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.9 6.1c.3.9.1 1.2 1.1 1.2.8 0 1.1-.4 1.6-.9l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.2-15.1c.3-1.2-.4-1.8-1.3-1.4zm-12.1 10l7.8-4.9c.4-.2.7-.1.4.2l-6.3 5.7-.2 2.8-1.7-3.8z" />
              </svg>
              <span>Telegram</span>
            </a>
            <a href="https://www.facebook.com/munyfurnituredecor" target="_blank" rel="noreferrer">
              <svg
                className="social-icon"
                viewBox="0 0 24 24"
                role="img"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H8v3.1h2.3v8h3.2z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a href="https://www.instagram.com/munyfurnituredecor" target="_blank" rel="noreferrer">
              <svg
                className="social-icon"
                viewBox="0 0 24 24"
                role="img"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7.8 3h8.4A4.8 4.8 0 0121 7.8v8.4a4.8 4.8 0 01-4.8 4.8H7.8A4.8 4.8 0 013 16.2V7.8A4.8 4.8 0 017.8 3zm0 1.7A3.1 3.1 0 004.7 7.8v8.4a3.1 3.1 0 003.1 3.1h8.4a3.1 3.1 0 003.1-3.1V7.8a3.1 3.1 0 00-3.1-3.1H7.8zm8.8 1.3a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 7.3a4.7 4.7 0 110 9.4 4.7 4.7 0 010-9.4zm0 1.7a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
              <span>Instagram</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Custom Furniture Studio · Ties Infinity</p>
        <div className="footer-links" aria-label="Social links">
          <a href="https://t.me/munyfurnituredecor" target="_blank" rel="noreferrer" aria-label="Telegram">
            <svg
              className="social-icon"
              viewBox="0 0 24 24"
              role="img"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21.5 2.5L2.8 9.7c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.9 6.1c.3.9.1 1.2 1.1 1.2.8 0 1.1-.4 1.6-.9l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.2-15.1c.3-1.2-.4-1.8-1.3-1.4zm-12.1 10l7.8-4.9c.4-.2.7-.1.4.2l-6.3 5.7-.2 2.8-1.7-3.8z" />
            </svg>
            <span className="sr-only">Telegram</span>
          </a>
          <a
            href="https://www.facebook.com/munyfurnituredecor"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <svg
              className="social-icon"
              viewBox="0 0 24 24"
              role="img"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H8v3.1h2.3v8h3.2z" />
            </svg>
            <span className="sr-only">Facebook</span>
          </a>
          <a
            href="https://www.instagram.com/munyfurnituredecor"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg
              className="social-icon"
              viewBox="0 0 24 24"
              role="img"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7.8 3h8.4A4.8 4.8 0 0121 7.8v8.4a4.8 4.8 0 01-4.8 4.8H7.8A4.8 4.8 0 013 16.2V7.8A4.8 4.8 0 017.8 3zm0 1.7A3.1 3.1 0 004.7 7.8v8.4a3.1 3.1 0 003.1 3.1h8.4a3.1 3.1 0 003.1-3.1V7.8a3.1 3.1 0 00-3.1-3.1H7.8zm8.8 1.3a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM12 7.3a4.7 4.7 0 110 9.4 4.7 4.7 0 010-9.4zm0 1.7a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
            <span className="sr-only">Instagram</span>
          </a>
        </div>
      </footer>
    </>
  );
}