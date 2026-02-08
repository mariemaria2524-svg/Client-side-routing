import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>

      <h3>
        {product.title.length > 40
          ? product.title.slice(0, 40) + "..."
          : product.title}
      </h3>

      <p className="price">{product.price} $</p>

      <Link to={`/product/${product.id}`}>
        <button>View</button>
      </Link>
    </div>
  )
};

export default ProductCard;