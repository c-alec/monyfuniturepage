export default function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={product.image} alt={product.name} className="card-image" />
      <div className="card-content">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">{product.price}</p>
        <div className="options">
          <div>
            <span className="label">Material:</span>
            <select>
              {product.materials.map((material) => (
                <option key={material}>{material}</option>
              ))}
            </select>
          </div>
          <div>
            <span className="label">Color:</span>
            <select>
              {product.colors.map((color) => (
                <option key={color}>{color}</option>
              ))}
            </select>
          </div>
        </div>
        <button type="button" className="buy-btn">
          Add to Cart
        </button>
      </div>
    </article>
  );
}