import { memo } from "react";
import type { product } from "./product.types"
import './ProductCard.css'
import { useCart } from "../../context/CartContext";

type ProductCardProps = {
    product: product;
}

const ProductCard = ( { product } : ProductCardProps) => {

  const {addToCart} = useCart();
  return (
    <div className="product-card">
        <h2>{product.name}</h2>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <span className={`product-stock ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
            {product.inStock ? "In Stock" : "Out of Stock"}
        </span>
        <button 
            onClick={() => addToCart(product)} 
            disabled={!Boolean(product.inStock)}
        >
            Add to Cart
        </button>
    </div>
  )
}

export default memo(ProductCard) 