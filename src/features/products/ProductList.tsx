import ProductSkeleton from '../../components/ui/ProductSkeleton';
import useProducts from '../../hooks/useProducts';
import ProductCard from './ProductCard'
import './ProductList.css'

type Product = {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
}

const ProductList = () => {
    const { search, loading, error, setSearch, page, totalPages, paginatedProducts, nextPage, prevPage } = useProducts();

    <div className="product-grid">
        {loading ? Array.from({ length : 3}).map((_, i) => (
            <ProductSkeleton key={i} />
        ))
        : paginatedProducts.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
    if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="product-list-container">
        <div className="product-list-header">
            <h1>Product List</h1>
            <div className="search-container">
                <input 
                    type="text" 
                    className="search-input"
                    placeholder='Search product...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)} 
                />
            </div>
            <p className="product-count">Page {page} of {totalPages}</p>
            <div className="pagination-controls">
                <button onClick={prevPage} disabled={page === 1}>Previous</button>
                <button onClick={nextPage} disabled={page === totalPages}>Next</button>
            </div>
        </div>
        {paginatedProducts.length === 0 ? (
            <p className="no-products">No hay productos</p>
        ) : (
            <div className="products-grid">
                {paginatedProducts.map((product: Product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        )}
    </div>
  )
}

export default ProductList